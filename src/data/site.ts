// Facts for the homepage. Sources: veon/client.json (W-F…), audit/screens, the client's homepage and /haidy/ (26.11.2026).
// Nothing here is invented: prices and ratings are a snapshot of the client's catalogue on 26.11.2026.

export const contacts = {
  phone: "098 560 04 65",
  tel: "tel:+380985600465",
  viber: "viber://chat?number=%2B380985600465",
  telegram: "https://t.me/biohacker_manager",
  email: "manager@biohacker.com.ua",
  instagram: "https://www.instagram.com/biohacker.com.ua/",
  facebook: "https://www.facebook.com/biohacker.com.ua",
  seller: "ФОП Троцюк Владислав Олегович",
  warehouse: "Відправлення зі складу в Івано-Франківській області",
} as const;

export const soon = "Розділ у розробці";

export interface Product {
  id: string;
  brand: string;
  name: string;
  price: string;
  oldPrice?: string;
  rating?: string;
  img: string;
}

export interface Goal {
  slug: string;
  time: string;
  name: string;
  count: number;
  guide?: string;
  products: Product[];
}

export const goals: Goal[] = [
  {
    slug: "enerhiia", time: "Ранок", name: "Енергія", count: 128,
    products: [
      { id: "e1", brand: "Swanson", name: "Комплекс вітамінів групи B Balance B-50 100 капсул", price: "551", rating: "4,7", img: "balance-b-50-complex-100-caps" },
      { id: "e2", brand: "KAL", name: "Вітаміни B6 B12 і фолієва кислота 60 льодяників", price: "389", rating: "4,5", img: "b-6-b-12-folic-acid-60-tabs-black-cherry" },
      { id: "e3", brand: "Solaray", name: "Кордицепс ферментований органічний 1000 мг 60 капсул", price: "1 403", rating: "5,0", img: "org-grown-fermented-cordyceps-1000mg-60-vcaps" },
      { id: "e4", brand: "Solaray", name: "NMN 500 мг 60 капсул", price: "1 454", rating: "5,0", img: "nmn-500-mg-60-vcaps" },
    ],
  },
  {
    slug: "fokus-i-pamiat", time: "День", name: "Фокус і пам’ять", count: 72,
    guide: "Який магній обрати: цитрат, гліцинат, малат чи оксид",
    products: [
      { id: "f1", brand: "Stark Pharm", name: "L-теанін 200 мг 60 капсул", price: "278", rating: "4,4", img: "l-theanine-200mg-60caps" },
      { id: "f2", brand: "NOW Foods", name: "Ацетил-L-карнітин 500 мг 50 капсул", price: "521", rating: "5,0", img: "acetyl-l-carnitine-500mg-50-vcaps" },
      { id: "f3", brand: "Stark Pharm", name: "Магній L-треонат 120 капсул", price: "984", rating: "4,2", img: "magnesium-l-threonate-120-caps" },
      { id: "f4", brand: "NOW Foods", name: "Гінкго білоба подвійної сили 120 мг 200 капсул", price: "1 343", rating: "4,8", img: "ginkgo-biloba-120mg-200-vcaps" },
    ],
  },
  {
    slug: "syla-i-vytryvalist", time: "Тренування", name: "Сила і витривалість", count: 103,
    guide: "Який креатин обрати: моногідрат чи гідрохлорид, порошок чи капсули",
    products: [
      { id: "s1", brand: "Solaray", name: "Креатин з MBP порошок 261 г", price: "1 356", rating: "4,9", img: "creatine-mbp-powder-261g" },
      { id: "s2", brand: "Bodyperson Labs", name: "Креатин моногідрат 500 г", price: "659", rating: "5,0", img: "creatine-monohydrate-500g-pure" },
      { id: "s3", brand: "Nutrex", name: "Креатин з HMB 210 г", price: "1 219", rating: "4,6", img: "creatine-hmb-210g-unflavored" },
      { id: "s4", brand: "Nutrex", name: "Передтренувальний комплекс Outlift Amped 440.3 г", price: "1 711", rating: "4,0", img: "outlift-amped-440-3g-strawberry-watermelon" },
    ],
  },
  {
    slug: "vidnovlennia", time: "Вечір", name: "Відновлення", count: 223,
    guide: "Який магній обрати: цитрат, гліцинат, малат чи оксид",
    products: [
      { id: "v1", brand: "NOW Foods", name: "Пептиди колагену 227 г", price: "886", rating: "4,8", img: "collagen-peptides-powder-227g" },
      { id: "v2", brand: "Bodyperson Labs", name: "Магній цитрат 100 капсул", price: "240", img: "magnesium-citrate-100-caps" },
      { id: "v3", brand: "Stark Pharm", name: "Цитрулін малат 750 мг 120 капсул", price: "353", rating: "4,2", img: "citrulline-malate-750mg-120-caps" },
      { id: "v4", brand: "NOW Foods", name: "L-глютамін 500 мг 120 капсул", price: "537", rating: "5,0", img: "l-glutamine-500mg-120-vcaps" },
    ],
  },
  {
    slug: "son-i-spokii", time: "Ніч", name: "Сон і спокій", count: 95,
    guide: "Яку ашвагандху обрати: корінь чи екстракт, KSM-66, Sensoril, доза",
    products: [
      { id: "n1", brand: "Stark Pharm", name: "Магній бісгліцинат і вітамін B6 120 таблеток", price: "407", rating: "4,3", img: "magnesium-bis-glycinate-b6-120-tabs" },
      { id: "n2", brand: "Puritan’s Pride", name: "Мелатонін 5 мг 120 таблеток", price: "500", rating: "4,6", img: "melatonin-5mg-120-tabs" },
      { id: "n3", brand: "NOW Foods", name: "Магній гліцинат 90 таблеток", price: "647", rating: "4,8", img: "magnesium-glycinate-90-tabs-1" },
      { id: "n4", brand: "NOW Foods", name: "Ашваганда KSM-66 90 капсул", price: "1 130", rating: "4,8", img: "ksm-66-ashwagandha-90-vcaps" },
    ],
  },
];

export const defaultGoal = 0; // «Енергія»: the day scale starts in the morning (concept.md §3)

export const health = [
  "Імунітет", "Травлення", "Серце і судини", "Суглоби і кістки", "Шкіра, волосся, нігті",
  "Зір", "Печінка", "Метаболізм і цукор", "Чоловіче здоров’я", "Жіноче здоров’я",
];

export const baza = [
  { name: "Магній", count: 119 },
  { name: "Омега-3", count: 86 },
  { name: "Цинк", count: 50 },
  { name: "D3 + K2", count: 21 },
  { name: "Ашваганда", count: 15 },
  { name: "Комплекс вітамінів", count: 121 },
  { name: "L-теанін", count: 15 },
  { name: "Їжовик гребінчастий", count: 6 },
];

export const sale: Product[] = [
  { id: "a1", brand: "KAL", name: "Омега-3 450/300 60 капсул", oldPrice: "1 020", price: "927", rating: "4,4", img: "omega-3-450-300-60-softgels" },
  { id: "a2", brand: "Solaray", name: "Трав’яний комплекс для сну Sleep Blend SP-17 100 капсул", oldPrice: "464", price: "422", rating: "5,0", img: "sleep-blend-sp-17-100-vcaps" },
  { id: "a3", brand: "NOW Foods", name: "Гліцин 1000 мг 100 капсул", oldPrice: "702", price: "638", rating: "5,0", img: "glycine-1000mg-100-vcaps" },
  { id: "a4", brand: "Solaray", name: "SharpMind Nootropics Focus 30 капсул", oldPrice: "1 326", price: "1 205", rating: "4,8", img: "sharpmind-nootropics-focus-30-vcaps" },
];

export const brands = [
  { name: "NOW Foods", count: 374 },
  { name: "Solaray", count: 267 },
  { name: "Swanson", count: 157 },
  { name: "Solgar", count: 136 },
  { name: "Life Extension", count: 104 },
  { name: "Source Naturals", count: 99 },
  { name: "Stark Pharm", count: 96 },
  { name: "21st Century", count: 87 },
  { name: "Nature’s Way", count: 81 },
];

export const guides = [
  { topic: "Ашваганда", title: "Яку ашвагандху обрати: корінь чи екстракт, KSM-66, Sensoril, доза" },
  { topic: "Креатин", title: "Який креатин обрати: моногідрат чи гідрохлорид, порошок чи капсули" },
  { topic: "Цинк", title: "Який цинк обрати: піколінат, гліцинат, цитрат, глюконат чи оксид" },
  { topic: "Вітамін D3", title: "Вітамін D3 і K2: коли разом, яка доза й як читати етикетку" },
  { topic: "Омега-3", title: "Як обрати омега-3: EPA і DHA, риб’ячий жир чи криль" },
  { topic: "Магній", title: "Який магній обрати: цитрат, гліцинат, малат чи оксид" },
];

export const categories = ["Вітаміни", "Мінерали", "Жири", "Нутрієнти", "Ноотропи", "Гормони", "Трави", "Гриби", "Спорт"];

export const nav = [
  { label: "Підбір за ціллю", href: "#pidbir" },
  { label: "Речовини", href: "#baza" },
  { label: "Бренди", href: "#brendy" },
  { label: "Гайди", href: "#haidy" },
  { label: "Доставка і оплата", href: "#zamovlennia" },
];
