/* =====================================================================
 * DATA: edit here.
 *
 * Everything the team fills in before launch lives in this file.
 * Any text still containing [square brackets] renders as a highlighted slot,
 * so it is easy to see what is missing. Never replace a slot with an invented
 * number, name or quote: only real figures with client approval.
 *
 * SAMPLE FIGURES: values wrapped in {{double braces}} are placeholder numbers so the
 * pages read as finished in previews. They are NOT real. Search for "{{" and replace
 * every one with a real, approved figure before launch.
 * ===================================================================== */

/** Draft mode, for client review. true = placeholder figures, case studies, testimonials and stock work are shown,
 * the site is noindex and carries a "Draft" tag. Set to false for launch: placeholders hide, indexing turns on. */
export const SHOW_SAMPLES: boolean = true;

/** India / Global pair. Anything typed as `Dual` changes with the region switch. */
export type Dual = { india: string; global: string };

/* ---------- Booking (Cal.com) ---------- */
// Cal.com event links, e.g. "northgauge/pl-audit". Set in .env (see .env.example).
// Media buying and Hook OS fall back to the main link if they have no event of their own.
/** Cal.com event (user/event, as in cal.com/the-north-gauge/audit). Env vars override per page. */
const CAL_DEFAULT = process.env.NEXT_PUBLIC_CAL_LINK || "the-north-gauge/audit";
export const CAL = {
  main: CAL_DEFAULT,
  mediaBuying: process.env.NEXT_PUBLIC_CAL_LINK_MEDIA_BUYING || CAL_DEFAULT,
  hookOs: process.env.NEXT_PUBLIC_CAL_LINK_HOOK_OS || CAL_DEFAULT,
};

/* ---------- Spend bands: one source for the hero line, the leak test and the fit gauge ---------- */
export const SPEND_BANDS = {
  india: {
    fitFrom: "₹8 lakh+",
    gauge: { notYet: "under ₹5 L", plan: "₹5 to 8 L", fit: "₹8 L+" },
    quiz: ["Under ₹5 lakh", "₹5 to 8 lakh", "₹8 to 30 lakh", "₹30 lakh+"],
  },
  global: {
    fitFrom: "$50k+",
    gauge: { notYet: "under $50k", fit: "$50k+" },
    quiz: ["Under $50k", "$50k to 100k", "$100k to 250k", "$250k+"],
  },
};

/* ---------- Headline numbers (top bar, hero proof row, stats) ---------- */
export const STATS = {
  brandsGrown: "{{48}}",
  adSpend: { india: "₹{{85}} Cr", global: "${{11}}M" } as Dual,
  creativesShipped: "{{6,400}}",
  agenciesReplaced: "{{31}}",
};

/* ---------- Hook OS proof ---------- */
export const HOOK_OS_PROOF = {
  adsShipped: "{{4,800}}",
  beatAveragePct: "{{38}}%",
  daysBriefToLive: "{{5}}",
};

/* ---------- Logo rows: 3 scrolling rows ----------
 * `src` shows a logo (2400:1100 transparent artwork in /public/logos, sized to fill the card);
 * no `src` shows the name as text. Clients confirmed by NorthGauge, Dec 2026.
 * Getto and Ecosys are left out until their written OK is in. */
export type BrandLogo = { name: string; src?: string };
export const LOGOS: BrandLogo[][] = [
  [
    { name: "KM20" },
    { name: "Label Aaina" },
    { name: "Kuhl Teen" },
    { name: "Zoci" },
    { name: "Aramya", src: "/logos/aramya.webp" },
    { name: "Dermatouch", src: "/logos/dermatouch.webp" },
    { name: "Zavya", src: "/logos/zavya.webp" },
    { name: "Sheopal's", src: "/logos/sheopals.webp" },
    { name: "Cureveda", src: "/logos/cureveda.webp" },
    { name: "Powerlook", src: "/logos/powerlook.webp" },
    { name: "Insight Cosmetics", src: "/logos/insight-cosmetics.webp" },
    { name: "Kimirica", src: "/logos/kimirica.webp" },
  ],
  [
    { name: "Teaquila" },
    { name: "Gut2Go" },
    { name: "Nestasia", src: "/logos/nestasia.webp" },
    { name: "The Indian Garage Co.", src: "/logos/the-indian-garage-co.webp" },
    { name: "French Crown", src: "/logos/french-crown.webp" },
    { name: "Mylo", src: "/logos/mylo.webp" },
    { name: "DaMENSCH", src: "/logos/damensch.webp" },
    { name: "Flo Mattress", src: "/logos/flo-mattress.webp" },
    { name: "Femmella", src: "/logos/femmella.webp" },
    { name: "Mother Sparsh", src: "/logos/mother-sparsh.webp" },
    { name: "Sanfe", src: "/logos/sanfe.webp" },
    { name: "AS-IT-IS Nutrition", src: "/logos/as-it-is-nutrition.webp" },
  ],
  [
    { name: "Caresmith", src: "/logos/caresmith.webp" },
    { name: "Bombay Shirt Company", src: "/logos/bombay-shirt-company.webp" },
    { name: "The Mom Store", src: "/logos/the-mom-store.webp" },
    { name: "Cumin Co.", src: "/logos/cumin-co.webp" },
    { name: "Brillare", src: "/logos/brillare.webp" },
    { name: "The Bear House", src: "/logos/the-bear-house.webp" },
    { name: "Beyoung", src: "/logos/beyoung.webp" },
    { name: "Ambrane", src: "/logos/ambrane.webp" },
    { name: "Zapvi", src: "/logos/zapvi.webp" },
    { name: "Krishna's Herbal & Ayurveda", src: "/logos/krishnas-herbal-ayurveda.webp" },
    { name: "Typsy Beauty", src: "/logos/typsy-beauty.webp" },
    { name: "Andamen", src: "/logos/andamen.webp" },
  ],
];

/* ---------- Portfolio donuts: real current client counts only. null = not filled in ---------- */
export const INDUSTRY: { label: string; value: number | null }[] = [
  // SAMPLE counts (total 48, matching STATS.brandsGrown). Replace with real counts.
  { label: "Beauty and personal care", value: 18 },
  { label: "Health and nutrition", value: 12 },
  { label: "Fashion and accessories", value: 9 },
  { label: "Food and beverage", value: 5 },
  { label: "Other D2C", value: 4 },
];
export const STAGE: { label: string; note: string; value: number | null; highlight?: boolean }[] = [
  // SAMPLE counts (total 48). Replace with real counts.
  { label: "Launch", note: "Making the ads profitable", value: 12 },
  { label: "Growth", note: "Scaling spend on margin. Our flagship", value: 26, highlight: true },
  { label: "Scale", note: "Full growth team on one P&L", value: 10 },
];
/** Layout weights used ONLY while values are null, so the chart reads correctly in preview. */
export const STAGE_PREVIEW = [25, 50, 25];

/* ---------- Media: videos and ad creatives ----------
 * `src` is a path in /public (e.g. "/media/testimonial-1.mp4") or a full URL. Empty = placeholder tile. */
export type Creative = { label: string; aspect: "9/16" | "4/5" | "1/1" | "16/9"; src: string; poster?: string; alt?: string; /** Full-size file for the click-to-open view. */ full?: string };

/** STOCK PLACEHOLDER images (Unsplash, unbranded) so previews look finished. Replace every
 *  `stock(...)` with real client creative before launch: search this file for "stock(". */
const stock = (id: string, w: number, h: number) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&q=75&auto=format&fit=crop`;
const tall = (id: string) => stock(id, 540, 960);

// Shown under "Ads we've made": only work NorthGauge made, with the brand's written OK.
export const HERO_ADS: Creative[] = [
  { label: "Reel", aspect: "9/16", src: "/ads/french-crown-reel.mp4", full: "/ads/full/french-crown-reel.mp4", poster: "/ads/french-crown-reel-poster.webp", alt: "French Crown reel ad" },
  { label: "Static", aspect: "1/1", src: "/ads/cumin-co-static.webp", full: "/ads/full/cumin-co-static.webp", alt: "Cumin Co. static ad for the Treble pressure cooker" },
  { label: "UGC video", aspect: "9/16", src: "/ads/andamen-ugc.mp4", full: "/ads/full/andamen-ugc.mp4", poster: "/ads/andamen-ugc-poster.webp", alt: "Andamen video ad" },
  { label: "Static", aspect: "1/1", src: "/ads/caresmith-static-v2.webp", full: "/ads/full/caresmith-static-v2.webp", alt: "Caresmith static ad for the leg compression massager" },
];

export const HOOK_OS_WORK: Creative[] = [
  { label: "Damensch", aspect: "9/16", src: "/ads/damensch-reel.mp4", alt: "Damensch reel with Rahul Banerjee" },
  { label: "The Bear House", aspect: "1/1", src: "/ads/the-bear-house-static.webp", alt: "The Bear House static ad" },
  { label: "Damensch", aspect: "1/1", src: "/ads/damensch-static.webp", alt: "Damensch static ad" },
  { label: "Insight", aspect: "9/16", src: "/ads/insight-reel.mp4", alt: "Insight Cosmetics reel with Arushi Pahwa" },
  { label: "Sheopals", aspect: "1/1", src: "/ads/sheopals-static.webp", alt: "Sheopals static ad" },
  // 9:16 original shown whole inside a 1:1 tile (white side bands), so nothing is cropped; `full` opens the original.
  { label: "Mylo", aspect: "1/1", src: "/ads/mylo-static.webp", full: "/ads/full/mylo-static.webp", alt: "Mylo Care stretch marks kit static ad" },
];

/** src = the video file; poster = still shown until it exists. */
export const FOUNDER_VIDEO = { src: "", poster: stock("1556761175-5973dc0f32e7", 1280, 720) };

const TESTIMONIAL_RESULTS = [
  "{{+62% revenue in 4 months}}",
  "{{+38% repeat rate in 3 months}}",
  "{{2.1x to 3.4x ROAS in 5 months}}",
  "{{−29% cost per customer in 2 months}}",
  "{{+71% kept revenue in 6 months}}",
];
const TESTIMONIAL_POSTERS = [
  "1438761681033-6461ffad8d80",
  "1507003211169-0a1dd7228f2d",
  "1494790108377-be9c29b29330",
  "1500648767791-00dcc994a43e",
  "1534528741775-53994a69daeb",
];
export const TESTIMONIALS = TESTIMONIAL_RESULTS.map((result, i) => ({
  src: "",
  poster: tall(TESTIMONIAL_POSTERS[i]),
  result,
  founder: "[Founder name]",
  brand: "[Brand]",
  category: "[Category]",
}));

/* ---------- Main page proof cards (#work) ---------- */
export const MAIN_CASES: { category: string; client: string; rows: [string, string | Dual][]; wrong: string; changed: string }[] = [
  {
    category: "Beauty",
    client: "[Client name]",
    rows: [
      ["Ad spend, 12 months", { india: "₹{{2.4}} Cr", global: "${{1.2}}M" }],
      ["Website revenue", { india: "₹{{8.6}} Cr", global: "${{4.1}}M" }],
      ["New customers", "{{38,400}}"],
      ["Cost per new customer", { india: "₹{{640}}", global: "${{31}}" }],
    ],
    wrong: "[the dip]",
    changed: "[the fix]",
  },
  {
    category: "Health & nutrition",
    client: "[Client name]",
    rows: [
      ["Ad spend, 12 months", { india: "₹{{3.1}} Cr", global: "${{1.8}}M" }],
      ["Website revenue", { india: "₹{{11.2}} Cr", global: "${{6.3}}M" }],
      ["Repeat rate, 90 days", "{{41}}%"],
      ["Cost per new customer", { india: "₹{{910}}", global: "${{44}}" }],
    ],
    wrong: "[the dip]",
    changed: "[the fix]",
  },
  {
    category: "Fashion",
    client: "[Client name]",
    rows: [
      ["Ad spend, 12 months", { india: "₹{{1.9}} Cr", global: "${{950}}k" }],
      ["Website revenue, net of returns", { india: "₹{{6.4}} Cr", global: "${{3.2}}M" }],
      ["Return rate", "{{14}}%"],
      ["Cost per kept order", { india: "₹{{480}}", global: "${{27}}" }],
    ],
    wrong: "[the dip]",
    changed: "[the fix]",
  },
];

/* ---------- Media buying page ---------- */
/** Hero strip on the media buying page. `client` must match a case in ClientWork, so "Read the case" opens its tab.
 *  Dermatouch, Sep 2025 to Sep 2026 (the dates on its Ads Manager screenshots). Rupee figures show in both regions. */
export const MB_FEATURED = {
  client: "Dermatouch",
  logo: { src: "/logos/trimmed/dermatouch.webp", width: 640, height: 244 },
  period: "12 months",
  stats: [
    { label: "Monthly spend", before: "₹110L", after: "₹230L" },
    { label: "Blended ROAS", before: "1.20x", after: "2.56x" },
    { label: "Contribution margin", before: "−31%", after: "19%" },
  ],
};

/** "Seen at" proof under each audit finding card: client logo (from /public/logos) plus the figure. `small` for logos that fill more of their canvas. */
export const MB_AUDIT_CASES: Record<"doubleCounts" | "placedOrders" | "fatigue", { client: string; logo: string; text: string | Dual; small?: boolean }> = {
  doubleCounts: { client: "Powerlook", logo: "/logos/powerlook.webp", text: "{{23}}% of platform-claimed purchases had no matching order" },
  placedOrders: {
    client: "Aramya",
    logo: "/logos/aramya.webp",
    text: { india: "{{27}}% of orders returned or RTO'd", global: "{{12}}% of orders returned" },
  },
  fatigue: { client: "Nestasia", logo: "/logos/nestasia.webp", small: true, text: "cost per purchase up {{64}}% in {{3}} weeks on one ad" },
};

export const MB_RETENTION_CASE = "Seen at [Client]: repeat rate at 90 days {{14}}% → {{29}}% after flows went live";

/** [before, after] Ads Manager images. DRAFT ONLY: some have garbled text and totals that don't add up.
 *  Replace with unedited exports before launch, then drop the "Illustrative" label in ClientWork. */
export const MB_CASE_IMAGES: Record<string, readonly [string, string]> = {
  Cureveda: ["/cases/cureveda-before.png", "/cases/cureveda-after.png"],
  Dermatouch: ["/cases/dermatouch-before.png", "/cases/dermatouch-after.png"],
  Zavya: ["/cases/zavya-before.png", "/cases/zavya-after.png"],
};

/* ---------- Hook OS page ---------- */
export const HOOK_OS_LOOP_CENTRE = { week: "{{6}}", variantsLive: "{{24}}", winnersScaled: "{{3}}" };
export const CREATIVE_COUNT = { hookOs: "{{12}}", full: "{{20}}" };

/* ---------- Footer ---------- */
export const SOCIAL = {
  instagram: "",
  linkedin: "",
};
