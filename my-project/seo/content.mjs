// Content for the static SEO pages (built by seo/build-seo-pages.mjs).
// Edit text here, then run:  node seo/build-seo-pages.mjs
// Prices and course details must match the live site. Last checked: Dec 2026.

export const SITE = 'https://upskale.co';

// The three courses every page sells. `href` is the live course page.
export const COURSES = {
    excel: {
        href: '/course/ms-excel-with-generative-ai-1771873408075',
        image: 'https://res.cloudinary.com/dvcs9x8yp/image/upload/v1770749468/EXCEL_WITH_AI_aqwtoe.png',
        recorded: 199, live: 2499,
        name: { en: 'Advanced MS Excel with AI (ChatGPT)', bn: 'এআই (ChatGPT) সহ অ্যাডভান্সড এক্সেল' },
        blurb: {
            en: 'From your first formula to dashboards, pivot tables and ChatGPT inside Excel. 12 chapters with two assessments.',
            bn: 'প্রথম ফর্মুলা থেকে ড্যাশবোর্ড, পিভট টেবিল আর Excel-এর ভেতরে ChatGPT। ১২টি অধ্যায়, দুটি পরীক্ষা সহ।'
        },
        modules: {
            en: [
                'Interface, tabs and workbook basics',
                'Auto Fill, number formats, find and replace',
                'SUM, AVERAGE, MIN/MAX and COUNT',
                'SUMIF, COUNTIF, IF, VLOOKUP and HLOOKUP',
                'Data cleaning: conditional formatting, duplicates, advanced filters',
                'Statistics: mean, median, mode, standard deviation',
                'Pivot tables and slicers for large datasets',
                'Dashboards and charts that tell a story',
                'Financial analysis: ARR, payback period, investment decisions',
                'ChatGPT and AI for formulas, plus Google Sheets'
            ],
            bn: [
                'ইন্টারফেস, ট্যাব আর ওয়ার্কবুকের বেসিক',
                'অটো ফিল, নম্বর ফরম্যাট, ফাইন্ড অ্যান্ড রিপ্লেস',
                'SUM, AVERAGE, MIN/MAX আর COUNT',
                'SUMIF, COUNTIF, IF, VLOOKUP আর HLOOKUP',
                'ডেটা ক্লিনিং: কন্ডিশনাল ফরম্যাটিং, ডুপ্লিকেট সরানো, অ্যাডভান্সড ফিল্টার',
                'স্ট্যাটিস্টিক্স: গড়, মধ্যমা, প্রচুরক, স্ট্যান্ডার্ড ডেভিয়েশন',
                'বড় ডেটার জন্য পিভট টেবিল আর স্লাইসার',
                'ড্যাশবোর্ড আর চার্ট দিয়ে ডেটার গল্প বলা',
                'ফিনান্সিয়াল অ্যানালাইসিস: ARR, পেব্যাক পিরিয়ড, বিনিয়োগের সিদ্ধান্ত',
                'ফর্মুলার জন্য ChatGPT আর AI, সাথে Google Sheets'
            ]
        }
    },
    ai: {
        href: '/course/gen-ai-tools-mastery-1771958667482',
        image: 'https://res.cloudinary.com/dvcs9x8yp/image/upload/v1767046713/file_000000002cf47206bca15ee9dc788a8a_im45mg.png',
        recorded: 199, live: 2499,
        name: { en: 'Generative AI Tools Course (ChatGPT & more)', bn: 'জেনারেটিভ এআই টুলস কোর্স (ChatGPT সহ)' },
        blurb: {
            en: 'Use ChatGPT and other AI tools for real work: ads, videos, voiceovers, reports, LinkedIn and a portfolio website.',
            bn: 'আসল কাজে ChatGPT আর অন্যান্য AI টুল: বিজ্ঞাপন, ভিডিও, ভয়েসওভার, রিপোর্ট, LinkedIn আর পোর্টফোলিও ওয়েবসাইট।'
        },
        modules: {
            en: [
                'What AI is and setting up the essential tools',
                'ChatGPT mastery: advanced prompting and custom GPTs',
                'AI images for ads and product photos',
                'AI video for reels and ads',
                'AI voiceovers, voice cloning and dubbing',
                'Pitch decks and business reports with AI',
                'Personal branding and LinkedIn with AI',
                'A no-code portfolio website',
                'Capstone project with mentor feedback',
                'Job and freelance guidance'
            ],
            bn: [
                'AI কী, আর দরকারি টুল সেটআপ',
                'ChatGPT মাস্টারি: অ্যাডভান্সড প্রম্পটিং আর কাস্টম GPT',
                'বিজ্ঞাপন আর প্রোডাক্ট ছবির জন্য AI ইমেজ',
                'রিলস আর বিজ্ঞাপনের জন্য AI ভিডিও',
                'AI ভয়েসওভার, ভয়েস ক্লোনিং আর ডাবিং',
                'AI দিয়ে পিচ ডেক আর বিজনেস রিপোর্ট',
                'AI দিয়ে পার্সোনাল ব্র্যান্ডিং আর LinkedIn',
                'কোডিং ছাড়াই পোর্টফোলিও ওয়েবসাইট',
                'মেন্টরের ফিডব্যাক সহ ক্যাপস্টোন প্রজেক্ট',
                'চাকরি আর ফ্রিল্যান্সিং গাইডেন্স'
            ]
        }
    },
    powerbi: {
        href: '/course/power-bi-data-visualization-1772045011466',
        image: 'https://res.cloudinary.com/dvcs9x8yp/image/upload/v1770737460/Power_Bi_3_Month_cohort_thumbnail_ucc0fo.png',
        recorded: 199, live: 3399,
        name: { en: 'Power BI Course: Data Visualization & DAX', bn: 'Power BI কোর্স: ডাটা ভিজ্যুয়ালাইজেশন ও DAX' },
        blurb: {
            en: 'Clean data with Power Query, model it, write DAX and build the interactive dashboards data analyst jobs ask for.',
            bn: 'Power Query দিয়ে ডেটা ক্লিন, ডেটা মডেলিং, DAX আর ইন্টার‍্যাক্টিভ ড্যাশবোর্ড, যা ডেটা অ্যানালিস্টের চাকরিতে লাগে।'
        },
        modules: {
            en: [
                'The Power BI ecosystem and importing data',
                'Power Query: profiling and cleaning data',
                'Append, merge, unpivot and M language basics',
                'Data modelling: relationships and star schema',
                'Choosing the right charts and dashboard layout',
                'Slicers, interactions and drill-through',
                'Maps, conditional and custom columns',
                'DAX measures and time intelligence',
                'End-to-end capstone project for your portfolio'
            ],
            bn: [
                'Power BI-এর পরিচিতি আর ডেটা ইমপোর্ট',
                'Power Query: ডেটা প্রোফাইলিং আর ক্লিনিং',
                'অ্যাপেন্ড, মার্জ, আনপিভট আর M ল্যাঙ্গুয়েজের বেসিক',
                'ডেটা মডেলিং: রিলেশনশিপ আর স্টার স্কিমা',
                'সঠিক চার্ট বাছাই আর ড্যাশবোর্ড লেআউট',
                'স্লাইসার, ইন্টার‍্যাকশন আর ড্রিল-থ্রু',
                'ম্যাপ, কন্ডিশনাল আর কাস্টম কলাম',
                'DAX মেজার আর টাইম ইন্টেলিজেন্স',
                'পোর্টফোলিওর জন্য সম্পূর্ণ ক্যাপস্টোন প্রজেক্ট'
            ]
        }
    }
};

// Facts repeated on every page.
export const COMMON_FAQS = {
    en: [
        ['Are the classes online or in person?', 'Fully online. Watch recorded lessons on your phone or laptop anytime, or join a 3-month live cohort with a mentor.'],
        ['Which language are the classes in?', 'Bengali + English, explained for complete beginners. No technical background is needed.'],
        ['Do I get a certificate?', 'Yes. Every course ends with a verifiable UPSKALE certificate. UPSKALE is ISO 9001:2015 certified and a DPIIT-recognised startup under Startup India.'],
        ['What are the course fees?', 'Each recorded course (Advanced Excel with AI, Power BI or Gen AI Tools) costs ₹199. The 3-month live cohorts with a mentor cost ₹2,499 for Excel or AI and ₹3,399 for Power BI. Pay online by UPI or card.']
    ],
    bn: [
        ['ক্লাস কি অনলাইনে, না সরাসরি?', 'পুরোটাই অনলাইনে। রেকর্ড করা ক্লাস যেকোনো সময় মোবাইল বা ল্যাপটপে দেখুন, অথবা মেন্টরের সাথে ৩ মাসের লাইভ কোহর্টে যোগ দিন।'],
        ['ক্লাস কোন ভাষায় হয়?', 'বাংলা + ইংরেজিতে, একদম শুরু থেকে বোঝানো হয়। কোনো টেকনিক্যাল ব্যাকগ্রাউন্ড লাগে না।'],
        ['সার্টিফিকেট পাব?', 'হ্যাঁ। প্রতিটি কোর্স শেষে যাচাইযোগ্য UPSKALE সার্টিফিকেট পাবেন। UPSKALE ISO 9001:2015 সার্টিফায়েড এবং Startup India-র অধীনে DPIIT স্বীকৃত স্টার্টআপ।'],
        ['কোর্স ফি কত?', 'প্রতিটি রেকর্ড করা কোর্স (এআই সহ অ্যাডভান্সড এক্সেল, Power BI বা জেন এআই টুলস) ₹199। মেন্টরের সাথে ৩ মাসের লাইভ কোহর্ট: এক্সেল বা এআই ₹2,499, Power BI ₹3,399। UPI বা কার্ডে অনলাইনে পেমেন্ট করুন।']
    ]
};

const BD_NOTE = {
    en: 'Students in Bangladesh pay in Indian rupees with an international Visa or Mastercard debit or credit card. Live classes follow Indian time (IST); Bangladesh is 30 minutes ahead, and recorded lessons can be watched anytime.',
    bn: 'বাংলাদেশের শিক্ষার্থীরা আন্তর্জাতিক Visa বা Mastercard ডেবিট/ক্রেডিট কার্ড দিয়ে ভারতীয় রুপিতে পেমেন্ট করতে পারেন। লাইভ ক্লাস ভারতীয় সময়ে (IST) হয়; বাংলাদেশ ৩০ মিনিট এগিয়ে, আর রেকর্ড করা ক্লাস যেকোনো সময় দেখা যায়।'
};

export const CITIES = [
    {
        slug: 'bangladesh', country: 'BD', isCountry: true,
        name: { en: 'Bangladesh', bn: 'বাংলাদেশ' },
        intro: {
            en: 'An online AI course, Power BI course and advanced Excel course for students in Bangladesh, taught in Bengali + English. Learn from Dhaka, Chattogram, Sylhet, Rajshahi, Khulna or anywhere else, with a certificate.',
            bn: 'বাংলাদেশের শিক্ষার্থীদের জন্য অনলাইন এআই কোর্স, Power BI কোর্স আর অ্যাডভান্সড এক্সেল কোর্স, বাংলা + ইংরেজিতে। ঢাকা, চট্টগ্রাম, সিলেট, রাজশাহী, খুলনা বা যেকোনো জায়গা থেকে শিখুন, সার্টিফিকেট সহ।'
        },
        local: {
            en: 'Across Bangladesh, offices in garments, banking, telecom and NGOs run on Excel, and data analytics jobs increasingly ask for Power BI. At the same time Bangladesh has one of the world\'s largest freelancer communities, where AI tools, Excel and dashboards are steady sources of work. Our courses are taught in Bengali, so you learn faster without a language barrier.',
            bn: 'বাংলাদেশজুড়ে গার্মেন্টস, ব্যাংক, টেলিকম আর এনজিওর অফিসগুলো Excel-এ চলে, আর ডাটা অ্যানালিটিক্সের চাকরিতে Power BI চাওয়া হচ্ছে আরও বেশি। একই সাথে বাংলাদেশে বিশ্বের অন্যতম বড় ফ্রিল্যান্সার কমিউনিটি, যেখানে এআই টুল, এক্সেল আর ড্যাশবোর্ড নিয়মিত কাজের উৎস। আমাদের কোর্স বাংলায় শেখানো হয়, তাই ভাষার বাধা ছাড়াই দ্রুত শিখবেন।'
        },
        forWho: {
            en: ['University students who want an AI or data analytics skill before graduating', 'Office staff in garments, banks and NGOs who work in Excel every day', 'Freelancers who want to offer Excel, Power BI dashboard or AI content services'],
            bn: ['পাস করার আগেই এআই বা ডাটা অ্যানালিটিক্সের দক্ষতা চাওয়া বিশ্ববিদ্যালয়ের শিক্ষার্থী', 'গার্মেন্টস, ব্যাংক আর এনজিওতে রোজ এক্সেলে কাজ করা অফিস কর্মী', 'এক্সেল, Power BI ড্যাশবোর্ড বা এআই কনটেন্টের সার্ভিস দিতে চাওয়া ফ্রিল্যান্সার']
        },
        note: BD_NOTE,
        faqs: {
            en: [
                ['Can students in Bangladesh pay for the course?', 'Yes. ' + BD_NOTE.en],
                ['Is this a good AI course for freelancing in Bangladesh?', 'Yes. The generative AI course covers AI images, video, voiceovers and ChatGPT for content, which are common freelance services, and you finish with a portfolio.']
            ],
            bn: [
                ['বাংলাদেশের শিক্ষার্থীরা কি কোর্সের পেমেন্ট করতে পারবেন?', 'হ্যাঁ। ' + BD_NOTE.bn],
                ['বাংলাদেশে ফ্রিল্যান্সিংয়ের জন্য কি এই এআই কোর্স ভালো?', 'হ্যাঁ। জেনারেটিভ এআই কোর্সে এআই ছবি, ভিডিও, ভয়েসওভার আর কনটেন্টের জন্য ChatGPT শেখানো হয়, যা প্রচলিত ফ্রিল্যান্স সার্ভিস, আর শেষে একটা পোর্টফোলিও পাবেন।']
            ]
        }
    },
    {
        slug: 'kolkata', country: 'IN',
        name: { en: 'Kolkata', bn: 'কলকাতা' },
        intro: {
            en: 'Learn AI tools, MS Excel and Power BI online from anywhere in Kolkata, taught in Bengali + English by UPSKALE. Study on your phone between college, office and the metro ride home.',
            bn: 'কলকাতার যেকোনো জায়গা থেকে অনলাইনে শিখুন AI টুল, MS Excel আর Power BI, বাংলা + ইংরেজিতে, UPSKALE-এর সাথে। কলেজ, অফিস বা মেট্রোতে ফেরার পথে মোবাইলেই পড়ুন।'
        },
        local: {
            en: 'From the IT and back-office teams of Sector V to the agencies around Park Street and the trading houses of Burrabazar, Kolkata employers keep asking for the same things: clean Excel reports, MIS dashboards and people who can get work done faster with AI. These are the skills our courses build, step by step.',
            bn: 'সেক্টর ফাইভের আইটি ও ব্যাক-অফিস টিম থেকে পার্ক স্ট্রিটের এজেন্সি, বড়বাজারের ট্রেডিং হাউস, কলকাতার নিয়োগকর্তারা বারবার একই জিনিস চান: পরিষ্কার Excel রিপোর্ট, MIS ড্যাশবোর্ড, আর AI দিয়ে দ্রুত কাজ করতে পারা মানুষ। আমাদের কোর্স ধাপে ধাপে ঠিক এই দক্ষতাগুলো তৈরি করে।'
        },
        forWho: {
            en: ['College students who want a skill on their CV before campus placements', 'Office staff who prepare MIS, sales or accounts reports in Excel', 'Freelancers and small business owners who want to make ads and content with AI'],
            bn: ['ক্যাম্পাস প্লেসমেন্টের আগে সিভিতে একটা দক্ষতা যোগ করতে চাওয়া কলেজ ছাত্রছাত্রী', 'যাঁরা Excel-এ MIS, সেলস বা অ্যাকাউন্টসের রিপোর্ট বানান', 'AI দিয়ে বিজ্ঞাপন ও কনটেন্ট বানাতে চাওয়া ফ্রিল্যান্সার আর ছোট ব্যবসায়ী']
        },
        faqs: {
            en: [
                ['Is there an UPSKALE classroom in Kolkata?', 'No. UPSKALE is online-only, so you save the travel to a training centre and learn from home, the hostel or the office.'],
                ['Will Excel and Power BI help me get a data job in Kolkata?', 'Excel, MIS reporting and Power BI are among the most requested skills for analyst, MIS executive and back-office roles. Our courses end with projects you can show in interviews.']
            ],
            bn: [
                ['কলকাতায় কি UPSKALE-এর ক্লাসরুম আছে?', 'না। UPSKALE সম্পূর্ণ অনলাইন, তাই ট্রেনিং সেন্টারে যাতায়াতের সময় বাঁচে; বাড়ি, হস্টেল বা অফিস থেকেই শিখুন।'],
                ['Excel আর Power BI কি কলকাতায় ডেটার চাকরি পেতে সাহায্য করবে?', 'অ্যানালিস্ট, MIS এক্সিকিউটিভ আর ব্যাক-অফিসের কাজে Excel, MIS রিপোর্টিং আর Power BI সবচেয়ে বেশি চাওয়া দক্ষতার মধ্যে পড়ে। আমাদের কোর্স শেষ হয় প্রজেক্ট দিয়ে, যা ইন্টারভিউতে দেখাতে পারবেন।']
            ]
        }
    },
    {
        slug: 'barrackpore', country: 'IN',
        name: { en: 'Barrackpore', bn: 'ব্যারাকপুর' },
        intro: {
            en: 'An online AI and Excel course for Barrackpore students and job seekers, in Bengali + English. No daily train to Sealdah for coaching: learn the same job-ready skills from home.',
            bn: 'ব্যারাকপুরের ছাত্রছাত্রী ও চাকরিপ্রার্থীদের জন্য অনলাইন AI আর Excel কোর্স, বাংলা + ইংরেজিতে। কোচিংয়ের জন্য রোজ শিয়ালদা যাওয়ার দরকার নেই; বাড়ি থেকেই শিখুন চাকরির উপযোগী দক্ষতা।'
        },
        local: {
            en: 'Many people in Barrackpore and nearby towns along the Sealdah main line commute to Kolkata for work and classes. That commute eats hours every day. With short recorded lessons you can learn on the train itself, then practise at home, and still sit the same assessments and earn the same certificate.',
            bn: 'ব্যারাকপুর আর শিয়ালদা মেন লাইনের আশেপাশের শহরের অনেকেই কাজ বা ক্লাসের জন্য রোজ কলকাতা যান। এই যাতায়াতে প্রতিদিন কয়েক ঘণ্টা চলে যায়। ছোট ছোট রেকর্ড করা ক্লাস ট্রেনেই দেখে নিন, বাড়িতে প্র্যাকটিস করুন, আর একই পরীক্ষা দিয়ে একই সার্টিফিকেট পান।'
        },
        forWho: {
            en: ['College students from Barrackpore and nearby towns preparing for their first job', 'Job seekers who want Excel and AI on their CV without paying for city coaching', 'Shop owners and home businesses that want to keep accounts in Excel and promote with AI'],
            bn: ['প্রথম চাকরির প্রস্তুতি নিচ্ছেন এমন ব্যারাকপুর ও আশেপাশের কলেজ ছাত্রছাত্রী', 'শহরের কোচিংয়ের খরচ ছাড়াই সিভিতে Excel আর AI যোগ করতে চাওয়া চাকরিপ্রার্থী', 'Excel-এ হিসাব রাখতে আর AI দিয়ে প্রচার করতে চাওয়া দোকানদার ও হোম বিজনেস']
        },
        faqs: {
            en: [
                ['Do I need to travel to Kolkata for any class or exam?', 'No. Lessons, assessments and the certificate are all online.'],
                ['Can I learn only on my phone?', 'Yes, lessons play on any phone. For Excel and Power BI practice a laptop or desktop helps, but you can start on your phone.']
            ],
            bn: [
                ['কোনো ক্লাস বা পরীক্ষার জন্য কি কলকাতা যেতে হবে?', 'না। ক্লাস, পরীক্ষা আর সার্টিফিকেট সবই অনলাইনে।'],
                ['শুধু মোবাইলে কি শেখা যাবে?', 'হ্যাঁ, যেকোনো মোবাইলে ক্লাস চলে। Excel আর Power BI প্র্যাকটিসের জন্য ল্যাপটপ বা ডেস্কটপ থাকলে সুবিধা, তবে শুরু মোবাইল দিয়েই করা যায়।']
            ]
        }
    },
    {
        slug: 'howrah', country: 'IN',
        name: { en: 'Howrah', bn: 'হাওড়া' },
        intro: {
            en: 'Learn Excel, Power BI and AI tools online in Howrah, in Bengali + English. Built for students, office staff and the family businesses that run on spreadsheets.',
            bn: 'হাওড়া থেকে অনলাইনে শিখুন Excel, Power BI আর AI টুল, বাংলা + ইংরেজিতে। ছাত্রছাত্রী, অফিস কর্মী আর স্প্রেডশিটে চলা পারিবারিক ব্যবসার জন্য তৈরি।'
        },
        local: {
            en: 'Howrah has long been a centre of small manufacturing, engineering workshops and trading. Stock, orders, salaries and GST records in these businesses increasingly live in Excel. Someone who can build a clean sheet, a pivot table and a simple dashboard saves a business hours every week.',
            bn: 'হাওড়া বহুদিন ধরে ছোট কারখানা, ইঞ্জিনিয়ারিং ওয়ার্কশপ আর ব্যবসার কেন্দ্র। এসব ব্যবসার স্টক, অর্ডার, বেতন আর GST-র হিসাব এখন বেশিরভাগই Excel-এ রাখা হয়। যিনি পরিষ্কার শিট, পিভট টেবিল আর সহজ ড্যাশবোর্ড বানাতে পারেন, তিনি ব্যবসার প্রতি সপ্তাহে অনেক ঘণ্টা বাঁচান।'
        },
        forWho: {
            en: ['Students who want a practical skill alongside their degree', 'Accounts and office staff in Howrah businesses', 'Owners of family businesses who want to track stock and sales properly'],
            bn: ['ডিগ্রির পাশাপাশি হাতে-কলমে দক্ষতা চাওয়া ছাত্রছাত্রী', 'হাওড়ার ব্যবসা প্রতিষ্ঠানের অ্যাকাউন্টস ও অফিস কর্মী', 'স্টক আর বিক্রির ঠিকঠাক হিসাব রাখতে চাওয়া পারিবারিক ব্যবসার মালিক']
        },
        faqs: {
            en: [
                ['I run a small business. Which course should I start with?', 'Start with MS Excel with Generative AI. It covers the formulas, pivot tables and dashboards you need to track stock, sales and payments.'],
                ['Is it useful if I have never used a computer much?', 'Yes. The Excel course starts from the interface and basic menus and moves slowly, in Bengali.']
            ],
            bn: [
                ['আমার ছোট ব্যবসা আছে। কোন কোর্স দিয়ে শুরু করব?', 'জেনারেটিভ AI সহ MS Excel দিয়ে শুরু করুন। স্টক, বিক্রি আর পেমেন্টের হিসাবের জন্য দরকারি ফর্মুলা, পিভট টেবিল আর ড্যাশবোর্ড এতে শেখানো হয়।'],
                ['কম্পিউটার বেশি ব্যবহার না করলেও কি কাজে লাগবে?', 'হ্যাঁ। Excel কোর্স একদম ইন্টারফেস আর বেসিক মেনু থেকে, ধীরে ধীরে, বাংলায় শুরু হয়।']
            ]
        }
    },
    {
        slug: 'salt-lake', country: 'IN',
        name: { en: 'Salt Lake', bn: 'সল্টলেক' },
        intro: {
            en: 'An online data and AI course for Salt Lake (Bidhannagar) and Sector V professionals, in Bengali + English. Short lessons that fit around office shifts.',
            bn: 'সল্টলেক (বিধাননগর) আর সেক্টর ফাইভের কর্মীদের জন্য অনলাইন ডেটা ও AI কোর্স, বাংলা + ইংরেজিতে। অফিসের শিফটের ফাঁকে দেখার মতো ছোট ক্লাস।'
        },
        local: {
            en: 'Sector V is Kolkata\'s biggest IT and back-office hub, and many roles there run on Excel reporting, MIS and dashboards. Moving from a process role to an MIS, reporting or analyst role usually means proving you can handle Excel, Power BI and AI tools well. Our courses are built for exactly that step.',
            bn: 'সেক্টর ফাইভ কলকাতার সবচেয়ে বড় আইটি আর ব্যাক-অফিস হাব, আর সেখানকার অনেক কাজই Excel রিপোর্টিং, MIS আর ড্যাশবোর্ডে চলে। প্রসেস রোল থেকে MIS, রিপোর্টিং বা অ্যানালিস্ট রোলে যেতে সাধারণত দেখাতে হয় যে আপনি Excel, Power BI আর AI টুল ভালো পারেন। আমাদের কোর্স ঠিক এই ধাপের জন্যই তৈরি।'
        },
        forWho: {
            en: ['BPO and IT staff aiming for MIS or analyst roles', 'Night- and rotational-shift workers who need flexible, recorded lessons', 'Freshers in Salt Lake looking for their first corporate job'],
            bn: ['MIS বা অ্যানালিস্ট রোলে যেতে চাওয়া BPO ও আইটি কর্মী', 'নাইট বা রোটেশনাল শিফটে কাজ করা, তাই রেকর্ড করা ক্লাস দরকার এমন কর্মী', 'সল্টলেকে প্রথম কর্পোরেট চাকরি খুঁজছেন এমন ফ্রেশার']
        },
        faqs: {
            en: [
                ['I work night shifts. Can I still follow the course?', 'Yes. Recorded lessons are available anytime, so you can learn before or after your shift.'],
                ['Excel or Power BI first?', 'If you are not yet confident with pivot tables and VLOOKUP, take Excel first. If you already use Excel daily, go straight to Power BI.']
            ],
            bn: [
                ['আমি নাইট শিফটে কাজ করি। কোর্স কি করতে পারব?', 'হ্যাঁ। রেকর্ড করা ক্লাস যেকোনো সময় দেখা যায়, তাই শিফটের আগে বা পরে শিখতে পারবেন।'],
                ['আগে Excel, না Power BI?', 'পিভট টেবিল আর VLOOKUP-এ এখনও স্বচ্ছন্দ না হলে আগে Excel করুন। রোজ Excel ব্যবহার করলে সরাসরি Power BI-তে যান।']
            ]
        }
    },
    {
        slug: 'siliguri', country: 'IN',
        name: { en: 'Siliguri', bn: 'শিলিগুড়ি' },
        intro: {
            en: 'Learn AI tools, Excel and Power BI online in Siliguri, in Bengali + English. Get the same courses students take in Kolkata, without moving to Kolkata.',
            bn: 'শিলিগুড়ি থেকে অনলাইনে শিখুন AI টুল, Excel আর Power BI, বাংলা + ইংরেজিতে। কলকাতায় না গিয়েই কলকাতার ছাত্রছাত্রীদের মতো একই কোর্স।'
        },
        local: {
            en: 'Siliguri is the trading and transport gateway to North Bengal, Sikkim and the Northeast, with businesses in wholesale, logistics, tea and tourism. Good training options are fewer than in Kolkata, so many students used to move away to learn. An online course lets you build Excel and AI skills here and use them in local businesses or remote jobs.',
            bn: 'শিলিগুড়ি উত্তরবঙ্গ, সিকিম আর উত্তর-পূর্বের ব্যবসা ও যাতায়াতের প্রবেশদ্বার, যেখানে পাইকারি ব্যবসা, লজিস্টিক্স, চা আর পর্যটনের কাজ। কলকাতার তুলনায় এখানে ভালো ট্রেনিংয়ের সুযোগ কম, তাই অনেককে শিখতে বাইরে যেতে হত। অনলাইন কোর্সে এখানেই Excel আর AI শিখে স্থানীয় ব্যবসা বা রিমোট চাকরিতে কাজে লাগান।'
        },
        forWho: {
            en: ['Students in Siliguri who do not want to relocate for training', 'Staff in wholesale, transport and tea businesses who manage records in Excel', 'Hotel, homestay and travel businesses that want to market themselves with AI'],
            bn: ['ট্রেনিংয়ের জন্য শহর ছাড়তে চান না এমন শিলিগুড়ির ছাত্রছাত্রী', 'পাইকারি, পরিবহন আর চা ব্যবসায় Excel-এ হিসাব রাখা কর্মী', 'AI দিয়ে নিজেদের প্রচার করতে চাওয়া হোটেল, হোমস্টে আর ট্রাভেল ব্যবসা']
        },
        faqs: {
            en: [
                ['Is the internet in hilly or rural areas enough?', 'Lessons are short videos that play on mobile data. If the connection drops, you can continue from where you stopped.'],
                ['Can AI tools help a travel or homestay business?', 'Yes. The Gen AI course covers AI images, short videos and ad copy, which you can use for listings and social media.']
            ],
            bn: [
                ['পাহাড় বা গ্রামের ইন্টারনেটে কি চলবে?', 'ক্লাসগুলো ছোট ভিডিও, মোবাইল ডেটাতেই চলে। সংযোগ কেটে গেলে যেখানে থেমেছিলেন সেখান থেকে আবার দেখুন।'],
                ['AI টুল কি ট্রাভেল বা হোমস্টে ব্যবসায় কাজে লাগবে?', 'হ্যাঁ। জেন AI কোর্সে AI ছবি, ছোট ভিডিও আর বিজ্ঞাপনের লেখা শেখানো হয়, যা লিস্টিং আর সোশ্যাল মিডিয়ায় ব্যবহার করতে পারবেন।']
            ]
        }
    },
    {
        slug: 'durgapur', country: 'IN',
        name: { en: 'Durgapur', bn: 'দুর্গাপুর' },
        intro: {
            en: 'An online Excel, Power BI and AI course for Durgapur engineering students and industry staff, in Bengali + English.',
            bn: 'দুর্গাপুরের ইঞ্জিনিয়ারিং ছাত্রছাত্রী আর শিল্পকর্মীদের জন্য অনলাইন Excel, Power BI আর AI কোর্স, বাংলা + ইংরেজিতে।'
        },
        local: {
            en: 'Durgapur is one of West Bengal\'s main industrial cities, built around steel and engineering, with a large population of engineering students. Plants and ancillary units track production, maintenance and stock in spreadsheets, and more of them now want dashboards. Excel and Power BI turn an engineering degree into a profile that also handles data.',
            bn: 'দুর্গাপুর পশ্চিমবঙ্গের অন্যতম প্রধান শিল্পশহর, ইস্পাত আর ইঞ্জিনিয়ারিংকে ঘিরে গড়ে ওঠা, আর এখানে প্রচুর ইঞ্জিনিয়ারিং ছাত্রছাত্রী। কারখানা আর সহায়ক ইউনিটগুলো উৎপাদন, রক্ষণাবেক্ষণ আর স্টকের হিসাব স্প্রেডশিটে রাখে, আর এখন অনেকেই ড্যাশবোর্ড চায়। Excel আর Power BI একটা ইঞ্জিনিয়ারিং ডিগ্রিকে এমন প্রোফাইলে বদলে দেয়, যে ডেটাও সামলাতে পারে।'
        },
        forWho: {
            en: ['Engineering and diploma students who want a data skill for placements', 'Plant and production staff who report output and downtime in Excel', 'Graduates preparing for analyst or MIS roles in industry'],
            bn: ['প্লেসমেন্টের জন্য ডেটার দক্ষতা চাওয়া ইঞ্জিনিয়ারিং ও ডিপ্লোমা ছাত্রছাত্রী', 'Excel-এ উৎপাদন আর ডাউনটাইম রিপোর্ট করা প্ল্যান্ট ও প্রোডাকশন কর্মী', 'শিল্পক্ষেত্রে অ্যানালিস্ট বা MIS রোলের প্রস্তুতি নিচ্ছেন এমন গ্র্যাজুয়েট']
        },
        faqs: {
            en: [
                ['Does the Excel course cover production reports?', 'Yes. Chapter 9 builds dashboards for production and output metrics, with histograms and line graphs.'],
                ['Is Power BI useful for engineering students?', 'Yes. Power BI is widely used to report plant, project and operations data, and the capstone gives you a dashboard project for your CV.']
            ],
            bn: [
                ['Excel কোর্সে কি প্রোডাকশন রিপোর্ট শেখানো হয়?', 'হ্যাঁ। অধ্যায় ৯-এ উৎপাদন ও আউটপুটের হিসাবের জন্য হিস্টোগ্রাম আর লাইন গ্রাফ দিয়ে ড্যাশবোর্ড বানানো হয়।'],
                ['ইঞ্জিনিয়ারিং ছাত্রছাত্রীদের কি Power BI কাজে লাগবে?', 'হ্যাঁ। প্ল্যান্ট, প্রজেক্ট আর অপারেশনের ডেটা রিপোর্ট করতে Power BI ব্যাপকভাবে ব্যবহার হয়, আর ক্যাপস্টোনে সিভির জন্য একটা ড্যাশবোর্ড প্রজেক্ট পাবেন।']
            ]
        }
    },
    {
        slug: 'dhaka', country: 'BD',
        name: { en: 'Dhaka', bn: 'ঢাকা' },
        intro: {
            en: 'Learn AI tools, MS Excel and Power BI online from Dhaka, taught in Bengali + English. Beginner-friendly courses with a certificate, open to students in Bangladesh.',
            bn: 'ঢাকা থেকে অনলাইনে শিখুন AI টুল, MS Excel আর Power BI, বাংলা + ইংরেজিতে। নতুনদের উপযোগী কোর্স, সার্টিফিকেট সহ, বাংলাদেশের শিক্ষার্থীদের জন্য খোলা।'
        },
        local: {
            en: 'Dhaka\'s garment and export houses, banks, NGOs and fast-growing startups all depend on Excel reporting, and more teams now use AI tools to work faster. Many young people in Dhaka also freelance for clients abroad, where Excel, data and AI skills are in steady demand. Learning in Bengali makes the hard parts easier to follow.',
            bn: 'ঢাকার গার্মেন্টস ও রপ্তানি প্রতিষ্ঠান, ব্যাংক, এনজিও আর দ্রুত বাড়তে থাকা স্টার্টআপ, সবাই Excel রিপোর্টিংয়ের ওপর নির্ভর করে, আর আরও বেশি টিম এখন দ্রুত কাজের জন্য AI টুল ব্যবহার করছে। ঢাকার অনেক তরুণ বিদেশি ক্লায়েন্টের জন্য ফ্রিল্যান্সিংও করেন, যেখানে Excel, ডেটা আর AI দক্ষতার চাহিদা সবসময় আছে। বাংলায় শিখলে কঠিন বিষয়গুলোও সহজে বোঝা যায়।'
        },
        forWho: {
            en: ['University students who want a job-ready skill before graduating', 'Merchandisers, accounts and admin staff who live in Excel', 'Freelancers who want to offer data entry, Excel, dashboard or AI content services'],
            bn: ['পাস করার আগেই চাকরির উপযোগী দক্ষতা চাওয়া বিশ্ববিদ্যালয়ের শিক্ষার্থী', 'সারাদিন Excel-এ কাজ করা মার্চেন্ডাইজার, অ্যাকাউন্টস আর অ্যাডমিন কর্মী', 'ডেটা এন্ট্রি, Excel, ড্যাশবোর্ড বা AI কনটেন্টের সার্ভিস দিতে চাওয়া ফ্রিল্যান্সার']
        },
        note: BD_NOTE,
        faqs: {
            en: [
                ['Can I join from Bangladesh?', 'Yes. Everything is online. ' + BD_NOTE.en],
                ['Will these skills help with freelancing?', 'Yes. Excel dashboards, Power BI reports and AI-made content are common freelance jobs, and each course ends with a project you can show clients.']
            ],
            bn: [
                ['বাংলাদেশ থেকে কি যোগ দেওয়া যাবে?', 'হ্যাঁ। সবকিছু অনলাইনে। ' + BD_NOTE.bn],
                ['এই দক্ষতা কি ফ্রিল্যান্সিংয়ে কাজে লাগবে?', 'হ্যাঁ। Excel ড্যাশবোর্ড, Power BI রিপোর্ট আর AI দিয়ে তৈরি কনটেন্ট খুব প্রচলিত ফ্রিল্যান্স কাজ, আর প্রতিটি কোর্স শেষ হয় এমন প্রজেক্ট দিয়ে যা ক্লায়েন্টকে দেখাতে পারবেন।']
            ]
        }
    },
    {
        slug: 'chittagong', country: 'BD',
        name: { en: 'Chattogram (Chittagong)', bn: 'চট্টগ্রাম' },
        intro: {
            en: 'An online Excel, Power BI and AI course for Chattogram (Chittagong), in Bengali + English. Practical skills for port, shipping and trading jobs, open to students in Bangladesh.',
            bn: 'চট্টগ্রামের জন্য অনলাইন Excel, Power BI আর AI কোর্স, বাংলা + ইংরেজিতে। বন্দর, শিপিং আর ব্যবসার কাজের জন্য হাতে-কলমে দক্ষতা, বাংলাদেশের শিক্ষার্থীদের জন্য খোলা।'
        },
        local: {
            en: 'Chattogram is Bangladesh\'s main port city, and much of its work is in shipping, freight forwarding, import-export and industry. Tracking shipments, costs and documents is spreadsheet work, and managers increasingly want it as dashboards. Excel and Power BI are the fastest way to move into these roles.',
            bn: 'চট্টগ্রাম বাংলাদেশের প্রধান বন্দরনগরী, আর এখানকার অনেক কাজই শিপিং, ফ্রেইট ফরোয়ার্ডিং, আমদানি-রপ্তানি আর শিল্পে। চালান, খরচ আর কাগজপত্রের হিসাব রাখা মানেই স্প্রেডশিটের কাজ, আর ম্যানেজাররা এখন তা ড্যাশবোর্ডে দেখতে চান। এসব কাজে ঢোকার সবচেয়ে দ্রুত পথ Excel আর Power BI।'
        },
        forWho: {
            en: ['Students who want to work in shipping, logistics or trading companies', 'Commercial, documentation and accounts staff who track shipments in Excel', 'Business owners in import-export who want clear reports of costs and margins'],
            bn: ['শিপিং, লজিস্টিক্স বা ট্রেডিং কোম্পানিতে কাজ করতে চাওয়া শিক্ষার্থী', 'Excel-এ চালানের হিসাব রাখা কমার্শিয়াল, ডকুমেন্টেশন আর অ্যাকাউন্টস কর্মী', 'খরচ আর লাভের পরিষ্কার রিপোর্ট চাওয়া আমদানি-রপ্তানির ব্যবসায়ী']
        },
        note: BD_NOTE,
        faqs: {
            en: [
                ['Can I join from Chattogram?', 'Yes. ' + BD_NOTE.en],
                ['Which course suits logistics work?', 'Start with Excel for lookups, pivot tables and cost analysis, then add Power BI to turn shipment data into dashboards.']
            ],
            bn: [
                ['চট্টগ্রাম থেকে কি যোগ দেওয়া যাবে?', 'হ্যাঁ। ' + BD_NOTE.bn],
                ['লজিস্টিক্সের কাজে কোন কোর্স ভালো?', 'লুকআপ, পিভট টেবিল আর খরচের হিসাবের জন্য আগে Excel করুন, তারপর চালানের ডেটা দিয়ে ড্যাশবোর্ড বানাতে Power BI যোগ করুন।']
            ]
        }
    },
    {
        slug: 'sylhet', country: 'BD',
        name: { en: 'Sylhet', bn: 'সিলেট' },
        intro: {
            en: 'Learn AI tools and Excel online in Sylhet, in Bengali + English. Skills for freelancing, online business and office jobs, open to students in Bangladesh.',
            bn: 'সিলেট থেকে অনলাইনে শিখুন AI টুল আর Excel, বাংলা + ইংরেজিতে। ফ্রিল্যান্সিং, অনলাইন ব্যবসা আর অফিসের চাকরির দক্ষতা, বাংলাদেশের শিক্ষার্থীদের জন্য খোলা।'
        },
        local: {
            en: 'Sylhet has strong links abroad, a growing number of young freelancers and online sellers, and a tea and tourism economy. AI tools help you create ads, product photos, videos and posts in minutes, and Excel keeps orders and payments in order. Both skills work for a local business or for clients anywhere.',
            bn: 'সিলেটের বিদেশের সাথে গভীর যোগাযোগ, বাড়তে থাকা তরুণ ফ্রিল্যান্সার ও অনলাইন বিক্রেতা, আর চা ও পর্যটনের অর্থনীতি। AI টুল দিয়ে কয়েক মিনিটে বিজ্ঞাপন, প্রোডাক্টের ছবি, ভিডিও আর পোস্ট বানানো যায়, আর Excel অর্ডার ও পেমেন্টের হিসাব ঠিক রাখে। দুটো দক্ষতাই স্থানীয় ব্যবসা বা যেকোনো জায়গার ক্লায়েন্টের জন্য কাজে লাগে।'
        },
        forWho: {
            en: ['Young people starting freelancing or an online shop', 'Students who want an AI skill that works from home', 'Small businesses in tea, tourism and retail that need better marketing and records'],
            bn: ['ফ্রিল্যান্সিং বা অনলাইন শপ শুরু করছেন এমন তরুণ', 'বাড়ি থেকে কাজে লাগানো যায় এমন AI দক্ষতা চাওয়া শিক্ষার্থী', 'ভালো মার্কেটিং আর হিসাব দরকার এমন চা, পর্যটন ও খুচরা ব্যবসা']
        },
        note: BD_NOTE,
        faqs: {
            en: [
                ['Can I join from Sylhet?', 'Yes. ' + BD_NOTE.en],
                ['I sell online. Which course helps most?', 'Gen AI Tools Mastery. It covers AI product photos, short videos, ad scripts and voiceovers for your page and ads.']
            ],
            bn: [
                ['সিলেট থেকে কি যোগ দেওয়া যাবে?', 'হ্যাঁ। ' + BD_NOTE.bn],
                ['আমি অনলাইনে বিক্রি করি। কোন কোর্স সবচেয়ে কাজে লাগবে?', 'জেন AI টুলস মাস্টারি। এতে পেজ আর বিজ্ঞাপনের জন্য AI প্রোডাক্ট ছবি, ছোট ভিডিও, বিজ্ঞাপনের স্ক্রিপ্ট আর ভয়েসওভার শেখানো হয়।']
            ]
        }
    }
];

// One page per subject, for searches without a city ("excel course in bengali").
export const TOPICS = [
    {
        slug: 'data-analyst-course', bundle: ['excel', 'powerbi', 'ai'],
        title: { en: 'Data Analyst Course Online: Excel, Power BI & AI, with Certificate', bn: 'ডাটা অ্যানালিস্ট কোর্স: এক্সেল, Power BI ও এআই, বাংলায় অনলাইন' },
        h1: { en: 'Data analyst course online: Excel, Power BI and AI', bn: 'ডাটা অ্যানালিস্ট কোর্স: এক্সেল, Power BI আর এআই' },
        intro: {
            en: 'A beginner data analyst path in three courses: advanced Excel to clean and analyse data, Power BI to build dashboards, and AI tools to work faster. Learn online in Bengali + English and finish with portfolio projects and certificates.',
            bn: 'নতুনদের জন্য তিনটি কোর্সে ডাটা অ্যানালিস্ট হওয়ার পথ: ডাটা ক্লিন ও অ্যানালাইসিসের জন্য অ্যাডভান্সড এক্সেল, ড্যাশবোর্ডের জন্য Power BI, আর দ্রুত কাজের জন্য এআই টুল। বাংলা + ইংরেজিতে অনলাইনে শিখুন, শেষে পোর্টফোলিও প্রজেক্ট আর সার্টিফিকেট।'
        },
        steps: {
            en: ['Step 1, Advanced Excel: formulas, VLOOKUP, pivot tables, statistics and dashboards', 'Step 2, Power BI: Power Query, data modelling, DAX and interactive dashboards', 'Step 3, AI tools: ChatGPT for analysis, reports and presentations'],
            bn: ['ধাপ ১, অ্যাডভান্সড এক্সেল: ফর্মুলা, VLOOKUP, পিভট টেবিল, স্ট্যাটিস্টিক্স আর ড্যাশবোর্ড', 'ধাপ ২, Power BI: Power Query, ডাটা মডেলিং, DAX আর ইন্টার‍্যাক্টিভ ড্যাশবোর্ড', 'ধাপ ৩, এআই টুল: অ্যানালাইসিস, রিপোর্ট আর প্রেজেন্টেশনে ChatGPT']
        },
        faqs: {
            en: [
                ['Can I become a data analyst without a technical background?', 'Yes, many people start here. Begin with Excel, then Power BI. You do not need coding for either, and the projects give you work to show employers. We do not promise placements.'],
                ['How long does the data analyst path take?', 'Recorded courses go at your pace; most learners finish one course in a few weeks. Each live cohort runs for 3 months.']
            ],
            bn: [
                ['টেকনিক্যাল ব্যাকগ্রাউন্ড ছাড়া কি ডাটা অ্যানালিস্ট হওয়া যায়?', 'হ্যাঁ, অনেকেই এখান থেকে শুরু করেন। আগে এক্সেল, তারপর Power BI। কোনোটাতেই কোডিং লাগে না, আর প্রজেক্টগুলো নিয়োগকর্তাকে দেখানোর মতো কাজ দেয়। আমরা প্লেসমেন্টের প্রতিশ্রুতি দিই না।'],
                ['ডাটা অ্যানালিস্টের পুরো পথ শেষ করতে কত সময় লাগে?', 'রেকর্ড করা কোর্স নিজের গতিতে চলে; বেশিরভাগ শিক্ষার্থী কয়েক সপ্তাহে একটা কোর্স শেষ করেন। প্রতিটি লাইভ কোহর্ট ৩ মাসের।']
            ]
        }
    },
    {
        slug: 'excel-course', course: 'excel',
        title: { en: 'Advanced Excel Course with AI & ChatGPT, Online with Certificate', bn: 'এআই ও ChatGPT সহ অ্যাডভান্সড এক্সেল কোর্স, বাংলায় অনলাইন' },
        h1: { en: 'Advanced Excel course with AI and ChatGPT', bn: 'এআই ও ChatGPT সহ অ্যাডভান্সড এক্সেল কোর্স' },
        intro: {
            en: 'An MS Excel course that goes from basic to advanced Excel: VLOOKUP, pivot tables, dashboards, financial analysis and ChatGPT for Excel. Taught online in Bengali + English, with assessments and a certificate.',
            bn: 'একদম নতুন থেকে পিভট টেবিল, ড্যাশবোর্ড আর Excel-এর ভেতরে ChatGPT পর্যন্ত। অনলাইনে, বাংলা + ইংরেজিতে, পরীক্ষা আর সার্টিফিকেট সহ।'
        },
        faqs: {
            en: [
                ['Is this Excel course for complete beginners?', 'Yes. It starts with the interface and basic menus and builds up to dashboards and financial analysis.'],
                ['Does it cover VLOOKUP and pivot tables?', 'Yes. VLOOKUP, HLOOKUP, SUMIF and COUNTIF are in chapter 4, and pivot tables with slicers in chapter 8.']
            ],
            bn: [
                ['এই Excel কোর্স কি একদম নতুনদের জন্য?', 'হ্যাঁ। ইন্টারফেস আর বেসিক মেনু দিয়ে শুরু হয়ে ড্যাশবোর্ড আর ফিনান্সিয়াল অ্যানালাইসিস পর্যন্ত যায়।'],
                ['VLOOKUP আর পিভট টেবিল কি শেখানো হয়?', 'হ্যাঁ। অধ্যায় ৪-এ VLOOKUP, HLOOKUP, SUMIF আর COUNTIF, আর অধ্যায় ৮-এ স্লাইসার সহ পিভট টেবিল।']
            ]
        }
    },
    {
        slug: 'ai-course', course: 'ai',
        title: { en: 'AI Course Online: Generative AI Tools & ChatGPT, with Certificate', bn: 'এআই কোর্স: জেনারেটিভ এআই টুলস ও চ্যাটজিপিটি, বাংলায় অনলাইন' },
        h1: { en: 'AI course online: generative AI tools and ChatGPT', bn: 'এআই কোর্স: জেনারেটিভ এআই টুলস ও চ্যাটজিপিটি' },
        intro: {
            en: 'A practical AI course for beginners: learn generative AI tools and ChatGPT for real work, from ads, product photos, reels and voiceovers to reports, LinkedIn and a portfolio website. No coding needed.',
            bn: 'আসল কাজে ChatGPT আর অন্যান্য AI টুল ব্যবহার শিখুন: বিজ্ঞাপন, প্রোডাক্টের ছবি, রিলস, ভয়েসওভার, রিপোর্ট, LinkedIn আর পোর্টফোলিও ওয়েবসাইট। কোডিং লাগে না।'
        },
        faqs: {
            en: [
                ['Do I need coding to learn AI tools?', 'No. The course uses ready-made AI tools and no-code builders.'],
                ['Will I learn more than ChatGPT?', 'Yes. Beyond ChatGPT you learn AI image, video and voice tools, AI presentations and a no-code website builder.']
            ],
            bn: [
                ['AI টুল শিখতে কি কোডিং লাগে?', 'না। কোর্সে তৈরি AI টুল আর নো-কোড বিল্ডার ব্যবহার করা হয়।'],
                ['শুধু ChatGPT, নাকি আরও কিছু শিখব?', 'আরও অনেক কিছু। ChatGPT ছাড়াও AI ছবি, ভিডিও আর ভয়েস টুল, AI প্রেজেন্টেশন আর নো-কোড ওয়েবসাইট বিল্ডার শিখবেন।']
            ]
        }
    },
    {
        slug: 'power-bi-course', course: 'powerbi',
        title: { en: 'Power BI Course Online with Certificate: Beginner to Dashboards', bn: 'Power BI কোর্স (পাওয়ার বিআই): বাংলায় অনলাইন, সার্টিফিকেট সহ' },
        h1: { en: 'Power BI course with certificate, beginner to dashboards', bn: 'Power BI কোর্স (পাওয়ার বিআই), শুরু থেকে ড্যাশবোর্ড' },
        intro: {
            en: 'Clean data with Power Query, build a data model, write DAX and design interactive dashboards. Finish with an end-to-end project for your portfolio.',
            bn: 'Power Query দিয়ে ডেটা ক্লিন, ডেটা মডেল তৈরি, DAX লেখা আর ইন্টার‍্যাক্টিভ ড্যাশবোর্ড ডিজাইন। শেষে পোর্টফোলিওর জন্য সম্পূর্ণ একটা প্রজেক্ট।'
        },
        faqs: {
            en: [
                ['Do I need to know Excel before Power BI?', 'Basic Excel helps. If you have never used pivot tables or VLOOKUP, take the Excel course first.'],
                ['Is DAX covered?', 'Yes. DAX measures, SUM, COUNT, AVERAGE and an introduction to time intelligence.']
            ],
            bn: [
                ['Power BI-এর আগে কি Excel জানতে হবে?', 'বেসিক Excel জানলে সুবিধা। পিভট টেবিল বা VLOOKUP কখনও ব্যবহার না করলে আগে Excel কোর্স করুন।'],
                ['DAX কি শেখানো হয়?', 'হ্যাঁ। DAX মেজার, SUM, COUNT, AVERAGE আর টাইম ইন্টেলিজেন্সের পরিচিতি।']
            ]
        }
    }
];
