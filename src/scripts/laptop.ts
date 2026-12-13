// Laptop finder: moves between the two questions and draws the answer.
import { brandOf, brands, budgets, choose, compare, fitOf, proscons, uses, type Laptop, type Pick, type UseId } from '../data/laptops';
import { details } from '../data/laptop-details';
import { track } from './analytics';
import type { Lang } from '../i18n/ui';

const root = document.querySelector<HTMLElement>('[data-laptop]');

if (root) {
  const lang = root.dataset.lang as Lang;
  const s: Record<string, string> = JSON.parse(root.dataset.strings!);
  const out = root.querySelector<HTMLElement>('[data-out]')!;
  const share = root.querySelector<HTMLAnchorElement>('[data-share]')!;
  const state: { use?: UseId; budget?: string; brand: string } = { brand: '' };
  const fill = (text: string, values: Record<string, string>) => text.replace(/\{(\w+)\}/g, (_, k) => values[k] ?? '');

  const el = (tag: string, cls = '', text = '') => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    // Keeps the $ before the number inside Arabic sentences
    if (text) n.textContent = text.replace(/\$\d+/g, '\u2066$&\u2069');
    return n;
  };
  const ltr = <T extends HTMLElement>(n: T) => {
    n.dir = 'ltr';
    return n;
  };

  const money = (l: Laptop) => (l.price[0] === l.price[1] ? `$${l.price[0]}` : `$${l.price[0]} – $${l.price[1]}`);

  const price = (l: Laptop) => {
    const p = el('p', 'price');
    p.append(ltr(el('b', '', money(l))), el('small', '', s.approx));
    return p;
  };
  const tags = (p: Pick) => {
    const box = el('div', 'tags');
    box.append(el('span', `tag tag--${p.fit}`, s[p.fit]));
    return box;
  };
  const photo = (l: Laptop) => {
    const img = el('img') as HTMLImageElement;
    img.src = `${root.dataset.photos}${l.id}.webp`;
    img.alt = l.name;
    img.decoding = 'async';
    return img;
  };
  const official = (l: Laptop) => {
    const a = el('a', 'official', fill(s.official, { brand: brandOf(l) })) as HTMLAnchorElement;
    a.href = details[l.id].url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.append(el('span', '', ' ↗'));
    return a;
  };
  const table = (rows: [string, string][], plain = false) => {
    const dl = el('dl', 'specs');
    rows.forEach(([k, v]) => {
      const dd = el('dd');
      const b = document.createElement('bdi');
      if (!plain) b.dir = 'ltr';
      b.textContent = v;
      dd.append(b);
      dl.append(el('dt', '', k), dd);
    });
    return dl;
  };
  // Body, cooling, weight, battery and upgrades, as the maker states them
  const build = (l: Laptop) => {
    const d = details[l.id];
    const up = d.upgrade && { yes: s.upYes, part: s.upPart, no: s.upNo }[d.upgrade];
    return table(
      [
        [s.body, d.body?.[lang] ?? s.unknown],
        [s.cooling, d.cooling?.[lang] ?? s.unknown],
        [s.weight, d.kg ? fill(s.kg, { kg: String(d.kg) }) : s.unknown],
        [s.battery, d.battery ?? s.unknown],
        [s.upgrade, up ? up + (d.max ? ` (${fill(s.upMax, { max: String(d.max) })})` : '') : s.unknown],
      ],
      true,
    );
  };
  const abilities = (l: Laptop) => {
    const box = el('div', 'can');
    const ul = el('ul');
    uses.forEach((u) => {
      const fit = fitOf(l, u.id);
      const li = el('li', `can--${fit}`);
      li.append(el('span', '', u.name[lang]), el('b', '', fit === 'no' ? s.no : s[`${fit}Short`]));
      ul.append(li);
    });
    box.append(el('h4', '', s.also), ul);
    return box;
  };
  const specs = (l: Laptop) =>
    table([
      [s.cpu, l.cpuName],
      [s.gpu, l.gpuName],
      [s.ram, `${l.ram} GB`],
      [s.ssd, l.ssd >= 1000 ? `${l.ssd / 1000} TB SSD` : `${l.ssd} GB SSD`],
      [s.screen, l.screen],
    ]);
  const lists = (l: Laptop, max: number) => {
    const { pros, cons } = proscons(l, state.use!);
    const box = el('div', 'pc');
    ([
      [s.pros, pros, 'plus'],
      [s.cons, cons, 'minus'],
    ] as const).forEach(([title, items, cls]) => {
      if (!items.length) return;
      const part = el('div', cls);
      const ul = el('ul');
      items.slice(0, max).forEach((i) => ul.append(el('li', '', i[lang])));
      part.append(el('h4', '', title), ul);
      box.append(part);
    });
    return box;
  };

  const render = () => {
    const use = uses.find((u) => u.id === state.use)!;
    const budget = budgets.find((b) => b.id === state.budget)!;
    const { picks, enoughFrom, brandWeak, cheaper, none, nearest } = choose(use.id, budget.id, state.brand);
    out.textContent = '';

    const [first, ...rest] = picks;
    if (!first) return;
    if (none) {
      const gone = el('div', 'msg msg--warn');
      const text = fill(none === 'use' ? s.noneUse : s.noneBudget, {
        brand: state.brand,
        work: use.name[lang],
        budget: `\u2066${budget.label}\u2069`,
        name: `\u2066${nearest?.name}\u2069`,
        price: nearest ? `$${nearest.price[0]}` : '',
      });
      gone.append(el('strong', '', fill(s.noneTitle, { brand: state.brand })), el('p', '', text), el('p', '', s.noneThen));
      out.append(gone);
    }
    if (brandWeak) out.append(el('p', 'msg msg--warn', fill(s.brandWeak, { brand: state.brand, work: use.name[lang] })));
    else if (cheaper) {
      const c = cheaper.pick.laptop;
      const values = {
        name: `\u2066${first.laptop.name}\u2069`,
        cheap: `\u2066${c.name}\u2069`,
        price: `$${c.price[0]}`,
        save: `$${first.laptop.price[0] - c.price[0]}`,
        work: use.name[lang],
      };
      const box = el('div', 'msg msg--warn');
      box.append(el('strong', '', s[`${cheaper.kind}Title`]), el('p', '', fill(s[cheaper.kind], values)));
      const play = fitOf(first.laptop, 'gaming');
      if (cheaper.kind !== 'same' && use.id !== 'gaming' && (play === 'great' || play === 'good')) box.append(el('p', '', s.overPlay));
      box.append(el('p', 'msg__tip', fill(s.overTip, values)));
      out.append(box);
    } else if (first.fit === 'weak') {
      const warn = el('div', 'msg msg--warn');
      warn.append(el('strong', '', s.lowTitle), el('p', '', s.low.replace('{work}', use.name[lang])));
      if (enoughFrom) warn.append(el('p', '', s.lowFrom.replace('{price}', `$${enoughFrom}`)));
      out.append(warn);
    }

    const l = first.laptop;
    const best = el('article', 'best');
    const shot = el('div', 'shot');
    root.querySelector('[data-q3]')!.textContent = cheaper || first.fit === 'weak' ? s.q3weak : s.q3;
    const frame = el('div', 'shot__frame');
    frame.append(el('span', 'shot__tag', cheaper ? s.bestOver : first.fit === 'weak' ? s.bestWeak : s.best), photo(l));
    shot.append(frame, official(l), el('small', 'shot__note', s.photo));
    const info = el('div');
    info.append(ltr(el('h3', 'best__name', l.name)), price(l), tags(first), specs(l));
    // One table, so the columns line up
    info.querySelector('.specs')!.append(...build(l).children);
    best.append(shot, info);
    out.append(best, lists(l, 4), abilities(l));

    const advice = el('p', 'advice');
    advice.append(el('strong', '', `${s.advice} `), use.advice[lang]);
    out.append(advice);

    if (rest.length) {
      out.append(el('h3', 'alts-title', s.alt));
      const alts = el('div', 'alts');
      rest.forEach((p) => {
        const card = el('article', 'alt');
        const name = el('h4', 'alt__name');
        const b = document.createElement('bdi');
        b.dir = 'ltr';
        b.textContent = p.laptop.name;
        name.append(b);
        const advised = p === cheaper?.pick;
        const { why, when } = advised ? { why: [], when: undefined } : compare(p.laptop, l, use.id, state.brand);
        if (advised) card.classList.add('alt--tip');
        const no = el('div', 'why');
        const ul = el('ul');
        why.forEach((w) => ul.append(el('li', '', w[lang])));
        if (advised) no.append(el('h5', '', s.tip), el('p', '', fill(s.tipWhy, { save: `$${l.price[0] - p.laptop.price[0]}` })));
        else no.append(el('h5', '', s.why), ul);
        const pic = el('div', 'alt__photo');
        const img = photo(p.laptop);
        img.loading = 'lazy';
        pic.append(img);
        const more = el('details', 'more');
        more.append(el('summary', '', s.more), build(p.laptop));
        card.append(pic, name, price(p.laptop), tags(p), no, specs(p.laptop), more, official(p.laptop));
        if (when) {
          const yes = el('p', 'when');
          yes.append(el('strong', '', `${s.when} `), when[lang]);
          card.append(yes);
        }
        alts.append(card);
      });
      out.append(alts);
    }

    const link = `${location.origin}${location.pathname}?for=${use.id}&budget=${budget.id}${state.brand ? `&brand=${state.brand}` : ''}`;
    share.href = `https://wa.me/?text=${encodeURIComponent(
      s.shareText.replace('{work}', use.name[lang]).replace('{name}', l.name).replace('{price}', money(l)) + `\n${link}`,
    )}`;
  };

  const go = (step: 1 | 2 | 3, focus = true) => {
    root.querySelectorAll<HTMLElement>('[data-step]').forEach((p) => (p.hidden = Number(p.dataset.step) !== step));
    root.querySelectorAll<HTMLElement>('[data-step-dot]').forEach((d) => d.classList.toggle('is-on', Number(d.dataset.stepDot) <= step));
    const use = uses.find((u) => u.id === state.use);
    root.querySelectorAll('[data-chosen-use]').forEach((n) => (n.textContent = use?.name[lang] ?? ''));
    root.querySelector('[data-chosen-budget]')!.textContent = budgets.find((b) => b.id === state.budget)?.label ?? '';
    root.querySelectorAll<HTMLElement>('[data-brand]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.brand === state.brand)));
    if (step === 3) render();

    const q = new URLSearchParams(location.search);
    q.delete('for');
    q.delete('budget');
    q.delete('brand');
    if (step > 1 && state.use) q.set('for', state.use);
    if (step > 2 && state.budget) q.set('budget', state.budget);
    if (step > 1 && state.brand) q.set('brand', state.brand);
    const search = q.toString();
    history.replaceState(null, '', location.pathname + (search ? `?${search}` : ''));

    if (focus) {
      root.querySelector<HTMLElement>(`[data-step="${step}"] .panel__q`)?.focus({ preventScroll: true });
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const y = root.getBoundingClientRect().top + scrollY - 84;
      scrollTo({ top: y, behavior: reduced ? 'auto' : 'smooth' });
    }
  };

  const answered = () => track('laptop-result', { use: state.use!, budget: state.budget!, brand: state.brand || 'any' });

  root.addEventListener('click', (e) => {
    const t = e.target as Element;
    const use = t.closest<HTMLElement>('[data-use]');
    const budget = t.closest<HTMLElement>('[data-budget]');
    const back = t.closest<HTMLElement>('[data-back]');
    const brand = t.closest<HTMLElement>('[data-brand]');
    if (use) {
      state.use = use.dataset.use as UseId;
      // Changing the job after seeing a result keeps the budget
      if (state.budget) {
        go(3);
        answered();
      } else go(2);
    } else if (budget) {
      state.budget = budget.dataset.budget;
      go(3);
      answered();
    } else if (brand) {
      state.brand = brand.dataset.brand!;
      const done = !!brand.closest('[data-step="3"]');
      go(done ? 3 : 2, false);
      if (done) answered();
    } else if (back) {
      if (back.matches('.pill')) {
        state.budget = undefined;
        state.brand = '';
      }
      go(Number(back.dataset.back) as 1 | 2);
    }
  });

  // Links can arrive with answers already in them
  const q = new URLSearchParams(location.search);
  if (uses.some((u) => u.id === q.get('for'))) {
    state.use = q.get('for') as UseId;
    if (brands.includes(q.get('brand') ?? '')) state.brand = q.get('brand')!;
    if (budgets.some((b) => b.id === q.get('budget'))) state.budget = q.get('budget')!;
    go(state.budget ? 3 : 2, false);
  }
}
