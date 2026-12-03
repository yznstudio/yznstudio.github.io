// Anonymous, cookie-free statistics sent to Umami Cloud. Talks to its public endpoint directly,
// so no third-party script runs on the site. Does nothing until UMAMI_ID is filled in.
import { UMAMI_ID, SITE_HOST } from '../data/analytics';

const ENDPOINT = 'https://gateway.umami.is/api/send';
const OFF_KEY = 'yzn-no-stats';

// The owner opens ?nostats once on each device so their own visits are not counted (?stats undoes it)
const params = new URLSearchParams(location.search);
let off = false;
try {
  if (params.has('nostats')) localStorage.setItem(OFF_KEY, '1');
  if (params.has('stats')) localStorage.removeItem(OFF_KEY);
  off = localStorage.getItem(OFF_KEY) === '1';
} catch {
  /* storage unavailable */
}

const enabled = Boolean(UMAMI_ID) && location.hostname === SITE_HOST && !off;
let cache: string | undefined;

function send(name?: string, data?: Record<string, string | number>) {
  if (!enabled) return;
  const payload = {
    website: UMAMI_ID,
    hostname: location.hostname,
    language: navigator.language,
    screen: `${screen.width}x${screen.height}`,
    title: document.title,
    referrer: document.referrer.startsWith(location.origin) ? '' : document.referrer,
    url: location.pathname + location.search,
    ...(name ? { name, data: { lang: document.documentElement.lang, ...data } } : {}),
  };
  void fetch(ENDPOINT, {
    method: 'POST',
    keepalive: true, // survives the page being left, e.g. when a download or WhatsApp opens
    credentials: 'omit',
    headers: { 'Content-Type': 'application/json', ...(cache ? { 'x-umami-cache': cache } : {}) },
    body: JSON.stringify({ type: 'event', payload }),
  })
    .then((r) => r.json())
    .then((r: { cache?: string }) => {
      cache = r?.cache ?? cache;
    })
    .catch(() => {
      /* statistics must never get in the visitor's way */
    });
}

export const track = (name: string, data?: Record<string, string | number>) => send(name, data);

/* ---------- Page view ---------- */
send();

/* ---------- Clicks ---------- */
const place = (el: Element) => {
  if (el.closest('[data-book-popup]')) return 'popup';
  if (el.closest('[data-book-mini]')) return 'corner-card';
  if (el.closest('[data-reader]')) return 'reader';
  if (el.closest('dialog')) return 'gallery';
  if (el.closest('header')) return 'header';
  if (el.closest('footer')) return 'footer';
  if (el.closest('#book')) return 'home-section';
  if (el.closest('#top')) return 'hero';
  if (el.closest('[data-fab]')) return 'floating-button';
  return location.pathname.includes('/book') ? 'book-page' : 'page';
};

document.addEventListener(
  'click',
  (e) => {
    const el = e.target as Element;
    const link = el.closest<HTMLAnchorElement>('a[href]');
    if (link) {
      const url = new URL(link.href, location.href);
      if (url.pathname.endsWith('.pdf')) track('book-download', { from: place(link) });
      else if (url.origin === location.origin && /\/book\/$/.test(url.pathname) && !/\/book\/$/.test(location.pathname))
        track('book-open', { from: place(link) });
      else if (url.hostname === 'wa.me') track('whatsapp', { from: place(link) });
      else if (url.hostname.endsWith('instagram.com')) track('instagram', { from: place(link) });
      else if (url.protocol === 'mailto:') track('email', { from: place(link) });
    }
    if (el.closest('[data-reel-open]')) track('showreel', { from: place(el) });
    const tab = el.closest<HTMLElement>('[data-model-tab]');
    if (tab) track('model-view', { model: tab.dataset.src!.split('/').pop()!.replace('.glb', '') });
    const mode = el.closest<HTMLElement>('[data-model-mode="xray"]');
    if (mode) track('model-xray');
  },
  { capture: true },
);

// Only that the form was used: never what was written in it
document.addEventListener('submit', (e) => {
  if ((e.target as Element).matches('[data-brief]')) track('brief-sent');
});

/* ---------- Which sections people actually reach ---------- */
const sections = document.querySelectorAll<HTMLElement>('main section[id]');
if (sections.length) {
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        io.unobserve(en.target);
        const id = (en.target as HTMLElement).id;
        // Stayed on it for a moment, not just scrolled past
        setTimeout(() => {
          const r = en.target.getBoundingClientRect();
          if (r.top < innerHeight && r.bottom > 0) track('section-view', { section: id });
          else io.observe(en.target);
        }, 1200);
      }),
    { threshold: 0, rootMargin: '-35% 0px -35% 0px' },
  );
  sections.forEach((s) => io.observe(s));
}
