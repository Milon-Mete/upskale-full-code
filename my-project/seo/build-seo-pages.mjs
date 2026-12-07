// Builds the static SEO pages, sitemap.xml and robots.txt into public/.
// Run from my-project:  node seo/build-seo-pages.mjs   (then npm run build)
//
// These are plain HTML pages, not part of the React app, so search engines
// read them instantly. Apache serves a real folder's index.html before the
// app's catch-all rule, so /ai-excel-course/kolkata/ works next to the SPA.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, COURSES, COMMON_FAQS, CITIES, TOPICS } from './content.mjs';

const PUBLIC = join(dirname(fileURLToPath(import.meta.url)), '..', 'public');
const LOGO = 'https://res.cloudinary.com/dvcs9x8yp/image/upload/v1775412223/20250730_170449_0000_uq4d24.png';
const FAVICON = 'https://res.cloudinary.com/dvcs9x8yp/image/upload/v1775412341/black_white_king_logo_20250815_165948_0000_tepz65.png';
const HUB = '/ai-excel-course/';
const BUNDLE_IMAGE = `${SITE}/images/courses/data-analyst-bundle-199.webp`;
const COURSE_ORDER = ['excel', 'ai', 'powerbi'];
// "in <city>" in Bengali takes the locative ending, so it is spelled out per place.
const LOC_BN = { bangladesh: 'বাংলাদেশে', kolkata: 'কলকাতায়', barrackpore: 'ব্যারাকপুরে', howrah: 'হাওড়ায়', 'salt-lake': 'সল্টলেকে', siliguri: 'শিলিগুড়িতে', durgapur: 'দুর্গাপুরে', dhaka: 'ঢাকায়', chittagong: 'চট্টগ্রামে', sylhet: 'সিলেটে' };
const locBn = (city) => LOC_BN[city.slug] || `${city.name.bn}-এ`;

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const inr = (n) => `₹${n.toLocaleString('en-IN')}`;
const pathFor = (lang, p) => (lang === 'bn' ? `/bn${p}` : p);
const jsonLd = (obj) => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;

// Words that change with the page language.
const T = {
    en: {
        home: 'Home', allCities: 'All cities', courses: 'The courses', who: 'Who it is for', why: (c) => `Why learn these skills in ${c}?`,
        how: 'How it works', faq: 'Questions', other: 'Learn from other cities', topics: 'Courses by subject',
        recorded: 'Recorded course', live: '3 Month Job Bootcamp', view: 'View course', modules: 'What you will learn',
        start: 'See all courses', switch: 'বাংলায় পড়ুন',
        steps: ['Pick a course and pay online by UPI or card', 'Watch short lessons in Bengali + English on your phone or laptop', 'Practise with real files, assignments and projects', 'Pass the assessment and download your certificate'],
        trust: 'ISO 9001:2015 certified · DPIIT-recognised startup (Startup India)',
        footer: 'UPSKALE is an online learning platform. All courses are taught online; there is no classroom to visit.'
    },
    bn: {
        home: 'হোম', allCities: 'সব শহর', courses: 'কোর্সগুলো', who: 'কাদের জন্য', why: (c) => `${c} কেন এই দক্ষতা শিখবেন?`,
        how: 'কীভাবে শিখবেন', faq: 'প্রশ্ন ও উত্তর', other: 'অন্যান্য শহর থেকে শিখুন', topics: 'বিষয় অনুযায়ী কোর্স',
        recorded: 'রেকর্ড করা কোর্স', live: '৩ মাসের জব বুটক্যাম্প', view: 'কোর্স দেখুন', modules: 'যা শিখবেন',
        start: 'সব কোর্স দেখুন', switch: 'Read in English',
        steps: ['কোর্স বেছে নিন, UPI বা কার্ডে অনলাইনে পেমেন্ট করুন', 'মোবাইল বা ল্যাপটপে বাংলা + ইংরেজিতে ছোট ছোট ক্লাস দেখুন', 'আসল ফাইল, অ্যাসাইনমেন্ট আর প্রজেক্ট দিয়ে প্র্যাকটিস করুন', 'পরীক্ষা দিন আর সার্টিফিকেট ডাউনলোড করুন'],
        trust: 'ISO 9001:2015 সার্টিফায়েড · DPIIT স্বীকৃত স্টার্টআপ (Startup India)',
        footer: 'UPSKALE একটি অনলাইন লার্নিং প্ল্যাটফর্ম। সব কোর্স অনলাইনে শেখানো হয়; সরাসরি যাওয়ার মতো কোনো ক্লাসরুম নেই।'
    }
};

const ORG = {
    '@type': 'EducationalOrganization',
    '@id': `${SITE}/#org`,
    name: 'UPSKALE',
    url: SITE,
    logo: LOGO,
    description: 'Online courses in AI tools, MS Excel and Power BI, taught in Bengali + English.',
    legalName: 'Chakraborty & Banerjee Associates Pvt Ltd',
    areaServed: ['IN', 'BD'],
    sameAs: ['https://youtube.com/@up-skale', 'https://www.linkedin.com/company/up-skale/', 'https://www.instagram.com/upskale.co', 'https://www.facebook.com/share/1Bv3CYX3gh/'],
    knowsLanguage: ['bn', 'en']
};

const courseLd = (key, lang) => {
    const c = COURSES[key];
    return {
        '@type': 'Course',
        name: c.name[lang],
        description: c.blurb[lang],
        url: SITE + c.href,
        image: c.image,
        inLanguage: ['bn', 'en'],
        provider: { '@id': `${SITE}/#org` },
        offers: { '@type': 'Offer', category: 'Paid', price: c.recorded, priceCurrency: 'INR', url: SITE + c.href },
        hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'Online', inLanguage: 'bn' }
    };
};

const CSS = `
:root{--bg:#0a0a0b;--card:#141416;--line:#26262a;--text:#f4f4f5;--muted:#a1a1aa;--green:#00d26a;--green2:#008a45}
*{box-sizing:border-box;margin:0;padding:0}
body{background:var(--bg);color:var(--text);font-family:Satoshi,'Hind Siliguri',system-ui,sans-serif;line-height:1.6;-webkit-font-smoothing:antialiased}
body.bn{font-family:'Hind Siliguri',Satoshi,system-ui,sans-serif}
a{color:inherit}
.wrap{max-width:960px;margin:0 auto;padding:0 16px}
header{border-bottom:1px solid var(--line)}
header .wrap{display:flex;align-items:center;justify-content:space-between;height:64px}
header img{height:26px;width:auto;display:block}
.lang{font-size:14px;font-weight:700;color:var(--green);text-decoration:none;border:1px solid var(--line);padding:6px 12px;border-radius:999px}
.crumbs{font-size:13px;color:var(--muted);padding:18px 0 0}
.crumbs a{text-decoration:none}
.hero{padding:28px 0 36px}
.tag{display:inline-block;font-size:12px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:var(--green);margin-bottom:12px}
h1{font-size:clamp(30px,6vw,46px);line-height:1.12;font-weight:900;letter-spacing:-.02em}
.lead{font-size:18px;color:#d4d4d8;margin-top:14px;max-width:720px}
.cta{display:inline-flex;align-items:center;gap:8px;margin-top:22px;background:var(--green2);color:#fff;font-weight:800;text-decoration:none;padding:14px 22px;border-radius:14px}
.cta:hover{background:#00a352}
section{padding:30px 0;border-top:1px solid var(--line)}
h2{font-size:24px;font-weight:900;margin-bottom:14px;letter-spacing:-.01em}
p+p{margin-top:12px}
.grid{display:grid;gap:16px}
@media(min-width:760px){.grid{grid-template-columns:repeat(3,1fr)}}
.card{background:var(--card);border:1px solid var(--line);border-radius:18px;overflow:hidden;display:flex;flex-direction:column}
.card img{width:100%;height:auto;aspect-ratio:3/2;object-fit:cover;display:block;background:#1c1c20}
.card .in{padding:16px;display:flex;flex-direction:column;gap:8px;flex:1}
.card h3{font-size:18px;font-weight:800;line-height:1.3}
.card p{font-size:14px;color:var(--muted)}
.price{font-size:14px;color:#d4d4d8}.price b{color:#fff}
details{font-size:14px;color:var(--muted)}
summary{cursor:pointer;color:var(--text);font-weight:700}
details ul{margin:8px 0 0 18px}
.card .cta{margin-top:auto;justify-content:center;font-size:15px;padding:11px 16px}
ul.list{list-style:none;display:grid;gap:10px}
ul.list li{padding-left:28px;position:relative}
ul.list li:before{content:'✓';position:absolute;left:0;color:var(--green);font-weight:900}
ol.steps{list-style:none;counter-reset:s;display:grid;gap:12px}
@media(min-width:760px){ol.steps{grid-template-columns:repeat(4,1fr)}}
ol.steps li{counter-increment:s;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:16px;font-size:15px}
ol.steps li:before{content:counter(s);display:flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:50%;background:var(--green2);font-weight:900;margin-bottom:8px}
.note{background:#0f1f16;border:1px solid #1d4d33;border-radius:14px;padding:14px 16px;margin-top:16px;font-size:15px}
.faq details{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:14px 16px;font-size:15px}
.faq details+details{margin-top:10px}
.faq p{margin-top:8px;color:#d4d4d8}
.links{display:flex;flex-wrap:wrap;gap:10px}
.links a{text-decoration:none;border:1px solid var(--line);background:var(--card);padding:8px 14px;border-radius:999px;font-size:14px;font-weight:700}
.links a:hover{border-color:var(--green)}
.trust{display:flex;align-items:center;gap:14px;flex-wrap:wrap;font-size:14px;color:var(--muted)}
.trust img{height:54px;width:auto;border-radius:8px;background:#fff}
footer{border-top:1px solid var(--line);padding:26px 0 40px;font-size:13px;color:var(--muted)}
`;

const page = ({ lang, path, title, description, h1, tag, crumbs, body, ld, altPath, image }) => {
    const other = lang === 'en' ? 'bn' : 'en';
    const enPath = lang === 'en' ? path : altPath;
    const bnPath = lang === 'bn' ? path : altPath;
    const crumbLd = {
        '@type': 'BreadcrumbList',
        itemListElement: crumbs.map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + p }))
    };
    return `<!doctype html>
<html lang="${lang === 'bn' ? 'bn' : 'en'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${SITE}${path}">
<link rel="alternate" hreflang="en" href="${SITE}${enPath}">
<link rel="alternate" hreflang="bn" href="${SITE}${bnPath}">
<link rel="alternate" hreflang="x-default" href="${SITE}${enPath}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="UPSKALE">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${SITE}${path}">
<meta property="og:image" content="${esc(image || COURSES.excel.image)}">
<meta property="og:locale" content="${lang === 'bn' ? 'bn_IN' : 'en_IN'}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" href="${FAVICON}">
<meta name="theme-color" content="#0a0a0b">
<link rel="preconnect" href="https://res.cloudinary.com">
<link href="https://api.fontshare.com/v2/css?f[]=satoshi@900,700,500&display=swap" rel="stylesheet">
${lang === 'bn' ? '<link href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;600;700&display=swap" rel="stylesheet">' : ''}
<style>${CSS}</style>
${jsonLd({ '@context': 'https://schema.org', '@graph': [ORG, crumbLd, ...ld] })}
</head>
<body class="${lang}">
<header><div class="wrap">
<a href="/" aria-label="UPSKALE home"><img src="${LOGO}" alt="UPSKALE" width="120" height="26"></a>
<a class="lang" href="${altPath}" hreflang="${other}" lang="${other}">${T[lang].switch}</a>
</div></header>
<main class="wrap">
<nav class="crumbs" aria-label="Breadcrumb">${crumbs.map(([name, p], i) => (i < crumbs.length - 1 ? `<a href="${p}">${esc(name)}</a> › ` : esc(name))).join('')}</nav>
<div class="hero">
<span class="tag">${esc(tag)}</span>
<h1>${esc(h1)}</h1>
${body.hero}
</div>
${body.rest}
</main>
<footer><div class="wrap">
<p>${T[lang].footer}</p>
<p style="margin-top:8px">© ${new Date().getFullYear()} UPSKALE · <a href="/">upskale.co</a></p>
</div></footer>
</body>
</html>
`;
};

const courseCards = (lang, keys = COURSE_ORDER) => `<div class="grid">${keys.map((key) => {
    const c = COURSES[key];
    return `<article class="card">
<img src="${c.image}" alt="${esc(c.name[lang])}" loading="lazy" width="640" height="427">
<div class="in">
<h3>${esc(c.name[lang])}</h3>
<p>${esc(c.blurb[lang])}</p>
<p class="price">${T[lang].recorded}: <b>${inr(c.recorded)}</b> · ${T[lang].live}: <b>${inr(c.live)}</b></p>
<details><summary>${T[lang].modules}</summary><ul>${c.modules[lang].map((m) => `<li>${esc(m)}</li>`).join('')}</ul></details>
<a class="cta" href="${c.href}">${T[lang].view} →</a>
</div></article>`;
}).join('')}</div>`;

const faqBlock = (lang, faqs) => `<section class="faq"><h2>${T[lang].faq}</h2>${faqs.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</section>`;
const faqLd = (faqs) => ({ '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });

const trustBlock = (lang) => `<div class="trust"><img src="/certificates/iso-9001-2015-small.jpg" alt="ISO 9001:2015" loading="lazy" width="38" height="54"><img src="/certificates/dpiit-startup-india-small.jpg" alt="DPIIT Startup India" loading="lazy" width="77" height="54"><span>${T[lang].trust}</span></div>`;
const stepsBlock = (lang) => `<section><h2>${T[lang].how}</h2><ol class="steps">${T[lang].steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol><div style="margin-top:20px">${trustBlock(lang)}</div></section>`;

const cityLinks = (lang, except) => `<div class="links">${CITIES.filter((c) => c.slug !== except).map((c) => `<a href="${pathFor(lang, `${HUB}${c.slug}/`)}">${esc(lang === 'en' ? `${c.country === 'BD' ? 'AI course in' : 'Data analyst course in'} ${c.name.en}` : `${locBn(c)} ${c.country === 'BD' ? 'এআই কোর্স' : 'ডাটা অ্যানালিস্ট কোর্স'}`)}</a>`).join('')}</div>`;
const topicLinks = (lang) => `<div class="links">${TOPICS.map((t) => `<a href="${pathFor(lang, `/${t.slug}/`)}">${esc(t.h1[lang])}</a>`).join('')}</div>`;

const files = [];
const emit = (path, html) => {
    const out = join(PUBLIC, ...path.split('/').filter(Boolean), 'index.html');
    mkdirSync(dirname(out), { recursive: true });
    writeFileSync(out, html);
    files.push(path);
};

for (const lang of ['en', 'bn']) {
    const t = T[lang];
    const hubPath = pathFor(lang, HUB);
    const hubName = lang === 'en' ? 'AI & Excel courses' : 'AI ও Excel কোর্স';

    // ---- City pages ----
    for (const city of CITIES) {
        const name = city.name[lang];
        const path = pathFor(lang, `${HUB}${city.slug}/`);
        const altPath = pathFor(lang === 'en' ? 'bn' : 'en', `${HUB}${city.slug}/`);
        const faqs = [...city.faqs[lang], ...COMMON_FAQS[lang]];
        const bd = city.country === 'BD';
        const where = bd && !city.isCountry ? `${name}, Bangladesh` : name;
        const title = lang === 'en'
            ? (bd ? `AI Course in ${where}: Power BI & Advanced Excel | UPSKALE` : `Data Analyst & AI Course in ${name}: Advanced Excel, Power BI | UPSKALE`)
            : (bd ? `${locBn(city)} এআই কোর্স: Power BI ও এক্সেল, বাংলায় | UPSKALE` : `${locBn(city)} ডাটা অ্যানালিস্ট ও এআই কোর্স: এক্সেল, Power BI | UPSKALE`);
        const description = lang === 'en'
            ? (bd
                ? `Online AI course in ${where}: generative AI tools and ChatGPT, plus Power BI and advanced Excel for data analytics. Taught in Bengali + English, with a certificate. From ₹199.`
                : `Online data analyst course in ${name}: advanced Excel, Power BI and AI tools like ChatGPT, taught in Bengali + English. Beginner-friendly, with a certificate. Fees from ₹199.`)
            : (bd
                ? `${name} থেকে অনলাইন এআই কোর্স: জেনারেটিভ এআই টুল ও চ্যাটজিপিটি, সাথে ডাটা অ্যানালিটিক্সের জন্য Power BI আর অ্যাডভান্সড এক্সেল। বাংলায়, সার্টিফিকেট সহ। ₹199 থেকে।`
                : `${locBn(city)} অনলাইন ডাটা অ্যানালিস্ট কোর্স: অ্যাডভান্সড এক্সেল, Power BI আর চ্যাটজিপিটির মতো এআই টুল, বাংলা + ইংরেজিতে। সার্টিফিকেট সহ। ফি ₹199 থেকে।`);
        emit(path, page({
            lang, path, altPath, title, description,
            h1: lang === 'en'
                ? (bd ? `AI course, Power BI and advanced Excel in ${where}` : `Data analyst and AI course in ${name}: advanced Excel, Power BI`)
                : (bd ? `${locBn(city)} এআই কোর্স, Power BI আর অ্যাডভান্সড এক্সেল` : `${locBn(city)} ডাটা অ্যানালিস্ট ও এআই কোর্স: অ্যাডভান্সড এক্সেল, Power BI`),
            tag: lang === 'en' ? `Online · Bengali + English · ${city.country === 'BD' ? 'Bangladesh' : 'West Bengal'}` : `অনলাইন · বাংলা + ইংরেজি · ${city.country === 'BD' ? 'বাংলাদেশ' : 'পশ্চিমবঙ্গ'}`,
            crumbs: [[t.home, '/'], [hubName, hubPath], [name, path]],
            body: {
                hero: `<p class="lead">${esc(city.intro[lang])}</p><a class="cta" href="#courses">${t.start} →</a>`,
                rest: `<section><h2>${esc(t.why(lang === 'en' ? name : locBn(city)))}</h2><p>${esc(city.local[lang])}</p>${city.note ? `<p class="note">${esc(city.note[lang])}</p>` : ''}</section>
<section id="courses"><h2>${t.courses}</h2>${courseCards(lang)}</section>
<section><h2>${t.who}</h2><ul class="list">${city.forWho[lang].map((w) => `<li>${esc(w)}</li>`).join('')}</ul></section>
${stepsBlock(lang)}
${faqBlock(lang, faqs)}
<section><h2>${t.other}</h2>${cityLinks(lang, city.slug)}<h2 style="margin-top:26px">${t.topics}</h2>${topicLinks(lang)}</section>`
            },
            ld: [faqLd(faqs), { '@type': 'ItemList', itemListElement: COURSE_ORDER.map((k, i) => ({ '@type': 'ListItem', position: i + 1, item: courseLd(k, lang) })) }]
        }));
    }

    // ---- Subject pages ----
    for (const topic of TOPICS) {
        if (topic.bundle) { emitBundle(lang, topic, hubName, hubPath); continue; }
        const c = COURSES[topic.course];
        const path = pathFor(lang, `/${topic.slug}/`);
        const altPath = pathFor(lang === 'en' ? 'bn' : 'en', `/${topic.slug}/`);
        const faqs = [...topic.faqs[lang], ...COMMON_FAQS[lang]];
        const others = COURSE_ORDER.filter((k) => k !== topic.course);
        emit(path, page({
            lang, path, altPath, image: c.image,
            title: `${topic.title[lang]} | UPSKALE`,
            description: `${topic.intro[lang]} ${lang === 'en' ? `Recorded course ${inr(c.recorded)}.` : `রেকর্ড করা কোর্স ${inr(c.recorded)}।`}`,
            h1: topic.h1[lang],
            tag: lang === 'en' ? 'Online · Bengali + English · Certificate' : 'অনলাইন · বাংলা + ইংরেজি · সার্টিফিকেট',
            crumbs: [[t.home, '/'], [hubName, hubPath], [topic.h1[lang], path]],
            body: {
                hero: `<p class="lead">${esc(topic.intro[lang])}</p><p class="price" style="margin-top:14px">${t.recorded}: <b>${inr(c.recorded)}</b> · ${t.live}: <b>${inr(c.live)}</b></p><a class="cta" href="${c.href}">${t.view} →</a>`,
                rest: `<section><h2>${t.modules}</h2><ul class="list">${c.modules[lang].map((m) => `<li>${esc(m)}</li>`).join('')}</ul></section>
${stepsBlock(lang)}
${faqBlock(lang, faqs)}
<section id="courses"><h2>${lang === 'en' ? 'Also learn' : 'আরও শিখুন'}</h2>${courseCards(lang, others)}</section>
<section><h2>${lang === 'en' ? 'Learn online from your city' : 'আপনার শহর থেকে অনলাইনে শিখুন'}</h2>${cityLinks(lang)}</section>`
            },
            ld: [faqLd(faqs), courseLd(topic.course, lang)]
        }));
    }

    // ---- Hub ----
    const altHub = pathFor(lang === 'en' ? 'bn' : 'en', HUB);
    emit(hubPath, page({
        lang, path: hubPath, altPath: altHub, image: BUNDLE_IMAGE,
        title: lang === 'en' ? 'Data Analyst, AI, Advanced Excel & Power BI Courses Online | UPSKALE' : 'ডাটা অ্যানালিস্ট, এআই, এক্সেল ও Power BI কোর্স, বাংলায় | UPSKALE',
        description: lang === 'en'
            ? 'Online data analyst, AI, advanced Excel and Power BI courses in Bengali + English for students in Kolkata, West Bengal and Bangladesh. Certificate included. From ₹199.'
            : 'পশ্চিমবঙ্গ আর বাংলাদেশের শিক্ষার্থীদের জন্য বাংলা + ইংরেজিতে অনলাইন AI টুল, MS Excel আর Power BI কোর্স। সার্টিফিকেট সহ। ₹199 থেকে শুরু।',
        h1: lang === 'en' ? 'Data analyst, AI, advanced Excel and Power BI courses online' : 'বাংলায় অনলাইন ডাটা অ্যানালিস্ট, এআই, এক্সেল আর Power BI কোর্স',
        tag: lang === 'en' ? 'West Bengal · Bangladesh · Online' : 'পশ্চিমবঙ্গ · বাংলাদেশ · অনলাইন',
        crumbs: [[t.home, '/'], [hubName, hubPath]],
        body: {
            hero: `<p class="lead">${lang === 'en'
                ? 'Job-ready skills for students and working people, explained in Bengali + English. Learn on your phone, practise with real files and earn a certificate.'
                : 'ছাত্রছাত্রী আর কর্মজীবীদের জন্য চাকরির উপযোগী দক্ষতা, বাংলা + ইংরেজিতে বোঝানো। মোবাইলে শিখুন, আসল ফাইলে প্র্যাকটিস করুন, সার্টিফিকেট পান।'}</p><a class="cta" href="#courses">${t.start} →</a>`,
            rest: `<section id="courses"><h2>${t.courses}</h2>${courseCards(lang)}</section>
<section><h2>${lang === 'en' ? 'Find your city' : 'আপনার শহর'}</h2>${cityLinks(lang)}<h2 style="margin-top:26px">${t.topics}</h2>${topicLinks(lang)}</section>
${stepsBlock(lang)}
${faqBlock(lang, COMMON_FAQS[lang])}`
        },
        ld: [faqLd(COMMON_FAQS[lang]), { '@type': 'ItemList', itemListElement: COURSE_ORDER.map((k, i) => ({ '@type': 'ListItem', position: i + 1, item: courseLd(k, lang) })) }]
    }));
}

function emitBundle(lang, topic, hubName, hubPath) {
    const t = T[lang];
    const path = pathFor(lang, `/${topic.slug}/`);
    const altPath = pathFor(lang === 'en' ? 'bn' : 'en', `/${topic.slug}/`);
    const faqs = [...topic.faqs[lang], ...COMMON_FAQS[lang]];
    emit(path, page({
        lang, path, altPath, image: BUNDLE_IMAGE,
        title: `${topic.title[lang]} | UPSKALE`,
        description: `${topic.intro[lang]}`.slice(0, 300),
        h1: topic.h1[lang],
        tag: lang === 'en' ? 'Online · Bengali + English · Certificate' : 'অনলাইন · বাংলা + ইংরেজি · সার্টিফিকেট',
        crumbs: [[t.home, '/'], [hubName, hubPath], [topic.h1[lang], path]],
        body: {
            hero: `<p class="lead">${esc(topic.intro[lang])}</p><p class="price" style="margin-top:14px">${lang === 'en' ? 'Each recorded course' : 'প্রতিটি রেকর্ড করা কোর্স'}: <b>₹199</b></p><a class="cta" href="#courses">${t.start} →</a><img src="${BUNDLE_IMAGE}" alt="${lang === 'en' ? 'UPSKALE mentors for Excel, Power BI and AI' : 'এক্সেল, Power BI আর এআই-এর UPSKALE মেন্টর'}" width="1536" height="1024" style="display:block;width:100%;height:auto;border-radius:18px;margin-top:24px;border:1px solid var(--line)">`,
            rest: `<section><h2>${lang === 'en' ? 'Your data analyst path' : 'আপনার ডাটা অ্যানালিস্ট পথ'}</h2><ul class="list">${topic.steps[lang].map((x) => `<li>${esc(x)}</li>`).join('')}</ul></section>
<section id="courses"><h2>${t.courses}</h2>${courseCards(lang, topic.bundle)}</section>
${stepsBlock(lang)}
${faqBlock(lang, faqs)}
<section><h2>${lang === 'en' ? 'Learn online from your city' : 'আপনার শহর থেকে অনলাইনে শিখুন'}</h2>${cityLinks(lang)}</section>`
        },
        ld: [faqLd(faqs), { '@type': 'ItemList', itemListElement: topic.bundle.map((k, i) => ({ '@type': 'ListItem', position: i + 1, item: courseLd(k, lang) })) }]
    }));
}

// ---- sitemap.xml and robots.txt ----
// App pages worth indexing, besides the static pages above.
const APP_PAGES = ['/', '/winter-arc', '/pro', '/premium', ...COURSE_ORDER.map((k) => COURSES[k].href)];
const today = new Date().toISOString().slice(0, 10);
const altOf = (p) => (p.startsWith('/bn/') ? p.slice(3) : `/bn${p}`);
const urls = [
    ...APP_PAGES.map((p) => `<url><loc>${SITE}${p}</loc><lastmod>${today}</lastmod></url>`),
    ...files.map((p) => {
        const en = p.startsWith('/bn/') ? altOf(p) : p;
        const bn = p.startsWith('/bn/') ? p : altOf(p);
        return `<url><loc>${SITE}${p}</loc><lastmod>${today}</lastmod>`
            + `<xhtml:link rel="alternate" hreflang="en" href="${SITE}${en}"/>`
            + `<xhtml:link rel="alternate" hreflang="bn" href="${SITE}${bn}"/>`
            + `<xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${en}"/></url>`;
    })
];
writeFileSync(join(PUBLIC, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`);

writeFileSync(join(PUBLIC, 'robots.txt'), `User-agent: *
Allow: /
Disallow: /dashboard
Disallow: /god
Disallow: /admin/
Disallow: /profile
Disallow: /cart
Disallow: /recart
Disallow: /masterclasscart
Disallow: /login

Sitemap: ${SITE}/sitemap.xml
`);

console.log(`Wrote ${files.length} pages, sitemap.xml (${urls.length} URLs) and robots.txt`);
