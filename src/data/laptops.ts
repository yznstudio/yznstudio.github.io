import type { Lang } from '../i18n/ui';
import { details } from './laptop-details';

type Bi = Record<Lang, string>;

/*
 * LAPTOP FINDER DATA
 * Prices are US dollars seen on the Syrian market. After a price check, change `price`
 * (lowest, highest) and then UPDATED below. Remove a laptop when it is no longer sold.
 * New laptops only: a used one seen today may not be found tomorrow.
 *
 * cpu / gpu   relative speed (a plain office chip is about 40, a desktop-class one 100)
 * color       screen quality for colour work, 0-10
 * carry       how easy it is to carry every day, 0-10 (weight and battery together)
 */
export const UPDATED = '2026-12-13';

export type UseId = 'office' | 'code' | 'design' | 'arch' | 'video' | 'gaming' | 'mobile';

export type Flag =
  | 'mac'
  | 'arm'
  | 'oled'
  | 'touch'
  | 'flip'
  | 'srgb'
  | 'dull'
  | 'lowpower'
  | 'soldered'
  | 'big'
  | 'heavy'
  | 'light'
  | 'basic'
  | 'noigpu'
  | 'sharp'
  | 'fast';

export interface Laptop {
  id: string;
  name: string;
  price: [number, number];
  cpuName: string;
  gpuName: string;
  ram: number;
  ssd: number;
  screen: string;
  cpu: number;
  gpu: number;
  vram: number;
  color: number;
  carry: number;
  flags: Flag[];
}

const L = (
  id: string,
  name: string,
  price: [number, number],
  cpuName: string,
  gpuName: string,
  [ram, ssd]: [number, number],
  screen: string,
  [cpu, gpu, vram, color, carry]: [number, number, number, number, number],
  flags: Flag[] = [],
): Laptop => ({ id, name, price, cpuName, gpuName, ram, ssd, screen, cpu, gpu, vram, color, carry, flags });

export const laptops: Laptop[] = [
  // Up to about $550
  L('slim3n100', 'Lenovo IdeaPad Slim 3 14IAN8', [315, 315], 'Intel N100', 'Intel UHD', [4, 128], '14"', [12, 2, 0, 3, 8], ['basic', 'soldered']),
  L('hp14n150', 'HP 14-ep2011wm', [320, 320], 'Intel N150', 'Intel UHD', [4, 128], '14" FHD', [13, 2, 0, 4, 8], ['basic']),
  L('viv15n150', 'ASUS Vivobook 15 L504T', [330, 330], 'Intel N150', 'Intel UHD', [4, 128], '15.6" FHD', [13, 2, 0, 4, 6], ['basic']),
  L('ip3n305', 'Lenovo IdeaPad 3 15IAN8', [400, 400], 'Core i3-N305', 'Intel UHD', [8, 128], '15.6" FHD', [24, 3, 0, 4, 6], ['soldered']),
  L('slim3n355', 'Lenovo IdeaPad Slim 3 15ITN9', [420, 420], 'Core i3-N355', 'Intel UHD', [8, 128], '15.6" FHD', [25, 3, 0, 4, 6], ['soldered']),
  L('hp250c3', 'HP 250R G10', [465, 465], 'Core 3 100U', 'Intel UHD', [8, 256], '15.6" FHD', [35, 5, 0, 4, 6]),
  L('dellpro15', 'Dell Pro 15 Essential', [470, 470], 'Core 3 100U', 'Intel UHD', [8, 512], '15.6" FHD', [35, 5, 0, 4, 6]),
  L('expi3', 'ASUS ExpertBook B1', [480, 499], 'Core i3-1315U', 'Intel UHD', [8, 256], '15.6" FHD', [34, 5, 0, 4, 6]),
  L('go15r5', 'ASUS Vivobook Go 15', [510, 510], 'Ryzen 5 7520U', 'Radeon 610M', [8, 512], '15.6" FHD', [26, 4, 0, 4, 7], ['soldered']),
  L('hp250i3', 'HP 250R G9', [490, 490], 'Core i3-1315U', 'Intel UHD', [8, 512], '15.6" FHD', [34, 5, 0, 4, 6]),

  // $500 - 700
  L('hp15fd', 'HP 15-fd1052nx', [545, 565], 'Core 5 120U', 'Intel Graphics', [8, 512], '15.6" FHD', [42, 6, 0, 4, 6]),
  L('slim3h8', 'Lenovo IdeaPad Slim 3 15IRH8', [560, 560], 'Core i5-13420H', 'Intel UHD', [8, 512], '15.6" FHD', [50, 5, 0, 4, 6], ['soldered']),
  L('omni3', 'HP OmniBook 3 16 (Intel)', [600, 615], 'Core Ultra 5 225U', 'Intel Graphics', [8, 512], '16" FHD+', [50, 8, 0, 5, 6], ['touch', 'soldered']),
  L('vos3530', 'Dell Vostro 3530', [615, 635], 'Core i7-1355U', 'Intel Iris Xe', [8, 512], '15.6" FHD', [42, 6, 0, 4, 6]),
  L('viv15', 'ASUS Vivobook 15 X1504VA', [650, 680], 'Core 5 120U', 'Intel Graphics', [16, 512], '15.6" FHD', [42, 6, 0, 4, 6]),
  L('omni16x', 'HP OmniBook 3 16 (Snapdragon)', [685, 685], 'Snapdragon X', 'Adreno X1', [16, 512], '16" FHD+', [55, 8, 0, 5, 8], ['arm', 'soldered']),

  // $700 - 900
  L('gbook4', 'Samsung Galaxy Book 4', [735, 735], 'Core 7 150U', 'Intel Graphics', [16, 512], '15.6" FHD', [46, 6, 0, 5, 7], ['soldered']),
  L('slim3i7', 'Lenovo IdeaPad Slim 3 15IRH10', [720, 750], 'Core i7-13620H', 'Intel UHD', [16, 512], '15.3" FHD+', [62, 5, 0, 4, 6]),
  L('neo', 'MacBook Neo', [765, 765], 'Apple A18 Pro', 'Apple A18 Pro', [8, 256], '13" Retina', [45, 12, 0, 8, 10], ['mac', 'light', 'sharp', 'soldered']),
  L('vic3050', 'HP Victus 15-fa1093dx', [810, 810], 'Core i5-13420H', 'RTX 3050 6GB', [8, 512], '15.6" FHD 144Hz', [50, 34, 6, 4, 3], ['dull', 'heavy']),
  L('loq3050', 'Lenovo LOQ 15ARP9', [865, 890], 'Ryzen 5 7235HS', 'RTX 3050 6GB', [16, 512], '15.6" FHD 144Hz', [38, 34, 6, 7, 3], ['srgb', 'heavy', 'noigpu']),
  L('flip14', 'HP OmniBook X Flip 14', [875, 875], 'Core Ultra 5 226V', 'Intel Arc 130V', [16, 512], '14" FHD+', [52, 15, 0, 6, 10], ['touch', 'flip', 'light', 'soldered']),

  // $900 - 1200
  L('viv16c9', 'ASUS Vivobook 16 X1605VAP', [915, 945], 'Core 9 270H', 'Intel Graphics', [16, 512], '16" FHD+', [72, 7, 0, 4, 5]),
  L('yoga7', 'Lenovo Yoga 7 2-in-1 16', [925, 990], 'Core Ultra 7 256V', 'Intel Arc 140V', [16, 512], '16" FHD+', [55, 17, 0, 7, 7], ['touch', 'flip', 'soldered']),
  L('vivflip', 'ASUS Vivobook 14 Flip OLED', [935, 960], 'Core Ultra 5 226V', 'Intel Arc 130V', [16, 512], '14" OLED', [52, 15, 0, 9, 9], ['oled', 'touch', 'flip', 'light', 'soldered']),
  L('loq4050e', 'Lenovo LOQ 15ARP10E', [980, 999], 'Ryzen 7 170', 'RTX 4050 6GB', [16, 512], '15.6" FHD 144Hz', [62, 42, 6, 7, 5], ['srgb', 'lowpower']),
  L('cyb5050', 'MSI Cyborg 15', [1015, 1015], 'Core i5-13420H', 'RTX 5050 8GB', [16, 512], '15.6" FHD 144Hz', [50, 48, 8, 4, 4], ['dull', 'lowpower']),
  L('vic4050', 'HP Victus 15-fb3093dx', [1020, 1025], 'Ryzen 7 7445HS', 'RTX 4050 6GB', [16, 512], '15.6" FHD 144Hz', [58, 46, 6, 4, 3], ['dull', 'heavy']),
  L('loq4050', 'Lenovo LOQ 15AHP9', [1100, 1140], 'Ryzen 7 7445HS', 'RTX 4050 6GB', [16, 512], '15.6" FHD 144Hz', [58, 50, 6, 7, 3], ['srgb', 'heavy', 'fast']),
  L('vic5050', 'HP Victus 15-fa2050nw', [1075, 1075], 'Core 5 210H', 'RTX 5050 8GB', [16, 512], '15.6" FHD 144Hz', [52, 52, 8, 4, 3], ['dull', 'heavy']),
  L('e14', 'Lenovo ThinkPad E14 G7', [1150, 1150], 'Core Ultra 7 255H', 'Intel Arc 140T', [16, 512], '14" FHD+', [82, 16, 0, 6, 9], ['light']),
  L('vic5060', 'HP Victus 15-fa2102nw', [1170, 1170], 'Core 5 210H', 'RTX 5060 8GB', [24, 512], '15.6" FHD 144Hz', [52, 62, 8, 4, 3], ['dull', 'heavy']),

  // $1200 - 1600
  L('loq5050', 'Lenovo LOQ 15AHP10', [1195, 1260], 'Ryzen 7 250', 'RTX 5050 8GB', [16, 512], '15.6" FHD 144Hz', [72, 58, 8, 7, 4], ['srgb', 'heavy', 'fast']),
  L('tuf5050', 'ASUS TUF F16', [1215, 1220], 'Core i5-13450HX', 'RTX 5050 8GB', [16, 512], '16" FHD+ 165Hz', [68, 58, 8, 7, 3], ['srgb', 'heavy', 'fast']),
  L('airm4', 'MacBook Air 13 M4', [1230, 1230], 'Apple M4', 'Apple M4 10-core', [16, 512], '13.6" Retina', [75, 24, 0, 9, 10], ['mac', 'light', 'sharp', 'soldered']),
  L('loq5060', 'Lenovo LOQ 15IRX11', [1310, 1350], 'Core i7-13650HX', 'RTX 5060 8GB', [16, 512], '15.6" FHD 144Hz', [80, 76, 8, 7, 3], ['srgb', 'heavy', 'fast']),
  L('ipro5', 'Lenovo IdeaPad Pro 5 16 OLED', [1355, 1355], 'Core Ultra 7 255H', 'RTX 5050 8GB', [16, 1000], '16" 2.5K OLED', [82, 57, 8, 10, 5], ['oled', 'touch', 'sharp', 'soldered']),
  L('tuf5060', 'ASUS TUF A16 FA608UM', [1355, 1355], 'Ryzen 7 260', 'RTX 5060 8GB', [16, 512], '16" FHD+ 144Hz', [74, 76, 8, 7, 4], ['heavy', 'fast']),
  L('loq5060x', 'Lenovo LOQ 15IRX10', [1445, 1445], 'Core i7-14700HX', 'RTX 5060 8GB', [16, 512], '15.6" FHD 144Hz', [94, 77, 8, 7, 3], ['srgb', 'heavy', 'fast']),
  L('nitro5070', 'Acer Nitro V 16S', [1540, 1540], 'Core 9 270H', 'RTX 5070 8GB', [16, 1000], '16" 2K 180Hz', [72, 86, 8, 8, 4], ['sharp', 'heavy', 'fast']),
  L('legion5060', 'Lenovo Legion 5 15IRX10', [1555, 1555], 'Core i7-13650HX', 'RTX 5060 8GB', [16, 1000], '15.3" FHD+ 165Hz', [80, 80, 8, 7, 4], ['srgb', 'heavy', 'fast']),

  // $1600 and up
  L('airm5', 'MacBook Air 15 M5', [1635, 1635], 'Apple M5', 'Apple M5 10-core', [16, 512], '15.3" Retina', [85, 30, 0, 9, 9], ['mac', 'light', 'sharp', 'soldered']),
  L('legionoled', 'Lenovo Legion 5 OLED', [1690, 1700], 'Core i7-14700HX', 'RTX 5060 8GB', [16, 1000], '15.1" 2.5K OLED 165Hz', [94, 80, 8, 10, 4], ['oled', 'sharp', 'heavy', 'fast']),
  L('omen5070', 'HP OMEN 16 Slim', [1775, 1775], 'Core Ultra 9 285H', 'RTX 5070 8GB', [16, 1000], '16" 2.5K', [88, 88, 8, 8, 5], ['sharp', 'fast']),
  L('tuf5070', 'ASUS TUF A16 FA608UP', [1780, 1780], 'Ryzen 9 270', 'RTX 5070 8GB', [32, 1000], '16" FHD+ 165Hz', [76, 88, 8, 7, 4], ['srgb', 'heavy', 'fast']),
  L('strix70ti', 'ASUS ROG Strix G16 G614PR', [2010, 2380], 'Ryzen 9 8940HX', 'RTX 5070 Ti 12GB', [16, 1000], '16" FHD+ 165Hz', [100, 110, 12, 7, 2], ['heavy', 'fast']),
  L('mbp14', 'MacBook Pro 14 M5', [2030, 2030], 'Apple M5', 'Apple M5 10-core', [16, 1000], '14" XDR 120Hz', [88, 32, 0, 10, 9], ['mac', 'light', 'sharp', 'soldered', 'fast']),
  L('helios70ti', 'Acer Predator Helios Neo 16 AI', [2450, 2450], 'Core Ultra 9 275HX', 'RTX 5070 Ti 12GB', [32, 1000], '16" 2.5K 240Hz', [108, 110, 12, 8, 2], ['sharp', 'heavy', 'fast']),
  L('strix5080', 'ASUS ROG Strix G18', [3180, 3180], 'Core Ultra 9 275HX', 'RTX 5080 16GB', [32, 2000], '18" 2.5K 240Hz', [108, 130, 16, 9, 1], ['sharp', 'srgb', 'big', 'heavy', 'fast']),
];

/* ---------- Question 1 ---------- */
export interface Use {
  id: UseId;
  name: Bi;
  hint: Bi;
  /** How much each quality matters, and the level past which more brings nothing */
  want: { cpu: [number, number]; gpu: [number, number]; ram: [number, number]; ssd: [number, number]; color: [number, number]; carry: [number, number] };
  /** Below this, say honestly that the work will be uncomfortable */
  min: { cpu?: number; gpu?: number; ram?: number; carry?: number };
  /** Laptops that cannot run the main programs of this work */
  avoid?: Flag[];
  advice: Bi;
}

export const uses: Use[] = [
  {
    id: 'office',
    name: { ar: 'دراسة وأوفيس', en: 'Study & office' },
    hint: { ar: 'وورد، إكسل، زووم، تصفح', en: 'Word, Excel, Zoom, browsing' },
    want: { cpu: [3, 45], gpu: [0, 1], ram: [2.5, 16], ssd: [1.5, 512], color: [1, 6], carry: [2.5, 7] },
    min: { cpu: 24, ram: 8 },
    advice: { ar: 'لا تدفع زيادة على كرت شاشة: ما رح تستفيد منه. الأهم رام 16 وهارد SSD.', en: 'Do not pay extra for a graphics card: you will not use it. 16GB of RAM and an SSD matter more.' },
  },
  {
    id: 'code',
    name: { ar: 'برمجة', en: 'Programming' },
    hint: { ar: 'VS Code، ويب، تطبيقات، Docker', en: 'VS Code, web, apps, Docker' },
    want: { cpu: [4, 80], gpu: [0.2, 30], ram: [3.5, 16], ssd: [2, 512], color: [1, 7], carry: [2, 8] },
    min: { cpu: 28, ram: 16 },
    avoid: ['arm'],
    advice: { ar: 'الرام قبل كل شي: 16 غيغا هي البداية المريحة. ولتطبيقات آيفون لازمك ماك.', en: 'RAM comes first: 16GB is the comfortable starting point. Building iPhone apps needs a Mac.' },
  },
  {
    id: 'design',
    name: { ar: 'تصميم غرافيك', en: 'Graphic design' },
    hint: { ar: 'فوتوشوب، إليستريتور، إن ديزاين', en: 'Photoshop, Illustrator, InDesign' },
    want: { cpu: [3, 75], gpu: [1.2, 45], ram: [3, 16], ssd: [1.5, 512], color: [5.5, 9], carry: [1, 8] },
    min: { cpu: 40, ram: 8 },
    avoid: ['arm'],
    advice: { ar: 'اسأل عن نسبة ألوان الشاشة: بدك ‎100% sRGB أو OLED، لأن الشاشة الباهتة بتغشّك بالألوان.', en: 'Ask about the screen colours: you want 100% sRGB or OLED, because a dull screen misleads you.' },
  },
  {
    id: 'arch',
    name: { ar: 'عمارة وهندسة و3D', en: 'Architecture & 3D' },
    hint: { ar: 'أوتوكاد، ريفيت، ماكس، بلندر، لوميون، D5', en: 'AutoCAD, Revit, 3ds Max, Blender, Lumion, D5' },
    want: { cpu: [3, 95], gpu: [5, 100], ram: [2.5, 32], ssd: [1, 1000], color: [1, 8], carry: [0.5, 7] },
    min: { cpu: 38, gpu: 34, ram: 16 },
    avoid: ['mac', 'arm'],
    advice: { ar: 'للوميون وD5 الأهم كرت RTX بذاكرة 8 غيغا. والماك ما بيشغّل ريفيت وماكس ولوميون.', en: 'For Lumion and D5 an RTX card with 8GB matters most. Macs do not run Revit, 3ds Max or Lumion.' },
  },
  {
    id: 'video',
    name: { ar: 'مونتاج وموشن', en: 'Video & motion' },
    hint: { ar: 'بريمير، أفتر إفكت، دافنشي', en: 'Premiere, After Effects, DaVinci' },
    want: { cpu: [4, 90], gpu: [3, 80], ram: [3, 32], ssd: [2, 1000], color: [2.5, 9], carry: [0.5, 8] },
    min: { cpu: 45, gpu: 14, ram: 16 },
    avoid: ['arm'],
    advice: { ar: 'هارد 512 بيمتلي بسرعة مع الفيديو: احسب حسابك لهارد خارجي أو ثاني.', en: 'A 512GB drive fills up fast with video: plan for an external or second drive.' },
  },
  {
    id: 'gaming',
    name: { ar: 'ألعاب', en: 'Gaming' },
    hint: { ar: 'ألعاب حديثة على الكمبيوتر', en: 'Modern PC games' },
    want: { cpu: [2, 80], gpu: [7, 110], ram: [1.5, 16], ssd: [1, 1000], color: [0.8, 8], carry: [0, 1] },
    min: { cpu: 35, gpu: 34, ram: 16 },
    avoid: ['mac', 'arm'],
    advice: { ar: 'نفس كرت الشاشة بيختلف أداؤه حسب قدرته بالواط. اسأل عن الـ TGP: كل ما كان أعلى كان أقوى.', en: 'The same graphics card performs differently depending on its wattage. Ask for the TGP: higher is faster.' },
  },
  {
    id: 'mobile',
    name: { ar: 'شغل وتنقّل', en: 'Work on the move' },
    hint: { ar: 'خفيف، بطارية طويلة، اجتماعات', en: 'Light, long battery, meetings' },
    want: { cpu: [2, 60], gpu: [0, 1], ram: [2, 16], ssd: [1, 512], color: [1.5, 8], carry: [6, 10] },
    min: { cpu: 24, ram: 8, carry: 5 },
    advice: { ar: 'مع وضع الكهرباء، البطارية والشحن عن طريق Type-C أهم من سرعة المعالج.', en: 'With power cuts, battery life and USB-C charging matter more than processor speed.' },
  },
];

/* ---------- Question 2 ---------- */
export interface Budget {
  id: string;
  from: number;
  to: number;
  label: string;
}

export const budgets: Budget[] = [
  { id: '400', from: 0, to: 400, label: '≤ $400' },
  { id: '550', from: 400, to: 550, label: '$400 – $550' },
  { id: '700', from: 550, to: 700, label: '$550 – $700' },
  { id: '900', from: 700, to: 900, label: '$700 – $900' },
  { id: '1200', from: 900, to: 1200, label: '$900 – $1200' },
  { id: '1600', from: 1200, to: 1600, label: '$1200 – $1600' },
  { id: '2100', from: 1600, to: 2100, label: '$1600 – $2100' },
  { id: 'max', from: 2100, to: 99999, label: '$2100 +' },
];

/* ---------- Brand (optional) ---------- */
export const brands = ['ASUS', 'Lenovo', 'HP', 'Dell', 'Acer', 'MSI', 'Apple', 'Samsung'];
export const brandOf = (l: Laptop) => (l.flags.includes('mac') ? 'Apple' : l.name.split(' ')[0]);

/* ---------- Choosing ---------- */
export type Fit = 'great' | 'good' | 'weak';

export interface Pick {
  laptop: Laptop;
  fit: Fit;
  score: number;
}

const part = (value: number, [weight, enough]: [number, number]) => weight * Math.min(value / enough, 1);

function scoreOf(l: Laptop, u: Use): number {
  const w = u.want;
  const total = w.cpu[0] + w.gpu[0] + w.ram[0] + w.ssd[0] + w.color[0] + w.carry[0];
  const got = part(l.cpu, w.cpu) + part(l.gpu, w.gpu) + part(l.ram, w.ram) + part(l.ssd, w.ssd) + part(l.color, w.color) + part(l.carry, w.carry);
  // Some Windows programs still refuse ARM processors
  const risky = l.flags.includes('arm') ? 0.12 : 0;
  return got / total - risky;
}

const meets = (l: Laptop, u: Use) => l.cpu >= (u.min.cpu ?? 0) && l.gpu >= (u.min.gpu ?? 0) && l.ram >= (u.min.ram ?? 0) && l.carry >= (u.min.carry ?? 0);

/** How well one laptop suits one kind of work; 'no' when its programs do not run there */
export function fitOf(l: Laptop, useId: UseId): Fit | 'no' {
  const u = uses.find((x) => x.id === useId)!;
  if (l.flags.some((f) => u.avoid?.includes(f))) return 'no';
  return !meets(l, u) ? 'weak' : scoreOf(l, u) >= 0.76 ? 'great' : 'good';
}

export interface Result {
  picks: Pick[];
  /** The cheapest laptop that is comfortable for this work, when the budget is too low */
  enoughFrom?: number;
  /** A cheaper laptop we recommend instead: the first is overkill, unfit for this work, or no better */
  cheaper?: { pick: Pick; kind: 'over' | 'unfit' | 'same' };
  /** The chosen brand only has weak laptops here while others have better ones */
  brandWeak: boolean;
  /** The chosen brand has nothing here: 'budget' at this price, 'use' for this work at all */
  none?: 'budget' | 'use';
  /** That brand's laptop closest to the budget, when none is 'budget' */
  nearest?: Laptop;
}

export function choose(useId: UseId, budgetId: string, brand = ''): Result {
  const u = uses.find((x) => x.id === useId)!;
  const b = budgets.find((x) => x.id === budgetId)!;
  const pool = laptops.filter((l) => !l.flags.some((f) => u.avoid?.includes(f)));
  const all = pool
    .filter((l) => (l.price[0] + l.price[1]) / 2 <= b.to)
    .map((l) => {
      // Being cheaper breaks ties: never push people to spend for nothing
      const saving = (1 - l.price[0] / Math.min(b.to, 3200)) * (b.id === 'max' ? 0.14 : 0.06);
      const score = scoreOf(l, u);
      const fit = fitOf(l, useId) as Fit;
      return { laptop: l, fit, score: score + saving + (meets(l, u) ? 0.08 : 0) };
    })
    .sort((a, c) => c.score - a.score);

  // The first choice is always priced inside the chosen budget. When something cheaper does
  // the work just as well, it is returned as `cheaper` and the page recommends it.
  const inside = (p: Pick) => (p.laptop.price[0] + p.laptop.price[1]) / 2 >= b.from;
  const own = pool.filter((l) => brandOf(l) === brand);
  const mine = all.filter((p) => brandOf(p.laptop) === brand);
  const found = brand ? mine.some(inside) : true;
  const none = found ? undefined : own.length ? 'budget' : 'use';
  const far = (l: Laptop) => Math.max(l.price[0] - b.to, b.from - l.price[1]);
  // Prefer one that can do the work over one that only has the right price
  const able = own.filter((l) => meets(l, u));
  const nearest = none === 'budget' ? [...(able.length ? able : own)].sort((x, y) => far(x) - far(y))[0] : undefined;

  const list = brand && found ? mine : all;
  const main = list.find(inside) ?? list[0];
  const top = list[0];
  // A small difference is not worth a warning, unless the first cannot do the work
  const worth = main.fit === 'weak' || main.laptop.price[0] - top.laptop.price[0] >= 150;
  const cheaper = top !== main && top.fit !== 'weak' && worth ? top : undefined;
  const stronger = !!cheaper && (main.laptop.gpu > cheaper.laptop.gpu * 1.1 || main.laptop.cpu > cheaper.laptop.cpu * 1.1);
  const kind = main.fit === 'weak' ? 'unfit' : stronger ? 'over' : 'same';

  // Then: the cheaper advice, the brand's nearest, the same budget, and the rest
  const order = [main, cheaper, all.find((p) => p.laptop === nearest), ...list.filter(inside), ...(found ? list : []), ...all.filter(inside), ...all];
  const picks = [...new Set(order.filter((p): p is Pick => !!p))].slice(0, 4);

  const ok = (found && brand ? own : pool).filter((l) => meets(l, u)).sort((x, y) => x.price[0] - y.price[0])[0];
  const low = main.fit === 'weak' && !cheaper;
  return {
    picks,
    enoughFrom: low && ok && ok.price[1] > b.to ? ok.price[0] : undefined,
    brandWeak: low && !!brand && found && all.some((p) => p.fit !== 'weak'),
    cheaper: cheaper ? { pick: cheaper, kind } : undefined,
    none,
    nearest,
  };
}

/* ---------- Pros and cons, written for the chosen work ---------- */
export function proscons(l: Laptop, useId: UseId): { pros: Bi[]; cons: Bi[] } {
  const has =(f: Flag) => l.flags.includes(f);
  const heavyWork = ['arch', 'video', 'gaming'].includes(useId);
  const colorWork = ['design', 'video', 'arch'].includes(useId);
  const pros: [number, Bi][] = [];
  const cons: [number, Bi][] = [];
  const pro = (rank: number, ar: string, en: string) => pros.push([rank, { ar, en }]);
  const con = (rank: number, ar: string, en: string) => cons.push([rank, { ar, en }]);

  // Graphics
  if (heavyWork) {
    if (l.gpu >= 75) pro(1, `${l.gpuName}: قوي للشغل والألعاب الثقيلة`, `${l.gpuName}: strong for heavy work and games`);
    else if (l.gpu >= 42) pro(2, `${l.gpuName}: كرت منفصل بيكفي لأغلب المشاريع`, `${l.gpuName}: a dedicated card, enough for most projects`);
    else if (l.gpu >= 30) pro(3, `${l.gpuName}: بداية معقولة لكرت منفصل`, `${l.gpuName}: a fair entry-level dedicated card`);
    else if (l.vram >= 4) pro(3, `${l.gpuName}: كرت مخصص لبرامج الهندسة`, `${l.gpuName}: a card made for engineering software`);
    if (l.vram === 0 && !has('mac')) con(1, 'بدون كرت شاشة منفصل: الرندر رح يكون بطيء كتير', 'No dedicated graphics card: rendering will be very slow');
    else if (l.vram > 0 && l.vram < 6) con(2, `ذاكرة الكرت ${l.vram} غيغا بس: بتضيق بالمشاهد الكبيرة`, `Only ${l.vram}GB of video memory: tight in large scenes`);
    else if (l.vram === 6 && useId !== 'video') con(4, 'ذاكرة الكرت 6 غيغا: ممكن تنزّل الإعدادات بالمشاريع الكبيرة', '6GB of video memory: you may lower settings in big projects');
    if (l.vram >= 12) pro(2, `ذاكرة الكرت ${l.vram} غيغا: مرتاح بالمشاهد الضخمة`, `${l.vram}GB of video memory: comfortable in huge scenes`);
  } else if (l.gpu >= 34) {
    if (useId === 'design') pro(4, `${l.gpuName} بيسرّع الفلاتر والـ 3D`, `${l.gpuName} speeds up filters and 3D`);
    else con(4, 'عم تدفع حق كرت شاشة ما رح تستخدمه كتير', 'You pay for a graphics card you will rarely use');
  }
  if (has('lowpower')) con(3, 'كرت الشاشة بقدرة منخفضة، فأداؤه أقل من نفس الكرت بأجهزة تانية', 'The graphics card runs at low power, so it is slower than the same card elsewhere');

  // Processor
  if (l.cpu >= 80) pro(2, `${l.cpuName}: معالج سريع جدًا وبيعيش سنين`, `${l.cpuName}: a very fast processor that will last years`);
  else if (l.cpu >= 50) pro(4, `${l.cpuName}: سرعة ممتازة للشغل اليومي`, `${l.cpuName}: great speed for daily work`);
  else if (l.cpu >= 28 && !heavyWork) pro(5, 'المعالج بيكفي للشغل اليومي والتصفح', 'The processor is enough for daily work and browsing');
  if (has('basic')) con(1, 'معالج ضعيف: للتصفح والكتابة بس، وبيعلّق مع كتير تبويبات', 'A weak processor: browsing and writing only, and it stalls with many tabs open');
  else if (l.cpu < 45 && heavyWork) con(2, `${l.cpuName}: المعالج نقطة ضعفه بالشغل الثقيل`, `${l.cpuName}: the processor is its weak point in heavy work`);

  // Memory and storage
  if (l.ram >= 24) pro(3, `رام ${l.ram} غيغا: أكتر من كافية`, `${l.ram}GB of RAM: more than enough`);
  else if (l.ram === 16) pro(5, 'رام 16 غيغا جاهزة من البداية', '16GB of RAM out of the box');
  else if (has('soldered')) con(2, `رام ${l.ram} غيغا وما بتنزاد أبدًا`, `${l.ram}GB of RAM that can never be upgraded`);
  else if (l.ram <= 4) con(1, 'رام 4 غيغا قليلة كتير لويندوز: رقّيها من أول يوم إذا بتنزاد', '4GB of RAM is very little for Windows: upgrade it on day one if it can be');
  else con(2, `رام ${l.ram} غيغا: احسب حساب ترقيتها لـ 16 (اسأل عن الكلفة)`, `${l.ram}GB of RAM: plan to upgrade to 16GB (ask for the cost)`);
  if (l.ram >= 16 && has('soldered') && heavyWork) con(4, 'الرام ملحومة: ما بتقدر تزيدها بعدين', 'The RAM is soldered: it cannot be increased later');
  if (l.ssd >= 1000) pro(4, `هارد ${l.ssd / 1000} تيرا`, `${l.ssd / 1000}TB of storage`);
  else if (l.ssd === 512) pro(6, 'هارد SSD بسعة 512 غيغا: مساحة معقولة', '512GB SSD: a reasonable amount of space');
  else if (l.ssd <= 256) con(3, `هارد ${l.ssd} غيغا: بيمتلي بسرعة`, `${l.ssd}GB of storage: fills up quickly`);

  // Screen
  if (has('oled')) pro(2, 'شاشة OLED: ألوان وأسود من الأحسن', 'OLED screen: some of the best colours and blacks');
  else if (has('srgb') && colorWork) pro(3, 'شاشة بألوان ‎100% sRGB: بتعتمد عليها بالتصميم', '100% sRGB screen: colours you can trust');
  else if (has('mac')) pro(2, 'شاشة Retina حادة وألوانها دقيقة', 'Sharp Retina screen with accurate colours');
  else if (has('sharp')) pro(4, 'شاشة بدقة عالية: النص أوضح', 'High-resolution screen: crisper text');
  if (has('dull')) con(colorWork ? 2 : 5, 'ألوان الشاشة باهتة: للتصميم لازمك شاشة خارجية', 'Dull screen colours: for design you need an external monitor');
  else if (l.color <= 4 && useId === 'design') con(2, 'ألوان الشاشة عادية: لا تعتمد عليها بالألوان النهائية', 'Average screen colours: do not trust it for final colours');
  if (has('flip')) pro(5, 'شاشة لمس بتنقلب وبتصير تابلت', 'Touch screen that folds into a tablet');
  else if (has('touch')) pro(6, 'شاشة لمس', 'Touch screen');

  // Carrying it
  if (l.price[0] <= 335) pro(3, 'من أرخص الأجهزة الجديدة بالسوق', 'Among the cheapest new laptops on the market');
  if (l.screen.startsWith('14"') && !has('light')) pro(5, 'حجم 14 إنش: سهل الحمل', '14-inch size: easy to carry');
  if (l.vram === 0 && !has('mac') && !heavyWork) con(6, 'مو للألعاب ولا للرندر', 'Not made for games or rendering');
  if (has('soldered') && l.ram >= 16 && !heavyWork) con(5, 'الرام ملحومة: ما بتقدر تزيدها بعدين', 'The RAM is soldered: it cannot be increased later');
  if (heavyWork && l.price[1] > 1600 && !has('mac')) con(5, 'سعره عالي، وصوت المراوح بيعلى تحت الضغط', 'Expensive, and the fans get loud under load');
  if (has('light')) pro(useId === 'mobile' || useId === 'office' ? 1 : 5, 'خفيف وبطاريته طويلة', 'Light, with long battery life');
  if (has('big')) con(4, 'كبير الحجم: للمكتب أكتر من التنقّل', 'Large: better on a desk than on the move');
  else if (has('heavy')) con(useId === 'gaming' ? 6 : 4, 'ثقيل وبطاريته قصيرة: بدك الشاحن معك', 'Heavy with a short battery life: carry the charger');
  if (has('noigpu')) con(5, 'بدون كرت مدمج، فالبطارية بتخلص أسرع', 'No built-in graphics, so the battery drains faster');

  // Body, cooling and upgrades
  const d = details[l.id];
  const metal = d?.body && /All aluminium|^Metal|alloy/.test(d.body.en);
  if (metal) pro(5, 'جسمه معدن: متين وبيعيش', 'Metal body: solid and built to last');
  if (d?.cooling && /^No fan/.test(d.cooling.en)) {
    if (heavyWork) con(2, 'بدون مروحة: بيهدّي سرعته بالرندر والتصدير الطويل', 'No fan: it slows down in long renders and exports');
    else pro(4, 'بدون مروحة، يعني ما إله صوت أبدًا', 'No fan, so it makes no sound at all');
  }
  if ((d?.upgrade === 'yes' || d?.upgrade === 'part') && (d.max ?? 32) > l.ram) pro(6, 'الرام بتنزاد بعدين', 'The RAM can be increased later');

  // Platform and condition
  if (has('mac')) {
    con(3, 'صيانته وقطعه أغلى، وبعض برامج ويندوز ما بتشتغل عليه', 'Repairs and parts cost more, and some Windows programs do not run on it');
  }
  if (has('arm')) con(1, 'معالج ARM: تأكد إن برامجك بتشتغل عليه قبل ما تشتري', 'ARM processor: check that your programs run on it before buying');

  if (!cons.length) con(9, 'سعره مو قليل: تأكد إنك رح تستفيد من كل قوته', 'Not cheap: make sure you will use all its power');
  if (pros.length < 2) pro(8, 'جديد بكرتونته، وفيك تطلب كفالة سنة', 'Brand new, so you can ask for a one-year warranty');
  if (pros.length < 2) pro(9, 'شاشة كبيرة ومريحة للقراءة', 'A large screen that is comfortable to read');

  const top = (list: [number, Bi][], n: number) =>
    list
      .sort((a, b) => a[0] - b[0])
      .slice(0, n)
      .map((x) => x[1]);
  return { pros: top(pros, 4), cons: top(cons, 3) };
}

/* ---------- Why another option is not the first, and when it still makes sense ---------- */
export function compare(other: Laptop, best: Laptop, useId: UseId, brand = ''): { why: Bi[]; when?: Bi } {
  const u = uses.find((x) => x.id === useId)!;
  const w = u.want;
  type Key = keyof Use['want'];
  const value = (l: Laptop, k: Key) => l[k];
  const total = Object.values(w).reduce((n, [weight]) => n + weight, 0);
  const diff = (Object.keys(w) as Key[])
    .map((k) => ({ k, d: (part(value(other, k), w[k]) - part(value(best, k), w[k])) / total }))
    .sort((x, y) => x.d - y.d);

  const worse: Record<Key, Bi> = {
    gpu: {
      ar: `كرت شاشته أضعف: ${other.gpuName} مقابل ${best.gpuName}`,
      en: `Weaker graphics: ${other.gpuName} against ${best.gpuName}`,
    },
    cpu: {
      ar: `معالجه أبطأ: ${other.cpuName} مقابل ${best.cpuName}`,
      en: `Slower processor: ${other.cpuName} against ${best.cpuName}`,
    },
    ram: { ar: `رامه أقل: ${other.ram} غيغا مقابل ${best.ram}`, en: `Less RAM: ${other.ram}GB against ${best.ram}GB` },
    ssd: {
      ar: `هارده أصغر: ${other.ssd} غيغا مقابل ${best.ssd}`,
      en: `Less storage: ${other.ssd}GB against ${best.ssd}GB`,
    },
    color: { ar: 'شاشته أضعف بالألوان أو الوضوح', en: 'Its screen is weaker in colour or sharpness' },
    carry: { ar: 'أثقل بالحمل أو بطاريته أقصر', en: 'Heavier to carry, or shorter battery life' },
  };
  const better: Record<Key, Bi> = {
    gpu: { ar: `بدك كرت شاشة أقوى (${other.gpuName})`, en: `you want stronger graphics (${other.gpuName})` },
    cpu: { ar: `بدك معالج أسرع (${other.cpuName})`, en: `you want a faster processor (${other.cpuName})` },
    ram: { ar: `بدك رام أكبر (${other.ram} غيغا)`, en: `you want more RAM (${other.ram}GB)` },
    ssd: { ar: `بدك مساحة أكبر (${other.ssd} غيغا)`, en: `you want more storage (${other.ssd}GB)` },
    color: { ar: 'الشاشة أهم شي عندك', en: 'the screen matters most to you' },
    carry: { ar: 'بتحمله معك كل يوم', en: 'you carry it every day' },
  };

  const why = diff.filter((x) => x.d < -0.012).slice(0, 2).map((x) => worse[x.k]);
  const gap = other.price[0] - best.price[0];
  if (brand && brandOf(other) !== brand && brandOf(best) === brand) why.unshift({ ar: `مو من ${brand}، الماركة يلي اخترتها`, en: `Not from ${brand}, the brand you chose` });
  if (other.flags.includes('arm'))
    why.unshift({ ar: 'معالجه ARM، وفي برامج ويندوز ما بتشتغل عليه', en: 'Its ARM processor does not run every Windows program' });
  const macToo = other.flags.includes('mac') && !best.flags.includes('mac');
  if (macToo && why.length < 2) why.push({ ar: 'نظامه ماك: بعض برامج ويندوز ما بتشتغل عليه', en: 'It is a Mac: some Windows programs do not run on it' });
  if (gap >= 300 && why.length < 2)
    why.push({ ar: `أغلى بحوالي $${gap}، وزيادته بتلزم للشغل الثقيل جدًا بس`, en: `About $${gap} more, which only very heavy work makes use of` });
  else if (gap >= 40 && why.length < 2)
    why.push({ ar: `أغلى بحوالي $${gap}، والفرق بشغلك مو كبير`, en: `About $${gap} more, for little difference in your work` });
  if (!why.length) why.push({ ar: 'قريب كتير من الأول، والفرق بينهم بسيط', en: 'Very close to the first choice, with little between them' });

  const gain = [...diff].reverse().find((x) => x.d > 0.012);
  let when: Bi | undefined;
  if (gain) when = better[gain.k];
  else if (macToo) when = { ar: 'بتحب نظام ماك وبرامجك موجودة عليه', en: 'you like macOS and your programs run on it' };
  else if (gap <= -25) when = { ar: `بدك توفّر حوالي $${-gap}`, en: `you want to save about $${-gap}` };
  else when = { ar: 'ما لقيت الأول، أو لقيت هاد بسعر أحسن', en: 'the first choice is out of stock, or you find this one cheaper' };
  return { why: why.slice(0, 2), when };
}
