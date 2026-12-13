import type { Lang } from '../i18n/ui';

type Bi = Record<Lang, string>;

/*
 * Official details of every laptop in laptops.ts: the maker's page, weight, battery,
 * body material, cooling and whether the memory can be upgraded.
 * Taken from the makers' own pages. Leave a field out when the maker does not say:
 * the page then tells the visitor so instead of guessing.
 * The photo of each laptop is public/laptops/<id>.webp, also from the maker.
 */
export interface Details {
  url: string;
  /** Starting weight in kg */
  kg?: number;
  battery?: string;
  body?: Bi;
  cooling?: Bi;
  /** yes: slots · part: soldered + one slot · no: soldered · undefined: ask the shop */
  upgrade?: 'yes' | 'part' | 'no';
  /** Most memory the maker lists, in GB */
  max?: number;
}

const bi = (ar: string, en: string): Bi => ({ ar, en });

const body = {
  plastic: bi('بلاستيك', 'Plastic'),
  plasticOrLid: bi('بلاستيك، وفي نسخ غطاها ألمنيوم', 'Plastic; some versions have an aluminium lid'),
  alu: bi('ألمنيوم كامل', 'All aluminium'),
  metal: bi('معدن', 'Metal'),
  lid: bi('غطا ألمنيوم وباقي الجسم بلاستيك', 'Aluminium lid, plastic elsewhere'),
  lidOnly: bi('غطا الشاشة ألمنيوم', 'Aluminium lid'),
};

const cooling = {
  none: bi('بدون مروحة: صامت تمامًا، بس بيهدّي سرعته بالشغل الثقيل الطويل', 'No fan: completely silent, but it slows down in long heavy work'),
  lenovo: bi('مراوح توربو وأنابيب نحاس، والهوا بيطلع بعيد عنك', 'Turbo fans and copper heat pipes, with air pushed away from you'),
  victus: bi('مروحتين وأنابيب حرارة مشتركة بين المعالج والكرت', 'Two fans, with heat pipes shared by the processor and graphics'),
  tuf: bi('مروحتين ومشتت حرارة بعرض الجهاز وفلتر غبار، وبيصمت بالشغل الخفيف', 'Two fans, a full-width heatsink and dust filters; silent in light work'),
};

const psref = (path: string) => `https://psref.lenovo.com/Product/${path}`;
const hp = (id: string) => `https://support.hp.com/us-en/document/${id}`;
const asus = (path: string) => `https://www.asus.com/laptops/${path}/`;
const victus = { kg: 2.29, battery: '52.5 / 70 Wh', body: body.plastic, cooling: cooling.victus, upgrade: 'yes' } as const;
const legion = { url: psref('Legion/Legion_5_15IRX10'), battery: '60 / 80 Wh', cooling: cooling.lenovo, upgrade: 'yes' } as const;
const tuf = { kg: 2.2, body: body.lidOnly, cooling: cooling.tuf, upgrade: 'yes', max: 64 } as const;

export const details: Record<string, Details> = {
  slim3n100: { url: psref('IdeaPad/IdeaPad_Slim_3_14IAN8'), kg: 1.31, battery: '47 Wh', body: body.plastic, upgrade: 'no' },
  hp14n150: { url: hp('ish_7716688-7716733-16'), kg: 1.4, battery: '41 Wh', body: body.plastic, upgrade: 'yes', max: 16 },
  viv15n150: { url: 'https://www.asus.com/laptops/for-home/vivobook/', body: body.plastic },
  ip3n305: { url: psref('IdeaPad/IdeaPad_Slim_3_15IAN8'), kg: 1.55, battery: '47 Wh', body: body.plastic, upgrade: 'no' },
  slim3n355: { url: psref('IdeaPad/IdeaPad_Slim_3_15ITN9'), kg: 1.55, battery: '47 / 57 Wh', body: body.plastic, upgrade: 'no' },
  hp250c3: { url: hp('ish_11583625-11583659-16'), kg: 1.59, battery: '41 Wh', body: body.plastic },
  dellpro15: { url: 'https://www.dell.com/en-us/shop/laptop-computers/spd/dellproessential15laptoppv15250', kg: 1.62, battery: '41 / 54 Wh', body: body.plasticOrLid, upgrade: 'yes', max: 16 },
  expi3: { url: asus('for-work/expertbook/asus-expertbook-b1-b1503'), kg: 1.52, battery: '42 / 50 / 63 Wh', cooling: bi('نظام ExpertCool: بيبرّد منيح حتى والشاشة مسكّرة', 'ExpertCool: keeps cooling even with the lid closed'), upgrade: 'yes', max: 64 },
  go15r5: { url: asus('for-home/vivobook/vivobook-go-15-oled-e1504f'), kg: 1.63, battery: '42 / 50 Wh', body: body.plastic, upgrade: 'no' },
  hp250i3: { url: 'https://www.hp.com/lk-en/products/laptops/product-details/2103383157', kg: 1.74, battery: '41 Wh', body: body.plastic, upgrade: 'yes', max: 32 },
  hp15fd: { url: hp('ish_9868351-9868447-16'), kg: 1.59, battery: '41 Wh', body: body.plastic, upgrade: 'yes', max: 32 },
  slim3h8: { url: psref('IdeaPad/IdeaPad_Slim_3_15IRH8'), kg: 1.62, battery: '47 Wh', body: body.plastic, upgrade: 'no' },
  omni3: { url: hp('ish_13686035-13686083-16'), kg: 1.64, upgrade: 'no' },
  vos3530: { url: 'https://www.dell.com/en-us/shop/dell-laptops/spd/vostro-15-3530-laptop', kg: 1.66, battery: '41 / 54 Wh', body: body.plasticOrLid },
  viv15: { url: asus('for-home/vivobook/asus-vivobook-15-x1504'), kg: 1.7, battery: '42 Wh', body: body.plastic, upgrade: 'part', max: 16 },
  omni16x: { url: hp('ish_13812803-13812835-16'), kg: 1.66, upgrade: 'no' },
  gbook4: { url: 'https://www.samsung.com/in/computers/galaxy-book/galaxy-book4-15-6-inch-core-7-16gb-512gb-np750xgk-ls3in/', kg: 1.55, battery: '54 Wh', body: body.metal, upgrade: 'no' },
  slim3i7: { url: psref('IdeaPad/IdeaPad_Slim_3_15IRH10'), kg: 1.59, battery: '50 / 60 Wh', body: body.plasticOrLid, upgrade: 'part' },
  neo: { url: 'https://www.apple.com/macbook-neo/specs/', kg: 1.23, battery: '36.5 Wh', body: body.alu, cooling: cooling.none, upgrade: 'no' },
  vic3050: { url: hp('ish_7704801-7704845-16'), ...victus, max: 16 },
  loq3050: { url: psref('LOQ/LOQ_15ARP9'), kg: 2.38, battery: '60 Wh', body: body.plastic, cooling: cooling.lenovo, upgrade: 'yes', max: 32 },
  flip14: { url: hp('ish_11984822-11984844-16'), kg: 1.38, body: body.alu, upgrade: 'no' },
  viv16c9: { url: asus('for-home/vivobook/vivobook-16-oled-x1605'), kg: 1.88, battery: '42 / 50 / 70 Wh', body: bi('هيكل من خليط ألمنيوم', 'Aluminium alloy chassis'), cooling: bi('مروحة IceBlade ومخرجين للهوا', 'IceBlade fan with two air vents'), upgrade: 'part', max: 16 },
  yoga7: { url: psref('Yoga/Yoga_7_2_in_1_16ILL10'), kg: 1.92, body: body.alu, upgrade: 'no' },
  vivflip: { url: asus('for-home/vivobook/asus-vivobook-14-flip-tp3407'), kg: 1.57, battery: '70 Wh', body: body.metal, cooling: bi('نظام IceCool من ASUS', 'ASUS IceCool system'), upgrade: 'no' },
  loq4050e: { url: psref('LOQ/LOQ_15ARP10E'), kg: 1.8, battery: '57.5 Wh', body: body.plastic, upgrade: 'yes' },
  cyb5050: { url: 'https://www.msi.com/Laptop/Cyborg-15-B13WX', kg: 2.1, battery: '55.2 Wh', body: bi('بلاستيك، وفيه أجزا شفافة', 'Plastic, partly see-through'), cooling: bi('أنابيب حرارة مشتركة بين المعالج والكرت', 'Heat pipes shared by the processor and graphics'), upgrade: 'yes', max: 96 },
  vic4050: { url: hp('ish_11678529-11678592-16'), ...victus },
  loq4050: { url: psref('LOQ/LOQ_15AHP9'), kg: 2.38, battery: '60 Wh', body: body.plastic, cooling: cooling.lenovo, upgrade: 'yes', max: 32 },
  vic5050: { url: hp('ish_11685781-11685825-16'), ...victus },
  e14: { url: psref('ThinkPad/ThinkPad_E14_Gen_7_Intel'), kg: 1.34, battery: '48 Wh +', body: bi('غطا ألمنيوم، والقاعدة ألمنيوم أو بلاستيك حسب النسخة', 'Aluminium lid; aluminium or plastic base by version'), upgrade: 'yes' },
  vic5060: { url: hp('ish_11685781-11685825-16'), ...victus },
  loq5050: { url: psref('LOQ/LOQ_15AHP10'), kg: 2.4, battery: '60 / 80 Wh', body: body.plastic, cooling: cooling.lenovo, upgrade: 'yes' },
  tuf5050: { url: asus('for-gaming/tuf-gaming/asus-tuf-gaming-f16-2025'), battery: '90 Wh', ...tuf },
  airm4: { url: 'https://support.apple.com/en-us/122209', kg: 1.24, battery: '53.8 Wh', body: body.alu, cooling: cooling.none, upgrade: 'no' },
  loq5060: { url: psref('LOQ/LOQ_Essential_15IRX11'), kg: 2.3, battery: '60 Wh', body: body.plastic, upgrade: 'yes', max: 16 },
  ipro5: { url: psref('IdeaPad/IdeaPad_Pro_5_16IAH10'), kg: 1.96, battery: '84 Wh', body: body.alu, upgrade: 'no' },
  tuf5060: { url: asus('for-gaming/tuf-gaming/asus-tuf-gaming-a16-2025'), battery: '70 / 90 Wh', ...tuf },
  loq5060x: { url: psref('LOQ/LOQ_15IRX10'), kg: 2.4, battery: '60 Wh +', body: body.plastic, cooling: cooling.lenovo, upgrade: 'yes', max: 32 },
  nitro5070: { url: 'https://www.acer.com/us-en/laptops/nitro/nitro-v-16s-intel', kg: 2.1, body: bi('غطا وقاعدة معدن، ومحيط الكيبورد بلاستيك', 'Metal lid and base, plastic keyboard deck'), cooling: bi('مروحتين و4 فتحات للهوا', 'Two fans with four-way intake and exhaust') },
  legion5060: { ...legion, kg: 2.1, body: body.plastic },
  airm5: { url: 'https://support.apple.com/en-us/126321', kg: 1.51, battery: '66.5 Wh', body: body.alu, cooling: cooling.none, upgrade: 'no' },
  legionoled: { ...legion, body: body.lid },
  omen5070: { url: 'https://www.hp.com/us-en/gaming-pc/laptops/2025-omen-16-slim.html', kg: 2.43, battery: '70 Wh', cooling: bi('نظام OMEN Tempest مع أنبوب حرارة إضافي فوق المعالج والكرت', 'OMEN Tempest, with an extra heat pipe over processor and graphics'), upgrade: 'yes', max: 32 },
  tuf5070: { url: asus('for-gaming/tuf-gaming/asus-tuf-gaming-a16-2025'), battery: '70 / 90 Wh', ...tuf },
  strix70ti: { url: 'https://rog.asus.com/laptops/rog-strix/rog-strix-g16-2025-g614/', kg: 2.5, battery: '90 Wh', body: body.lid, cooling: bi('3 مراوح و7 أنابيب حرارة ومعدن سائل على الكرت', 'Three fans, seven heat pipes and liquid metal on the graphics'), upgrade: 'yes' },
  mbp14: { url: 'https://support.apple.com/en-us/125405', kg: 1.55, battery: '72.4 Wh', body: body.alu, cooling: bi('فيه مروحة، فبيضل سريع بالشغل الطويل', 'Has a fan, so it stays fast in long work'), upgrade: 'no' },
  helios70ti: { url: 'https://www.acer.com/us-en/predator/laptops/helios/helios-neo-16-ai', kg: 2.7, battery: '90 Wh', cooling: bi('مراوح معدن AeroBlade 3D مع معدن سائل', 'AeroBlade 3D metal fans with liquid metal') },
  strix5080: { url: 'https://rog.asus.com/laptops/rog-strix/rog-strix-g18-2025/', kg: 3.2, battery: '90 Wh', cooling: bi('3 مراوح وغرفة بخار بعرض الجهاز ومعدن سائل', 'Three fans, an end-to-end vapor chamber and liquid metal'), upgrade: 'yes' },
};
