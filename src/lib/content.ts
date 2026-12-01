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

/** false = every sample figure, unconfirmed logo, placeholder case study, testimonial and stock-photo "work"
 * section is hidden. Set to true only once each value below is real, evidenced and client-approved. */
export const SHOW_SAMPLES: boolean = false;

/** India / Global pair. Anything typed as `Dual` changes with the region switch. */
export type Dual = { india: string; global: string };

/* ---------- Booking (Cal.com) ---------- */
// Cal.com event links, e.g. "northgauge/pl-audit". Set in .env (see .env.example).
// Media buying and Hook OS fall back to the main link if they have no event of their own.
export const CAL = {
  main: process.env.NEXT_PUBLIC_CAL_LINK ?? "",
  mediaBuying: process.env.NEXT_PUBLIC_CAL_LINK_MEDIA_BUYING || process.env.NEXT_PUBLIC_CAL_LINK || "",
  hookOs: process.env.NEXT_PUBLIC_CAL_LINK_HOOK_OS || process.env.NEXT_PUBLIC_CAL_LINK || "",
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
 * no `src` shows the name as text. Every brand here needs to be a real client with written OK
 * before launch, including Getto and Ecosys. */
export type BrandLogo = { name: string; src?: string };
/** Shown while SHOW_SAMPLES is false: existing client names only, as text. */
export const EXISTING_BRANDS = ["KM20", "Label Aaina", "Kuhl Teen", "Zoci", "Teaquila", "Gut2Go"];
export const LOGOS: BrandLogo[][] = [
  [
    { name: "KM20" },
    { name: "Label Aaina" },
    { name: "Getto" },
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
    { name: "Ecosys" },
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
const portrait = (id: string) => stock(id, 640, 800);

// Shown under "Ads we've made": only work NorthGauge made, with the brand's written OK.
export const HERO_ADS: Creative[] = [
  { label: "Reel", aspect: "9/16", src: "/ads/french-crown-reel.mp4", full: "/ads/full/french-crown-reel.mp4", poster: "/ads/french-crown-reel-poster.webp", alt: "French Crown reel ad" },
  { label: "Static", aspect: "1/1", src: "/ads/cumin-co-static.webp", full: "/ads/full/cumin-co-static.webp", alt: "Cumin Co. static ad for the Treble pressure cooker" },
  { label: "UGC video", aspect: "9/16", src: "/ads/andamen-ugc.mp4", full: "/ads/full/andamen-ugc.mp4", poster: "/ads/andamen-ugc-poster.webp", alt: "Andamen video ad" },
  { label: "Static", aspect: "9/16", src: "/ads/caresmith-static.webp", full: "/ads/full/caresmith-static.webp", alt: "Caresmith static ad for the leg compression massager" },
];

export const HOOK_OS_WORK: Creative[] = [
  { label: "UGC video", aspect: "9/16", src: tall("1483985988355-763728e1935b") },
  { label: "Static", aspect: "4/5", src: portrait("1612817288484-6f916006741a") },
  { label: "Static", aspect: "4/5", src: portrait("1523275335684-37898b6baf30") },
  { label: "Reel", aspect: "9/16", src: tall("1517836357463-d25dfeac3438") },
  { label: "Carousel", aspect: "4/5", src: portrait("1490481651871-ab68de25d43d") },
  { label: "Static", aspect: "4/5", src: portrait("1490645935967-10de6ba17061") },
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
export const MB_FEATURED = {
  client: "[Client]",
  category: "[Category]",
  spend: { india: "₹{{18}} L", global: "${{65}}k" } as Dual,
  roas: "{{3.6}}x",
  margin: "{{+41%}}",
  months: "{{6}}",
};

export const MB_AUDIT_CASES = {
  doubleCounts: "Seen at [Client]: {{23}}% of platform-claimed purchases had no matching order",
  placedOrders: {
    india: "Seen at [Client]: {{27}}% of orders returned or RTO'd",
    global: "Seen at [Client]: {{12}}% of orders returned",
  } as Dual,
  fatigue: "Seen at [Client]: cost per purchase up {{64}}% in {{3}} weeks on one ad",
};

export const MB_PHASE_CASES = {
  foundation: "[Client]: attribution gap cut from {{31}}% to {{6}}%",
  prove: "[Client]: {{7}} winning ads found in {{4}} weeks",
  scale: "[Client]: spend +{{85}}% with margin held at {{22}}%",
  expand: "[Client]: Google added {{18}}% to blended revenue",
};

export const MB_RETENTION_CASE = "Seen at [Client]: repeat rate at 90 days {{14}}% → {{29}}% after flows went live";

export const MB_CASES: {
  id: string;
  tab: string;
  client: string;
  rows: [string, string | Dual, string | Dual][];
  phases: Record<string, string>;
  quote: string;
  by: string;
  chart: string;
}[] = [
  {
    id: "beauty",
    tab: "Beauty",
    client: "[Client name]",
    rows: [
      ["Monthly ad spend", { india: "₹{{8}} L", global: "${{40}}k" }, { india: "₹{{24}} L", global: "${{120}}k" }],
      ["Blended ROAS", "{{2.1}}x", "{{3.3}}x"],
      ["Kept-order revenue", { india: "₹{{15}} L", global: "${{78}}k" }, { india: "₹{{71}} L", global: "${{365}}k" }],
      ["Contribution margin", "{{−4}}%", "{{18}}%"],
      ["Cost per new customer", { india: "₹{{1,150}}", global: "${{46}}" }, { india: "₹{{780}}", global: "${{31}}" }],
    ],
    phases: { Foundation: "[what changed]", Prove: "[what changed]", Scale: "[what changed]", Expand: "[what changed]" },
    quote: "[quote]",
    by: "[Name], [Role]",
    chart: stock("1551288049-bebda4e38f71", 1280, 720),
  },
  {
    id: "health",
    tab: "Health and nutrition",
    client: "[Client name]",
    rows: [
      ["Monthly ad spend", { india: "₹{{12}} L", global: "${{60}}k" }, { india: "₹{{30}} L", global: "${{150}}k" }],
      ["Blended ROAS", "{{1.8}}x", "{{2.9}}x"],
      ["Repeat rate, 90 days", "{{17}}%", "{{34}}%"],
      ["Contribution margin", "{{3}}%", "{{16}}%"],
      ["Cost per new customer", { india: "₹{{1,400}}", global: "${{58}}" }, { india: "₹{{960}}", global: "${{39}}" }],
    ],
    phases: { Foundation: "[what changed]", Prove: "[what changed]", Scale: "[what changed]", Expand: "[what changed]" },
    quote: "[quote]",
    by: "[Name], [Role]",
    chart: stock("1460925895917-afdab827c52f", 1280, 720),
  },
  {
    id: "fashion",
    tab: "Fashion",
    client: "[Client name]",
    rows: [
      ["Monthly ad spend", { india: "₹{{10}} L", global: "${{50}}k" }, { india: "₹{{22}} L", global: "${{110}}k" }],
      ["Blended ROAS", "{{2.4}}x", "{{3.1}}x"],
      ["Return rate", "{{24}}%", "{{15}}%"],
      ["Contribution margin", "{{2}}%", "{{14}}%"],
      ["Cost per kept order", { india: "₹{{690}}", global: "${{32}}" }, { india: "₹{{480}}", global: "${{22}}" }],
    ],
    phases: { Foundation: "[what changed]", Prove: "[what changed]", Scale: "[what changed]", Expand: "[what changed]" },
    quote: "[quote]",
    by: "[Name], [Role]",
    chart: stock("1551288049-bebda4e38f71", 1280, 720),
  },
];

/* ---------- Hook OS page ---------- */
export const HOOK_OS_LOOP_CENTRE = { week: "{{6}}", variantsLive: "{{24}}", winnersScaled: "{{3}}" };
export const CREATIVE_COUNT = { hookOs: "{{12}}", full: "{{20}}" };
/** Scorecard starting lines: confirm or replace before launch. */
export const SCORECARD_LINES = { hook: "{{25}}%", hold: "{{40}}%", ctr: "{{1.2}}%", spend: "{{2}}x target CPA" };

/* ---------- Footer ---------- */
export const SOCIAL = {
  instagram: "",
  linkedin: "",
};
