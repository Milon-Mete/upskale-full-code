import { useEffect } from 'react';

// Per-page title, description and canonical link for the React app.
// The defaults live in index.html; static SEO pages (seo/) set their own.
const SITE = 'https://upskale.co';
const DEFAULT_TITLE = 'UPSKALE: Data Analyst, AI, Advanced Excel & Power BI Courses Online';
const DEFAULT_DESCRIPTION = 'Online data analyst, AI, advanced Excel and Power BI courses in Bengali + English. Learn ChatGPT, Excel and dashboards with certificates. For Kolkata, West Bengal and Bangladesh. From ₹199.';

const setMeta = (selector, attr, key, value) => {
    let el = document.head.querySelector(selector);
    if (!el) {
        el = document.createElement(selector.startsWith('link') ? 'link' : 'meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
    }
    el.setAttribute(selector.startsWith('link') ? 'href' : 'content', value);
};

export const useSeo = ({ title, description, path } = {}) => {
    useEffect(() => {
        const fullTitle = title ? `${title} | UPSKALE` : DEFAULT_TITLE;
        const desc = (description || DEFAULT_DESCRIPTION).replace(/\s+/g, ' ').trim().slice(0, 160);
        const url = SITE + (path ?? window.location.pathname);
        document.title = fullTitle;
        setMeta('meta[name="description"]', 'name', 'description', desc);
        setMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle);
        setMeta('meta[property="og:description"]', 'property', 'og:description', desc);
        setMeta('meta[property="og:url"]', 'property', 'og:url', url);
        setMeta('link[rel="canonical"]', 'rel', 'canonical', url);
    }, [title, description, path]);
};
