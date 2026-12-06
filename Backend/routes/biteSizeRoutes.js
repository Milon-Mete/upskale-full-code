const express = require('express');
const router = express.Router();
const Razorpay = require('razorpay');
const crypto = require('crypto');
const mongoose = require('mongoose');

// Models
const BiteSizeCourse = require('../models/BiteSizeCourse');
const User = require('../models/User');
const Order = require('../models/Order');
const Certificate = require('../models/Certificate');
const Coupon = require('../models/Coupon');

const { requireAuth, adminOnly } = require('../middleware/auth');
const { applySubscription } = require('../utils/swipesSubscription');
const { guaranteeStatus, createClaim } = require('../utils/swipesGuarantee');
const RefundClaim = require('../models/RefundClaim');
const { importDriveVideo } = require('../utils/driveVideoImport');

const engagementLimiter = require('express-rate-limit')({
    windowMs: 60 * 1000,
    max: 30,
    message: { success: false, message: "Too many requests. Please slow down." }
});

const sanitizeString = (str) => {
    if (!str) return '';
    return str.replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#x27;').replace(/\//g, '&#x2F;').trim();
};

const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET
});

// ─── Helpers ───
const findModuleInCourse = (course, chapterId, moduleId) => {
    const chapter = course.chapters.id(chapterId);
    if (!chapter) return null;
    const mod = chapter.modules.id(moduleId);
    if (!mod) return null;
    return { chapter, module: mod };
};

// Auto-assign the last Module (chapter) as the Certificate Module
const reassignCertificateModule = (course) => {
    // Clear all certificate flags from all Modules
    for (const ch of course.chapters) {
        ch.isCertificateModule = false;
    }
    // Find the very last Module (chapter) — that is the Certificate Module
    const lastChapter = course.chapters[course.chapters.length - 1];
    if (lastChapter) {
        lastChapter.isCertificateModule = true;
    }
};

// Ensure the Certificate Module is always the very last Module in the course
// A Certificate Module is a Module (DB chapter) with isCertificateModule: true
// that contains a single quiz chapter for certificate confirmation
const ensureCertificateQuiz = (course) => {
    if (!course.chapters || course.chapters.length === 0) return;

    const lastChapter = course.chapters[course.chapters.length - 1];

    // Check if the last Module is already the Certificate Module
    if (lastChapter && lastChapter.isCertificateModule) {
        // Already correct — just clean up flags
        reassignCertificateModule(course);
        return;
    }

    // Search for any existing Certificate Module (isCertificateModule: true) in any position
    let existingCertChapterIndex = -1;
    for (let ci = 0; ci < course.chapters.length; ci++) {
        if (course.chapters[ci].isCertificateModule) {
            existingCertChapterIndex = ci;
            break;
        }
    }

    if (existingCertChapterIndex >= 0) {
        // Found an existing Certificate Module — move it to the very end
        const certModule = course.chapters.splice(existingCertChapterIndex, 1)[0];
        certModule.order = course.chapters.length;
        course.chapters.push(certModule);
    } else {
        // No Certificate Module exists — auto-create one with a quiz chapter inside
        const certQuizChapter = {
            type: 'quiz',
            order: 0,
            questions: [{
                questionText: 'Type "YES" below to confirm and receive your certificate.',
                options: ['YES', 'NO'],
                correctAnswer: 'YES'
            }]
        };
        
        const certModule = {
            title: 'Certificate Module',
            description: 'Complete this quiz to receive your certificate.',
            order: course.chapters.length,
            isCertificateModule: true,
            modules: [certQuizChapter]
        };
        
        course.chapters.push(certModule);
    }

    // Fix ordering of all Modules
    course.chapters.forEach((ch, i) => ch.order = i);
    
    // Clean up: only the very last Module should have the flag
    reassignCertificateModule(course);
};

// Flatten all modules across chapters and compute totalLikes
const processCourseForFrontend = (course) => {
    const obj = course.toObject();
    const allModules = [];
    for (const ch of (obj.chapters || [])) {
        for (const mod of (ch.modules || [])) {
            allModules.push({
                ...mod,
                chapterId: ch._id,
                chapterTitle: ch.title,
                totalLikes: (mod.baseLikes || 0) + (mod.likes?.length || 0),
                // Certificate flag is on the Module (chapter), pass it to each chapter inside
                moduleIsCertificate: ch.isCertificateModule || false,
                // Hide correct answers from client
                questions: mod.questions ? mod.questions.map(q => ({
                    _id: q._id,
                    questionText: q.questionText,
                    options: q.options
                })) : undefined
            });
        }
    }
    obj.flattenedModules = allModules;
    return obj;
};

// =====================================================
// 1. PUBLIC ROUTES
// =====================================================

router.get('/', async (req, res) => {
    try {
        const list = await BiteSizeCourse.find(
            { isLocked: false },
            '-chapters.modules.videoUrls -chapters.modules.correctAnswer'
        ).sort({ createdAt: -1 }).lean();
        res.json(list);
    } catch (err) {
        res.status(500).json({ message: "Server Error" });
    }
});

router.get('/:slug', async (req, res) => {
    try {
        const item = await BiteSizeCourse.findOne({ slug: req.params.slug })
            .select('-chapters.modules.videoUrls -chapters.modules.questions.correctAnswer')
            .lean();
        if (!item) return res.status(404).json({ message: "Course Not Found" });
        res.json(item);
    } catch (err) {
        res.status(500).json({ message: "Server Error" });
    }
});

// =====================================================
// 2. SUBSCRIPTION CHECKOUT (unchanged)
// =====================================================

router.post('/create-checkout', requireAuth, async (req, res) => {
    // The one-time Rs 1, 99 and 599 plans are retired. Swipes Pro is sold through /subscribe.
    return res.status(410).json({ message: "This plan is no longer available. Please refresh the page." });

    try {
        const { planType, couponCode } = req.body;
        const userId = req.user._id;
        const user = await User.findById(userId);
        if (!user) return res.status(404).json({ message: "User not found" });

        if (planType === 'trial' && user.biteSizeSubscription?.trialUsed === true) {
            return res.status(400).json({ message: "You have already used your Rs 1 trial limit. Please upgrade to a Monthly or Yearly plan." });
        }

        const planPrices = { trial: 1, monthly: 99, yearly: 599 };
        const basePrice = planPrices[planType];
        if (!basePrice) return res.status(400).json({ message: "Invalid Plan Type" });

        // --- Optional coupon: validated server-side, never trusted from client ---
        let amountToCharge = basePrice;
        let appliedCoupon = { code: null, discountValue: 0 };
        if (couponCode) {
            const coupon = await Coupon.findOne({ code: String(couponCode).toUpperCase(), isActive: true });
            if (!coupon) return res.status(400).json({ success: false, message: 'Invalid coupon code' });
            if (coupon.validUntil && new Date() > coupon.validUntil) {
                return res.status(400).json({ success: false, message: 'Coupon expired' });
            }
            if (coupon.usageLimit !== null && coupon.usedCount >= coupon.usageLimit) {
                return res.status(400).json({ success: false, message: 'This coupon has reached its usage limit' });
            }
            if (coupon.minOrderValue && basePrice < coupon.minOrderValue) {
                return res.status(400).json({ success: false, message: `This coupon needs a minimum order of ₹${coupon.minOrderValue}` });
            }
            let discount = coupon.discountType === 'percentage'
                ? Math.floor((basePrice * coupon.discountValue) / 100)
                : coupon.discountValue;
            if (discount > basePrice) discount = basePrice;
            amountToCharge = basePrice - discount;
            appliedCoupon = { code: coupon.code, discountValue: discount };
        }

        // --- FREE ACTIVATION (₹0 after coupon): no Razorpay, activate directly ---
        if (amountToCharge === 0) {
            let daysToAdd = 0;
            if (planType === 'trial') daysToAdd = 3;
            if (planType === 'monthly') daysToAdd = 30;
            if (planType === 'yearly') daysToAdd = 365;

            let currentExpiration = user.biteSizeSubscription?.expiresAt;
            let baseDate = (currentExpiration && new Date(currentExpiration) > new Date()) ? new Date(currentExpiration) : new Date();
            const newExpirationDate = new Date(baseDate.getTime() + (daysToAdd * 24 * 60 * 60 * 1000));
            const isTrialNow = planType === 'trial';
            const wasTrialUsedBefore = user.biteSizeSubscription?.trialUsed || false;

            await User.updateOne(
                { _id: userId },
                { $set: { biteSizeSubscription: { status: 'active', planType, expiresAt: newExpirationDate, trialUsed: isTrialNow ? true : wasTrialUsedBefore } } }
            );

            if (appliedCoupon.code) {
                await Coupon.findOneAndUpdate({ code: appliedCoupon.code }, { $inc: { usedCount: 1 } });
            }

            await new Order({
                userId, itemModel: 'Subscription',
                basePrice, amountPaid: 0,
                appliedCoupon: appliedCoupon.code ? appliedCoupon : undefined,
                planType, paymentType: 'one-time',
                razorpayOrderId: `free_sub_${Date.now()}_${userId.toString().slice(-4)}`,
                status: 'paid', fulfilledVia: 'free_coupon'
            }).save();

            return res.json({ success: true, isFree: true, message: 'Subscription activated!' });
        }

        const order = await razorpay.orders.create({
            amount: Math.round(amountToCharge * 100),
            currency: "INR",
            receipt: 'sub_' + Date.now(),
            notes: { orderType: 'BiteSize Global Subscription' }
        });

        const newOrder = new Order({
            userId, itemModel: 'Subscription',
            basePrice, amountPaid: amountToCharge,
            appliedCoupon: appliedCoupon.code ? appliedCoupon : undefined,
            planType, paymentType: 'one-time',
            razorpayOrderId: order.id, status: 'pending'
        });
        await newOrder.save();

        res.json({ success: true, key_id: process.env.RAZORPAY_KEY_ID, order_id: order.id, amount: amountToCharge, baseAmount: basePrice, appliedCoupon, description: 'BiteSize ' + planType.toUpperCase() + ' Access' });
    } catch (err) {
        console.error("Checkout Init Failed:", err);
        res.status(500).json({ message: "Payment Initialization Failed" });
    }
});

router.post('/verify-payment', requireAuth, async (req, res) => {
    try {
        const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
        const userId = req.user._id;

        const body = razorpay_order_id + "|" + razorpay_payment_id;
        const expectedSignature = crypto.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET).update(body).digest('hex');
        if (expectedSignature !== razorpay_signature) return res.status(400).json({ success: false, message: "Invalid Payment Signature!" });

        const pendingOrder = await Order.findOne({ razorpayOrderId: razorpay_order_id });
        if (!pendingOrder || pendingOrder.status === 'paid') return res.status(400).json({ success: false, message: "Order not found or already processed" });
        if (pendingOrder.userId.toString() !== userId.toString()) return res.status(403).json({ message: "Forbidden" });

        pendingOrder.status = 'paid';
        pendingOrder.razorpayPaymentId = razorpay_payment_id;
        pendingOrder.razorpaySignature = razorpay_signature;
        pendingOrder.fulfilledVia = 'frontend:verify-payment';
        await pendingOrder.save();

        let daysToAdd = 0;
        if (pendingOrder.planType === 'trial') daysToAdd = 3;
        if (pendingOrder.planType === 'monthly') daysToAdd = 30;
        if (pendingOrder.planType === 'yearly') daysToAdd = 365;

        const user = await User.findById(userId);
        let currentExpiration = user.biteSizeSubscription?.expiresAt;
        let baseDate = (currentExpiration && new Date(currentExpiration) > new Date()) ? new Date(currentExpiration) : new Date();
        const newExpirationDate = new Date(baseDate.getTime() + (daysToAdd * 24 * 60 * 60 * 1000));
        const isTrialNow = pendingOrder.planType === 'trial';
        const wasTrialUsedBefore = user.biteSizeSubscription?.trialUsed || false;

        // Written with an atomic $set rather than user.save(). save() validates the
        // whole document, so any unrelated legacy value elsewhere on the account
        // (e.g. an old enrolledCourses.paymentStatus) would throw here — taking the
        // customer's money and leaving the subscription off. Money paths must not
        // depend on the rest of the record being valid.
        await User.updateOne(
            { _id: userId },
            { $set: { biteSizeSubscription: { status: 'active', planType: pendingOrder.planType, expiresAt: newExpirationDate, trialUsed: isTrialNow ? true : wasTrialUsedBefore } } }
        );

        res.json({ success: true, message: "Payment verified, subscription activated!" });
    } catch (err) {
        console.error("Verification Error:", err);
        res.status(500).json({ message: "Verification Error" });
    }
});

// =====================================================
// 2a. SWIPES PRO AUTOPAY (Razorpay Subscriptions)
// =====================================================
//
// One price: Rs 799, paid upfront when autopay is set up. Until the launch
// offer ends that buys 18 months (a year plus 6 months free), after that 12.
// The yearly Rs 799 plan then renews on autopay from the end of that period.
const SWIPES_PLAN_ID = 'plan_TyX5nzoZrAI17x';
const SWIPES_PRICE_PAISE = 79900;
const SWIPES_LAUNCH_END = new Date('2026-12-31T23:59:59+05:30');
const YEARLY_CYCLES = 10;

const swipesPrepaidMonths = () => (Date.now() <= SWIPES_LAUNCH_END.getTime() ? 18 : 12);

const addMonths = (date, months) => {
    const result = new Date(date);
    result.setMonth(result.getMonth() + months);
    return result;
};

router.post('/subscribe', requireAuth, async (req, res) => {
    try {
        const user = await User.findById(req.user._id).select('biteSizeSubscription').lean();
        if (!user) return res.status(404).json({ message: "User not found" });

        const sub = user.biteSizeSubscription || {};
        if (sub.status === 'active' && sub.expiresAt && new Date(sub.expiresAt) > new Date()) {
            return res.status(400).json({ message: "You already have Swipes Pro." });
        }

        const months = swipesPrepaidMonths();
        const renewsAt = addMonths(Date.now(), months);

        const subscription = await razorpay.subscriptions.create({
            plan_id: SWIPES_PLAN_ID,
            total_count: YEARLY_CYCLES,
            quantity: 1,
            customer_notify: 1,
            start_at: Math.floor(renewsAt.getTime() / 1000),
            addons: [{ item: { name: `Swipes Pro, first ${months} months`, amount: SWIPES_PRICE_PAISE, currency: 'INR' } }],
            notes: { product: 'swipes', userId: user._id.toString(), months: String(months) }
        });

        await User.updateOne(
            { _id: user._id },
            { $set: { 'biteSizeSubscription.razorpaySubscriptionId': subscription.id, 'biteSizeSubscription.paidAt': null } }
        );

        res.json({ success: true, key_id: process.env.RAZORPAY_KEY_ID, subscription_id: subscription.id, months, renewsAt });
    } catch (err) {
        console.error("Subscribe Failed:", err);
        res.status(500).json({ message: "Could not start autopay. Please try again." });
    }
});

router.post('/subscribe/verify', requireAuth, async (req, res) => {
    try {
        const { razorpay_payment_id, razorpay_subscription_id, razorpay_signature } = req.body;
        const expected = crypto.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
            .update(`${razorpay_payment_id}|${razorpay_subscription_id}`)
            .digest('hex');
        if (expected !== razorpay_signature) return res.status(400).json({ success: false, message: "Invalid payment signature." });

        const subscription = await razorpay.subscriptions.fetch(razorpay_subscription_id);
        if (subscription.notes?.userId !== req.user._id.toString()) return res.status(403).json({ message: "Forbidden" });

        await applySubscription(subscription);
        res.json({ success: true });
    } catch (err) {
        console.error("Subscribe Verify Error:", err);
        res.status(500).json({ message: "Could not confirm autopay. If you were charged, access will appear shortly." });
    }
});

router.post('/subscribe/cancel', requireAuth, async (req, res) => {
    try {
        const user = await User.findById(req.user._id).select('biteSizeSubscription').lean();
        const subscriptionId = user?.biteSizeSubscription?.razorpaySubscriptionId;
        if (!subscriptionId) return res.status(404).json({ message: "No autopay found on this account." });

        // During a trial there is no cycle to finish, so it stops at once. After
        // that it stops at the end of the paid year. Access runs to its existing date.
        const current = await razorpay.subscriptions.fetch(subscriptionId);
        await razorpay.subscriptions.cancel(subscriptionId, current.status === 'active');

        await User.updateOne(
            { _id: user._id },
            { $set: { 'biteSizeSubscription.autopayStatus': 'off', 'biteSizeSubscription.nextChargeAt': null } }
        );

        res.json({ success: true, message: "Autopay cancelled. You won't be charged again." });
    } catch (err) {
        console.error("Subscribe Cancel Error:", err);
        res.status(500).json({ message: "Could not cancel autopay. Please try again." });
    }
});

// =====================================================
// 2b. ADMIN: RECONCILE PAID-BUT-UNFULFILLED SUBSCRIPTIONS
// =====================================================
//
// A subscription is normally activated by /verify-payment, called by the
// browser right after Razorpay succeeds. If that call never lands — the
// customer closed the tab, lost signal, or the request was blocked (a CORS
// misconfiguration did exactly this for anyone on www.upskale.co) — Razorpay
// has the money and the Order is left 'pending'. The customer is charged and
// gets nothing.
//
// This asks Razorpay which of our pending orders were actually captured, and
// fulfils only those. Access is never granted on our say-so: if Razorpay does
// not report a captured payment, the order is left alone.
//
// GET  ?dryRun=true  to see what would be fixed without changing anything.
router.post('/admin/reconcile-payments', adminOnly, async (req, res) => {
    try {
        const dryRun = req.body?.dryRun === true;

        // Look up one customer's full state by email/phone. Answers "they say they
        // paid — what does our side actually show?" without guessing.
        const lookup = req.body?.lookup;
        if (lookup) {
            const u = await User.findOne({ $or: [{ email: lookup }, { phone: lookup }] })
                .select('_id name email phone biteSizeSubscription enrolledCourses').lean();
            if (!u) return res.json({ success: true, lookup, found: false });
            const orders = await Order.find({ userId: u._id }).sort({ createdAt: -1 }).limit(20)
                .select('razorpayOrderId razorpayPaymentId status planType amountPaid itemModel fulfilledVia createdAt').lean();
            return res.json({
                success: true, lookup, found: true,
                user: { id: u._id, name: u.name, email: u.email, phone: u.phone },
                subscription: u.biteSizeSubscription || null,
                enrolments: (u.enrolledCourses || []).length,
                orders
            });
        }

        // A payment can also strand as status:'paid' with no subscription — the
        // order is marked paid first, and the subscription write happens after.
        // If that write threw, the money is ours and the customer has nothing,
        // and scanning only 'pending' would never surface it.
        const statuses = req.body?.includePaid === true ? ['pending', 'paid'] : ['pending'];

        // Prefer fixing ONE named order. A bulk sweep over historic paid orders
        // re-grants subscriptions that were already honoured and have since
        // expired normally — free access nobody is owed. Only reach for the
        // sweep when you have checked the dry run line by line.
        const onlyOrderId = req.body?.orderId;
        const query = onlyOrderId
            ? { itemModel: 'Subscription', razorpayOrderId: onlyOrderId }
            : { itemModel: 'Subscription', status: { $in: statuses } };

        const pending = await Order.find(query).sort({ createdAt: -1 }).limit(onlyOrderId ? 1 : 100);

        const results = { checked: pending.length, fulfilled: [], stillUnpaid: [], errors: [] };

        for (const order of pending) {
            try {
                const payments = await razorpay.orders.fetchPayments(order.razorpayOrderId);
                const captured = (payments?.items || []).find(p => p.status === 'captured');

                if (!captured) {
                    // Report what Razorpay actually holds. An 'authorized' payment
                    // means the money is held but never captured — the customer has
                    // been charged in their eyes, so these must not be dismissed as
                    // simply unpaid.
                    results.stillUnpaid.push({
                        orderId: order.razorpayOrderId,
                        amount: order.amountPaid,
                        createdAt: order.createdAt,
                        razorpayStatuses: (payments?.items || []).map(p => ({
                            id: p.id, status: p.status, amount: p.amount / 100,
                            method: p.method, email: p.email, contact: p.contact
                        }))
                    });
                    continue;
                }

                const user = await User.findById(order.userId);
                if (!user) {
                    results.errors.push({ orderId: order.razorpayOrderId, reason: 'user not found' });
                    continue;
                }

                // Don't re-grant a paid order the customer already received. Only
                // act when they currently hold no live subscription.
                const sub = user.biteSizeSubscription;
                const alreadyActive = sub?.status === 'active' && sub.expiresAt && new Date(sub.expiresAt) > new Date();
                if (order.status === 'paid' && alreadyActive) {
                    continue;
                }

                if (dryRun) {
                    results.fulfilled.push({
                        orderId: order.razorpayOrderId, paymentId: captured.id,
                        amount: order.amountPaid, planType: order.planType,
                        user: user.name || user.email || user.phone, dryRun: true
                    });
                    continue;
                }

                order.status = 'paid';
                order.razorpayPaymentId = captured.id;
                order.fulfilledVia = 'admin:reconcile';
                await order.save();

                const daysMap = { trial: 3, monthly: 30, yearly: 365 };
                const daysToAdd = daysMap[order.planType] || 30;
                const currentExpiry = user.biteSizeSubscription?.expiresAt;
                const baseDate = (currentExpiry && new Date(currentExpiry) > new Date())
                    ? new Date(currentExpiry) : new Date();

                await User.updateOne(
                    { _id: user._id },
                    { $set: { biteSizeSubscription: {
                        status: 'active',
                        planType: order.planType,
                        expiresAt: new Date(baseDate.getTime() + daysToAdd * 24 * 60 * 60 * 1000),
                        trialUsed: order.planType === 'trial' ? true : (user.biteSizeSubscription?.trialUsed || false)
                    } } }
                );

                console.log(`✅ [admin:reconcile] Activated ${order.planType} for user ${user._id} from payment ${captured.id}`);
                results.fulfilled.push({
                    orderId: order.razorpayOrderId, paymentId: captured.id,
                    amount: order.amountPaid, planType: order.planType,
                    user: user.name || user.email || user.phone
                });
            } catch (e) {
                results.errors.push({ orderId: order.razorpayOrderId, reason: e.message });
            }
        }

        res.json({ success: true, dryRun, ...results });
    } catch (err) {
        console.error("Reconcile Error:", err);
        res.status(500).json({ success: false, message: "Reconcile failed" });
    }
});

// =====================================================
// 3. PROTECTED CONTENT (SECURED)
// =====================================================

router.get('/content/:id', requireAuth, async (req, res) => {
    try {
        const courseId = req.params.id;
        const userId = req.user._id;
        const user = await User.findById(userId);
        if (!user) return res.status(404).json({ message: "User not found" });

        if (user.role !== 'admin') {
            let hasAccess = false;
            const isSubscribed = user.biteSizeSubscription?.status === 'active' && new Date(user.biteSizeSubscription?.expiresAt) > new Date();
            if (isSubscribed) hasAccess = true;
            else {
                const ownsSpecificCourse = user.enrolledCourses?.some(c => c.item.toString() === courseId && c.itemModel === 'BiteSizeCourse');
                if (ownsSpecificCourse) hasAccess = true;
            }
            if (!hasAccess) return res.status(403).json({ message: "Forbidden. Subscription required.", requiresSubscription: true });
        }

        const courseData = await BiteSizeCourse.findById(courseId);
        if (!courseData) return res.status(404).json({ message: "Course not found" });

        // Ensure certificate quiz exists as last module
        ensureCertificateQuiz(courseData);
        await courseData.save();

        const finalData = processCourseForFrontend(courseData);
        res.json(finalData);
    } catch (err) {
        console.error("Fetch Content Error:", err);
        res.status(500).json({ message: "Server Error" });
    }
});

// ─── Like a Module ───
router.post('/content/:courseId/chapter/:chapterId/module/:moduleId/like', requireAuth, engagementLimiter, async (req, res) => {
    try {
        const { courseId, chapterId, moduleId } = req.params;
        const userId = req.user._id;

        const course = await BiteSizeCourse.findById(courseId);
        if (!course) return res.status(404).json({ message: "Course not found" });

        const result = findModuleInCourse(course, chapterId, moduleId);
        if (!result) return res.status(404).json({ message: "Module not found" });

        const mod = result.module;
        const hasLiked = mod.likes.includes(userId);
        if (hasLiked) mod.likes.pull(userId);
        else mod.likes.push(userId);

        await course.save();

        const currentTotal = (mod.baseLikes || 0) + (mod.likes?.length || 0);
        res.json({ success: true, liked: !hasLiked, totalLikes: currentTotal });
    } catch (err) {
        res.status(500).json({ message: "Server Error" });
    }
});

// ─── Record a View ───
router.post('/content/:courseId/chapter/:chapterId/module/:moduleId/view', requireAuth, engagementLimiter, async (req, res) => {
    try {
        const { courseId, chapterId, moduleId } = req.params;

        await BiteSizeCourse.updateOne(
            { _id: courseId, "chapters._id": chapterId, "chapters.modules._id": moduleId, "chapters.modules.type": "video" },
            { $inc: { "chapters.$[c].modules.$[m].views": 1 } },
            {
                arrayFilters: [
                    { "c._id": new mongoose.Types.ObjectId(chapterId) },
                    { "m._id": new mongoose.Types.ObjectId(moduleId), "m.type": "video" }
                ]
            }
        );

        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ message: "Server Error" });
    }
});

// =====================================================
// 4. QUIZ ANSWER & CERTIFICATE
// =====================================================

router.post('/content/:courseId/chapter/:chapterId/module/:moduleId/answer', requireAuth, async (req, res) => {
    try {
        const { courseId, chapterId, moduleId } = req.params;
        const { questionId, selectedOption } = req.body;

        const course = await BiteSizeCourse.findById(courseId);
        if (!course) return res.status(404).json({ message: "Course not found" });

        const result = findModuleInCourse(course, chapterId, moduleId);
        if (!result || result.module.type !== 'quiz') return res.status(404).json({ message: "Quiz module not found" });

        const question = result.module.questions.id(questionId);
        if (!question) return res.status(404).json({ message: "Question not found" });

        const isCorrect = selectedOption && selectedOption.trim() === question.correctAnswer.trim();
        res.json({ success: true, correct: !!isCorrect, correctAnswer: isCorrect ? undefined : question.correctAnswer });
    } catch (err) {
        res.status(500).json({ message: "Server Error" });
    }
});

// ─── Complete Course (when all quizzes passed) ───
router.post('/complete-course/:id', requireAuth, async (req, res) => {
    try {
        const courseId = req.params.id;
        const userId = req.user._id;
        const { customName } = req.body;
        const sanitizedName = sanitizeString(customName || req.user.name);

        const user = await User.findById(userId);
        const course = await BiteSizeCourse.findById(courseId);
        if (!course) return res.status(404).json({ message: "Course not found" });

        const existingCert = await Certificate.findOne({ user: userId, course: courseId });
        if (existingCert) {
            return res.json({ success: true, certificateUrl: existingCert.certificateUrl, message: "Certificate already issued" });
        }

        const uniqueCertId = 'CERT-BS-' + Date.now() + '-' + Math.floor(Math.random() * 1000);
        const certificateLink = '/bitesize-certificate/' + uniqueCertId;

        const newCert = new Certificate({
            certificateId: uniqueCertId, user: userId,
            studentName: sanitizedName, phone: user.phone || "N/A",
            course: courseId, itemModel: 'BiteSizeCourse',
            courseName: course.title.toUpperCase() + ' ' + course.highlight,
            planType: 'standard', score: 100,
            issuedDate: new Date(), certificateUrl: certificateLink
        });
        await newCert.save();

        const updateResult = await User.updateOne(
            { _id: userId, "enrolledCourses.item": courseId },
            { $set: { "enrolledCourses.$.certificateUrl": certificateLink, "enrolledCourses.$.score": 100, "enrolledCourses.$.issuedDate": new Date(), "enrolledCourses.$.progress": 100 } }
        );

        if (updateResult.modifiedCount === 0) {
            await User.updateOne({ _id: userId }, { $push: { enrolledCourses: { item: courseId, itemModel: 'BiteSizeCourse', planType: 'subscription', paymentStatus: 'full', amountPaid: 0, purchasedAt: new Date(), progress: 100, certificateUrl: certificateLink, issuedDate: new Date(), score: 100 } } });
        }

        res.json({ success: true, certificateUrl: certificateLink });
    } catch (err) {
        console.error("Complete Course Error:", err);
        res.status(500).json({ message: "Server Error" });
    }
});

// =====================================================
// 5. ADMIN ROUTES
// =====================================================

const generateRandomLikes = () => Math.floor(Math.random() * (450 - 120 + 1) + 120);

router.get('/admin/all', adminOnly, async (req, res) => {
    try {
        const list = await BiteSizeCourse.find({}).sort({ createdAt: -1 }).lean();
        res.json(list);
    } catch (err) {
        res.status(500).json({ success: false, message: "Server Error" });
    }
});

router.post('/admin/create', adminOnly, async (req, res) => {
    try {
        const payload = req.body;
        delete payload.content;
        delete payload.quiz;
        const newItem = new BiteSizeCourse(payload);
        // Auto-create certificate chapter as the last chapter in the course
        ensureCertificateQuiz(newItem);
        await newItem.save();
        res.status(201).json({ message: "Created", course: newItem });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

router.put('/admin/update/:id', adminOnly, async (req, res) => {
    try {
        const payload = req.body;
        delete payload.content;
        delete payload.quiz;
        delete payload.chapters;
        const updated = await BiteSizeCourse.findByIdAndUpdate(req.params.id, payload, { new: true, runValidators: true });
        res.json({ message: "Updated", course: updated });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

router.delete('/admin/delete/:id', adminOnly, async (req, res) => {
    try {
        await BiteSizeCourse.findByIdAndDelete(req.params.id);
        res.json({ message: "Deleted" });
    } catch (err) {
        res.status(500).json({ message: "Server Error" });
    }
});

// ─── Admin: Reorder Modules (chapters) ───
router.put('/admin/:courseId/chapters/reorder', adminOnly, async (req, res) => {
    try {
        const { courseId } = req.params;
        const { chapterIds } = req.body; // Array of chapter IDs in new order
        
        if (!Array.isArray(chapterIds) || chapterIds.length === 0) {
            return res.status(400).json({ message: "chapterIds array is required" });
        }

        const course = await BiteSizeCourse.findById(courseId);
        if (!course) return res.status(404).json({ message: "Course not found" });

        // Build new order map: id → position
        const idOrderMap = {};
        chapterIds.forEach((id, idx) => { idOrderMap[id.toString()] = idx; });

        // Sort chapters by the provided order
        course.chapters.sort((a, b) => {
            const aOrder = idOrderMap[a._id.toString()] ?? -1;
            const bOrder = idOrderMap[b._id.toString()] ?? -1;
            return aOrder - bOrder;
        });

        // Fix ordering
        course.chapters.forEach((ch, i) => ch.order = i);
        
        // Ensure certificate module stays at the end
        ensureCertificateQuiz(course);
        await course.save();

        res.json({ message: "Modules reordered", course });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// ─── Admin: Reorder Chapters (modules) inside a Module ───
router.put('/admin/:courseId/chapter/:chapterId/modules/reorder', adminOnly, async (req, res) => {
    try {
        const { courseId, chapterId } = req.params;
        const { moduleIds } = req.body; // Array of module IDs in new order
        
        if (!Array.isArray(moduleIds) || moduleIds.length === 0) {
            return res.status(400).json({ message: "moduleIds array is required" });
        }

        const course = await BiteSizeCourse.findById(courseId);
        if (!course) return res.status(404).json({ message: "Course not found" });

        const chapter = course.chapters.id(chapterId);
        if (!chapter) return res.status(404).json({ message: "Chapter not found" });

        // Build new order map: id → position
        const idOrderMap = {};
        moduleIds.forEach((id, idx) => { idOrderMap[id.toString()] = idx; });

        // Sort modules by the provided order
        chapter.modules.sort((a, b) => {
            const aOrder = idOrderMap[a._id.toString()] ?? -1;
            const bOrder = idOrderMap[b._id.toString()] ?? -1;
            return aOrder - bOrder;
        });

        // Fix ordering
        chapter.modules.forEach((m, i) => m.order = i);
        await course.save();

        res.json({ message: "Chapters reordered", course });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// ─── Admin: Chapter CRUD ───

router.post('/admin/:courseId/chapter', adminOnly, async (req, res) => {
    try {
        const { courseId } = req.params;
        const { title, description } = req.body;
        if (!title) return res.status(400).json({ message: "Chapter title required" });

        const course = await BiteSizeCourse.findById(courseId);
        if (!course) return res.status(404).json({ message: "Course not found" });

        const order = course.chapters.length;
        course.chapters.push({ title, description, order, modules: [] });
        // Ensure certificate quiz exists as last module
        ensureCertificateQuiz(course);
        await course.save();

        res.status(201).json({ message: "Chapter added", course });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

router.put('/admin/:courseId/chapter/:chapterId', adminOnly, async (req, res) => {
    try {
        const { courseId, chapterId } = req.params;
        const { title, description } = req.body;

        const course = await BiteSizeCourse.findById(courseId);
        if (!course) return res.status(404).json({ message: "Course not found" });

        const chapter = course.chapters.id(chapterId);
        if (!chapter) return res.status(404).json({ message: "Chapter not found" });

        if (title) chapter.title = title;
        if (description !== undefined) chapter.description = description;
        await course.save();

        res.json({ message: "Chapter updated", course });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

router.delete('/admin/:courseId/chapter/:chapterId', adminOnly, async (req, res) => {
    try {
        const { courseId, chapterId } = req.params;

        const course = await BiteSizeCourse.findById(courseId);
        if (!course) return res.status(404).json({ message: "Course not found" });

        course.chapters.pull({ _id: chapterId });
        // Fix ordering
        course.chapters.forEach((ch, i) => ch.order = i);
        // Ensure certificate quiz exists as last module
        ensureCertificateQuiz(course);
        await course.save();

        res.json({ message: "Chapter deleted", course });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// ─── Admin: Module CRUD ───

router.post('/admin/:courseId/chapter/:chapterId/module', adminOnly, async (req, res) => {
    try {
        const { courseId, chapterId } = req.params;
        const { type, title, description, thumbnail, videoUrls, questions } = req.body;
        if (!type || !['video', 'quiz'].includes(type)) return res.status(400).json({ message: "Module type required (video or quiz)" });

        const course = await BiteSizeCourse.findById(courseId);
        if (!course) return res.status(404).json({ message: "Course not found" });

        const chapter = course.chapters.id(chapterId);
        if (!chapter) return res.status(404).json({ message: "Chapter not found" });

        let newModule = { type, order: chapter.modules.length };

        if (type === 'video') {
            newModule.title = title || '';
            newModule.description = description || '';
            newModule.thumbnail = thumbnail || '';
            newModule.videoUrls = videoUrls || { bn: '', en: '', hi: '' };
            newModule.baseLikes = generateRandomLikes();
            newModule.views = 0;
            newModule.likes = [];
        } else if (type === 'quiz') {
            newModule.questions = (questions || []).map((q, i) => ({
                questionText: q.questionText || 'Question ' + (i + 1),
                options: q.options || ['', '', '', ''],
                correctAnswer: q.correctAnswer || ''
            }));
        }

        chapter.modules.push(newModule);
        // Auto-create/assign certificate quiz as the last module
        ensureCertificateQuiz(course);
        await course.save();

        res.status(201).json({ message: "Module added", course });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// ─── Admin: Update a Chapter (video/quiz) ───
router.put('/admin/:courseId/chapter/:chapterId/module/:moduleId', adminOnly, async (req, res) => {
    try {
        const { courseId, chapterId, moduleId } = req.params;
        const { type, title, description, thumbnail, videoUrls, questions } = req.body;

        const course = await BiteSizeCourse.findById(courseId);
        if (!course) return res.status(404).json({ message: "Course not found" });

        const chapter = course.chapters.id(chapterId);
        if (!chapter) return res.status(404).json({ message: "Chapter not found" });

        const mod = chapter.modules.id(moduleId);
        if (!mod) return res.status(404).json({ message: "Module not found" });

        if (mod.type === 'video') {
            if (title !== undefined) mod.title = title;
            if (description !== undefined) mod.description = description;
            if (thumbnail !== undefined) mod.thumbnail = thumbnail;
            if (videoUrls !== undefined) {
                mod.videoUrls = {
                    bn: videoUrls.bn || mod.videoUrls?.bn || '',
                    en: videoUrls.en || mod.videoUrls?.en || '',
                    hi: videoUrls.hi || mod.videoUrls?.hi || ''
                };
            }
        } else if (mod.type === 'quiz') {
            if (questions !== undefined && Array.isArray(questions)) {
                mod.questions = questions.map((q, i) => ({
                    questionText: q.questionText || 'Question ' + (i + 1),
                    options: q.options || ['', '', '', ''],
                    correctAnswer: q.correctAnswer || ''
                }));
            }
        }

        await course.save();
        res.json({ message: "Chapter updated", course });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

router.delete('/admin/:courseId/chapter/:chapterId/module/:moduleId', adminOnly, async (req, res) => {
    try {
        const { courseId, chapterId, moduleId } = req.params;

        const course = await BiteSizeCourse.findById(courseId);
        if (!course) return res.status(404).json({ message: "Course not found" });

        const chapter = course.chapters.id(chapterId);
        if (!chapter) return res.status(404).json({ message: "Chapter not found" });

        chapter.modules.pull({ _id: moduleId });
        chapter.modules.forEach((m, i) => m.order = i);
        // Re-create/assign certificate quiz as the last module
        ensureCertificateQuiz(course);
        await course.save();

        res.json({ message: "Module deleted", course });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// ─── Admin: Subscription Stats ───
router.get('/admin/subscription-stats', adminOnly, async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = Math.min(parseInt(req.query.limit) || 20, 100);
        const skip = (page - 1) * limit;

        const totalSubscribed = await User.countDocuments({ "biteSizeSubscription.planType": { $in: ['trial', 'monthly', 'yearly'] } });
        const users = await User.find({ "biteSizeSubscription.planType": { $in: ['trial', 'monthly', 'yearly'] } })
            .select('name phone biteSizeSubscription').sort({ createdAt: -1 }).skip(skip).limit(limit).lean();

        let stats = {
            yearly: { _id: 'yearly', title: "Yearly Subscriptions", enrolledCount: 0, activeCount: 0, students: [] },
            monthly: { _id: 'monthly', title: "Monthly Subscriptions", enrolledCount: 0, activeCount: 0, students: [] },
            trial: { _id: 'trial', title: "Rs 1 Trial Users", enrolledCount: 0, activeCount: 0, students: [] }
        };

        const now = new Date();
        users.forEach(user => {
            const sub = user.biteSizeSubscription;
            if (!sub || sub.planType === 'none') return;
            const isActive = sub.status === 'active' && new Date(sub.expiresAt) > now;
            const group = stats[sub.planType];
            if (group) {
                group.enrolledCount += 1;
                if (isActive) group.activeCount += 1;
                group.students.push({ name: user.name, phone: user.phone, status: isActive ? 'Active' : 'Expired', expiresAt: sub.expiresAt, trialUsed: sub.trialUsed });
            }
        });

        const statsArray = [stats.yearly, stats.monthly, stats.trial].filter(g => g.enrolledCount > 0);
        statsArray.forEach(group => {
            group.students.sort((a, b) => {
                if (a.status === b.status) return new Date(b.expiresAt) - new Date(a.expiresAt);
                return a.status === 'Active' ? -1 : 1;
            });
        });

        res.json({ success: true, stats: statsArray, pagination: { total: totalSubscribed, currentPage: page, totalPages: Math.ceil(totalSubscribed / limit), hasMore: page * limit < totalSubscribed } });
    } catch (err) {
        res.status(500).json({ success: false, message: "Server Error" });
    }
});

// =====================================================
// 6. SWIPES PRO MONEY-BACK GUARANTEE
// =====================================================
// Students see their progress and claim; the owner refunds in the Razorpay
// dashboard and marks the claim here. No money moves from this code.

router.get('/guarantee/status', requireAuth, async (req, res) => {
    try {
        res.json({ success: true, ...(await guaranteeStatus(req.user._id, razorpay)) });
    } catch (err) {
        console.error('Guarantee status failed:', err);
        res.status(500).json({ message: 'Could not load your money-back progress.' });
    }
});

router.post('/guarantee/claim', requireAuth, async (req, res) => {
    try {
        const result = await createClaim(req.user._id, razorpay);
        if (result.error) return res.status(400).json({ message: result.error });
        res.json({ success: true, claim: result.claim, message: `Claim for ₹${result.claim.amount} sent. We'll refund it to your original payment method within 7 working days.` });
    } catch (err) {
        console.error('Guarantee claim failed:', err);
        res.status(500).json({ message: 'Could not send your claim. Please try again.' });
    }
});

// Copy one lesson video from Google Drive to the site's hosting.
// Body: { driveId, name }  →  { url } to paste into the lesson.
router.post('/admin/import-drive-video', adminOnly, async (req, res) => {
    try {
        const result = await importDriveVideo(req.body?.driveId, req.body?.name);
        res.json({ success: true, ...result });
    } catch (err) {
        console.error('Drive video import failed:', err.message);
        res.status(400).json({ success: false, message: err.message });
    }
});

router.get('/admin/refund-claims', adminOnly, async (req, res) => {
    try {
        const filter = ['pending', 'paid', 'rejected'].includes(req.query.status) ? { status: req.query.status } : {};
        const claims = await RefundClaim.find(filter)
            .sort({ createdAt: -1 })
            .limit(200)
            .populate('user', 'name email phone')
            .lean();
        res.json({ success: true, claims });
    } catch (err) {
        console.error('Refund claims list failed:', err);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
});

router.post('/admin/refund-claims/:id', adminOnly, async (req, res) => {
    try {
        const { status, note } = req.body;
        if (!['paid', 'rejected'].includes(status)) return res.status(400).json({ message: 'Status must be paid or rejected.' });
        const claim = await RefundClaim.findOneAndUpdate(
            { _id: req.params.id, status: 'pending' },
            { $set: { status, adminNote: sanitizeString(note || ''), decidedAt: new Date() } },
            { new: true }
        );
        if (!claim) return res.status(404).json({ message: 'Claim not found or already decided.' });
        res.json({ success: true, claim });
    } catch (err) {
        console.error('Refund claim update failed:', err);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
});

module.exports = router;
