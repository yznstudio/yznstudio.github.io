// Page-flip reader for the book page. Pages are loaded just ahead of the reader.
import { PageFlip } from '../vendor/page-flip.js';
import '../vendor/page-flip.css';
import { track } from './analytics';

const root = document.querySelector<HTMLElement>('[data-reader]');
const el = root?.querySelector<HTMLElement>('[data-flip]');

if (root && el) {
  const leaves = Array.from(el.querySelectorAll<HTMLElement>('.leaf'));
  const total = Number(root.dataset.total);
  const count = root.querySelector<HTMLElement>('[data-book-count]')!;
  const progress = root.querySelector<HTMLElement>('[data-book-progress]')!;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Load a page's image (and the ones around it) only when it is about to be seen
  const load = (i: number) => {
    for (let k = i - 3; k <= i + 4; k++) {
      const img = leaves[k]?.querySelector<HTMLImageElement>('img[data-src]');
      if (!img) continue;
      img.srcset = img.dataset.srcset!;
      img.src = img.dataset.src!;
      img.removeAttribute('data-src');
    }
  };

  const last = leaves.length - 1;
  load(last);

  const flip = new PageFlip(el, {
    width: 550,
    height: 778,
    size: 'stretch',
    minWidth: 240,
    maxWidth: 1000,
    minHeight: 340,
    maxHeight: 1414,
    showCover: true,
    usePortrait: true,
    maxShadowOpacity: 0.45,
    flippingTime: reduced ? 250 : 800,
    mobileScrollSupport: true,
    startPage: last, // the front cover sits at the end of the reversed list
  });
  flip.loadFromHTML(leaves);

  // How far people read: each milestone is reported once
  const milestones = [2, 10, 29, 58, 87, 113];
  const report = (page: number) => {
    while (milestones.length && page >= milestones[0]) track('book-read', { page: milestones.shift()! });
  };

  // Reading page numbers of what is on screen
  const update = () => {
    const i = flip.getCurrentPageIndex();
    load(i);
    const seen = [i, flip.getOrientation() === 'landscape' ? i + 1 : i]
      .map((k) => Number(leaves[k]?.dataset.n))
      .filter((n) => n > 0);
    const first = seen.length ? Math.min(...seen) : total;
    const lastSeen = seen.length ? Math.max(...seen) : total;
    count.textContent = first === lastSeen ? `${first} / ${total}` : `${first}–${lastSeen} / ${total}`;
    report(lastSeen);
    progress.style.transform = `scaleX(${lastSeen / total})`;
  };
  flip.on('flip', update);
  flip.on('changeOrientation', update);
  flip.on('init', update);
  update();

  // An Arabic book moves forward to the left: "next" turns towards the start of the list
  const next = () => flip.flipPrev();
  const prev = () => flip.flipNext();
  root.querySelector('[data-book-next]')?.addEventListener('click', next);
  root.querySelector('[data-book-prev]')?.addEventListener('click', prev);
  document.addEventListener('keydown', (e) => {
    if ((e.target as Element).closest('input, textarea')) return;
    const r = root.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    if (e.key === 'ArrowLeft') next();
    if (e.key === 'ArrowRight') prev();
  });

  const stage = root.querySelector<HTMLElement>('[data-stage]')!;
  root.querySelector('[data-book-full]')?.addEventListener('click', () => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void stage.requestFullscreen?.();
  });
  document.addEventListener('fullscreenchange', () => requestAnimationFrame(() => flip.update()));

  const share = root.querySelector<HTMLButtonElement>('[data-book-share]');
  share?.addEventListener('click', async () => {
    const url = location.href.split('#')[0];
    try {
      if (navigator.share) {
        await navigator.share({ title: document.title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      share.title = share.dataset.copied!;
      share.classList.add('is-done');
    } catch {
      /* cancelled or not allowed */
    }
  });
}
