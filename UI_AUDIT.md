# NorthGauge: visual and UI audit

**Scope:** `/`, `/media-buying`, `/hook-os` and the 404 page on branch `v2-client-copy`, local dev build.
**Date:** 24 November 2026

## How this was audited

1. **Code read first.** I read every component, `globals.css`, `layout.tsx`, `lib/content.ts` and the shared helpers to map the design system the code actually uses.
2. **Rendered in headless Chrome** at **375×812, 768×1024, 1280×800 and 1440×900**, using a script that drives Chrome through its debugging protocol. For each page and width it:
   - set the "splash already seen" flag so the curtain animation was skipped;
   - scrolled the whole page to fire every scroll animation;
   - took a first-screen screenshot, a full-page screenshot and screenshots of individual sections in the live viewport.
3. **Measured in the page,** not estimated:
   - WCAG contrast for every visible text node, with semi-transparent text and backgrounds blended down to the real colour;
   - tap targets smaller than 44×44;
   - horizontal overflow;
   - `#` links that point to nothing;
   - images without `alt`;
   - the heading outline;
   - every font size, weight, family and line height in use.
4. **Interaction checks:**
   - pressed Tab through the header and hero and read the focus style of each element;
   - answered the leak test and checked where keyboard focus went;
   - entered invalid numbers in the calculator;
   - opened and closed the mobile menu, pressed Escape and checked the scroll lock.

**Limits.** These are things I did *not* test:
- **Real devices and Safari.** All results come from Chromium.
- **Hover states,** apart from reading them in the code.
- **Font-loading flash or layout shift on a throttled network.** That part is judged from the code.

The "N" button in the bottom-left of the screenshots is the Next.js dev indicator, not part of the site.

---

## 1. Executive summary: the five things hurting the site most

1. **The site is visibly unfinished, and the unfinished parts are the proof.**
   - Of 30 logo slots, 22 are dashed `[LOGO]` boxes.
   - Every case study is titled `[Client name]`, with `[the dip]` / `[the fix]` where the story should be.
   - Each testimonial card says `[CATEGORY]` and `[Founder name] · [Brand]`.
   - The headline stats are sample numbers (`{{48}}`, `{{$11M}}`).

   For an agency whose pitch is "results, reported in full", that turns the proof sections into evidence against it. Stock Unsplash faces sit under the heading "No scripts. Just founders", and a stock photo of an office stands in for the founder video. Those two read as fake once someone notices. This is the top problem by a wide margin.

2. **The main call to action leads to a dead end.** "See if you're a fit" appears about 9 times on the home page. Every one scrolls to a 560px empty white card that says "Booking opens here shortly", because no Cal.com link is configured. A visitor who does exactly what the page asks gets nothing to book.

3. **The brand orange fails contrast almost everywhere it carries text.**

   | Pair | Ratio |
   |---|---|
   | `#FF4B00` on cream `#FFFDF2` | 3.29:1 |
   | `#FF4B00` on `#FCF5CD` | 3.05:1 |
   | White on `#FF4B00` | 3.29:1 |
   | Cream on orange, Ten Leaks card body copy | 2.62:1 |

   That orange is used for every eyebrow, every small label, the "We are a fit if" card, both orange buttons and the Measure cards. Over 25 distinct text styles fail WCAG AA.

4. **The headline is drawn over by its own decoration.** At 768 and 1280 the orange loop strokes run through "YOUR GROWTH", "ISN'T STUCK" and the body paragraph. On `/media-buying` they cross "MEDIA BY", "MARGIN." and the intro copy at every width. The "Retention" sticker covers the full stop of "LEAKING." at 768 and 1440. The most important three seconds of the site are the least legible.

5. **Too long, too repetitive, and one look throughout.**
   - The home page is 22,704px tall on a phone, about 28 screens, with 15 sections.
   - "Since 2022" is offered as proof 7 times.
   - Every section uses the same build: italic orange eyebrow, giant uppercase headline, and rounded 28px cards on cream or charcoal.

   No section stands out because every section is shouting. A few things also look broken:
   - The portfolio donut charts render with no rings; only "48 brands" shows, at every width.
   - The spend gauge's labels shrink to about 6px on a phone.
   - Two infinite spinners and four marquees run with no way to pause them.

---

## 2. Scorecard

| # | Category | Score | Reason |
|---|---|---|---|
| 1 | Visual hierarchy and layout | **5/10** | The hero offer is clear in about 3s, but loops cross the headline, the page has 15 sections that all look alike, and the CTA destination is empty. |
| 2 | Typography | **5/10** | Strong three-family idea (Bricolage, Jakarta, Instrument Serif), but 18 font sizes are in use, 10–11px text appears ~120 times per page, and `font-black` asks for a weight that isn't loaded. |
| 3 | Color and contrast | **4/10** | Distinctive palette, but the primary orange fails AA for every small-text pairing. 570 hard-coded hex classes and zero uses of the theme tokens. |
| 4 | Spacing and consistency | **5/10** | Section padding is mostly consistent. There are 8 hand-built button variants, 13 border radii, about 20 one-off shadows and 7 copies of the section-header pattern. |
| 5 | Non-functional / missing states | **3/10** | Booking has no working state, calculator errors aren't shown, the leak test drops keyboard focus, the donuts don't draw, and there are no loading states for embeds or video. |
| 6 | Responsiveness | **6/10** | No horizontal scroll at any width, and mobile reflows well. But 17–28 tap targets per page are under 44px, the gauge is unreadable at 375, and 768 gets the phone header with no nav. |
| 7 | Motion and interaction | **5/10** | High craft and reduced motion is mostly respected, but motion is everywhere, endless spinners can't be paused, and there's a 1.4s splash before anything is readable. |
| 8 | Accessibility (UI) | **5/10** | Good foundations: skip link, modals that trap focus, `aria-pressed`, tab panels. Let down by the contrast failures, missing focus rings on several controls, a dead skip link on the 404, and quiz focus loss. |
| 9 | Content and storytelling | **3/10** | Sharp, specific copy undermined by placeholder proof, stock faces presented as founders, no named people and no real work. |
| 10 | Completeness vs best-in-class | **4/10** | No team, no real case studies, no pricing signal, no working booking, no social links, no long-form proof pages. |

---

## 3. The design system as built (not as intended)

### Colour

`@theme` in `globals.css` defines `ng-orange`, `ng-cream`, `ng-charcoal` and seven other tokens, but **not one component uses them**. All 570 colour classes are raw hex literals such as `bg-[#1F1F1F]`. Colours in use, by count:

| Hex | Uses | Role | Notes |
|---|---|---|---|
| `#1F1F1F` | 250 | Charcoal: text, dark sections, buttons | |
| `#FFFDF2` | 188 | Off-white: page background, light text | |
| `#FF4B00` | 156 | Brand orange: accents, eyebrows, CTAs | Fails AA for small text on every light background |
| `#FCF5CD` | 40 | Cream: alternate section background | |
| `#FFC83D`, `#B9A6FF` | 8, 7 | Sun and lilac card fills | |
| `#B7B2A7` | 6 | Stone: chart and gauge neutral | |
| `#E04200` | 3 | Orange hover | |
| **One-offs** | 1–2 each | `#FAF1D6`, `#FFD772`, `#FF6A2B`, `#CFC2FF`, `#2A2A2A`, `#8C8579`, `#F2B38F`, `#E8DFB8`, `#4A4740`, `#3A3936`, `#2C2B29`, `#FF6B6B`, `#FF8A80`, `#FADCC4`, Tailwind `stone-200`, `white` | 16 colours outside the palette |

Opacity is improvised as well. The same "faint cream on charcoal" surface is written as `/[0.04]`, `/6`, `/8`, `/10`, `/12` and `/15`.

### Typography

- **Families:** Bricolage Grotesque for display, Plus Jakarta Sans for body, and Instrument Serif italic for eyebrows. `font-mono` is used for step and FAQ numbers but no monospace font is loaded, so it falls back to the system monospace (SF Mono or Menlo), which is off-brand.
- **Weights:** six in use, 400, 500, 600, 700, 800 and 900. Bricolage is only loaded at 700 and 800, so every `font-black` (900) display heading renders at 800. The code asks for a weight that never shows.
- **Sizes measured on the home page at 1440:** 10, 11, 12, 13, 14, 15, 16, 18, 20, 24, 27.2, 30, 36, 48, 60, 72, 126 and 129.6px, which is 18 sizes. Off-scale values include `text-[10px]` (25×), `text-[11px]` (99×), `text-[11.5px]`, `text-[13px]`, `text-[15px]`, `text-[1.7rem]`, `text-[2.9rem]`, and `vh`-based hero sizes.
- **Letter spacing:** 10 different values, including `0.12em`, `0.14em`, `0.16em`, `0.18em`, `0.2em`, `0.22em`, `wider` and `wide`, all for the same job: small uppercase labels.

### Shape and depth

- **Radius:** `rounded-[28px]` (22×), `2xl` (14×), `[24px]`, `[26px]`, `[22px]`, `[20px]`, `[18px]`, `xl`, `lg` and `md`, which is 13 values. Cards that sit side by side use different ones: the Ten Leaks inner panel is 20px, the testimonial caption 18px, case cards 28px and process cards 24px.
- **Shadows:** about 20 hand-written `shadow-[…]` values with different offsets, blurs and opacities, plus `shadow-xs`, `md`, `lg`, `xl` and `2xl`.

### Components that should be one thing

- **Buttons.** There are 8 implementations:
  - `FitButton`
  - `GhostButton`
  - the TwoEngines link button, which uses a different padding and a 32px dot
  - the MobileMenu CTA
  - the MobileCTA
  - the 404 button
  - the PrivacyModal "Close" button
  - the cookie banner's Accept and Decline buttons
  - the FitCheck mailto button

  They differ in height (32–56px), padding and dot size. Some have a hover state and some don't.
- **Section header.** `SectionHead` exists, but TenLeaks, HookOsEdge, LeakTest, FAQ, Guarantee, LogoRows and the orange FitCheck each hand-build their own. As a result, H2 sizes vary from `3xl/5xl` up to `5xl/7xl` for headings at the same level.

---

## 4. Findings table

Severity:
- **Critical:** blocks the conversion path or breaks trust.
- **High:** clearly visible defect or accessibility failure.
- **Medium:** inconsistency or friction.
- **Low:** polish.

| ID | Sev | Category | Page / element | Problem | Evidence | Fix |
|---|---|---|---|---|---|---|
| C1 | Critical | States | All pages, `#audit` booking card | No Cal.com link configured, so the main conversion target is an empty 560px white card with "Booking opens here shortly" and a mailto button. All 9+ "See if you're a fit" CTAs land here. | `components/FitCheck.tsx:165`; `.env.local` missing; screenshot at 1440 `#audit` | Set `NEXT_PUBLIC_CAL_LINK` before anything else. Until then, replace the empty card with a real short form (name, site, spend band, email), not a blank box. |
| C2 | Critical | Content | Home: logo rows | 22 of 30 logo cells are dashed `[LOGO]` placeholders, in three rows that marquee. The two real-looking rows are mostly text names in grey. | `lib/content.ts:43–48`; full-page 1440 | Show one row of only real, approved logos, static, not scrolling. Delete the empty cells. Three rows is too many for 8 brands. |
| C3 | Critical | Content | Home `#work`, media `#cases` | Every case is titled `[Client name]`, "What went wrong / What we changed" read `[the dip]` / `[the fix]`, quotes are `[quote]`, and the "phases" are `[what changed]`. Figures are `{{sample}}` values. | `lib/content.ts:107–150, 200–245` | Don't ship the case sections until at least one real, approved case exists. One real case beats three templates. |
| C4 | Critical | Content / trust | Home `#voices` | Five stock Unsplash portraits under "Founders who stopped guessing. No scripts." with `[CATEGORY]` and `[Founder name] · [Brand]` captions. Being shown stock models as founders is the fastest way to lose a sceptical D2C founder. | `components/home/VideoTestimonials.tsx:192`; `lib/content.ts:93–104` | Remove until real founder clips exist, or replace with a text quote wall from real clients with name, brand and photo. |
| C5 | Critical | Content / trust | Home `#audit` "founder video" | A stock photo of a generic office meeting is rendered as `alt="Founder video"`, with no play button and nothing to play. | `components/FitCheck.tsx:125` | Record the founder video, or remove the slot. Don't fill it with stock. |
| C6 | Critical | Content / trust | Media `#cases` case charts | The "chart" for each case is a stock Unsplash photo, with alt text claiming "monthly spend against contribution margin, 12 months". The alt describes data that isn't there. | `lib/content.ts:209`; `components/media/Cases.tsx` | Draw real charts from the case data (it's already in `rows`). Never give a stock photo data-describing alt text. |
| H1 | High | Hierarchy | Home hero at 768/1280/1440; media and hook-os heroes at all widths | The decorative orange loops (24px stroke, 90% opacity) run through the H1 and the intro paragraph. On `/media-buying` they cut "MEDIA BY" and "MARGIN." at every width, and clip the eyebrow at 375. | Fold screenshots; `components/home/Hero.tsx:35–60`; `components/PageHero.tsx:30–55` | Keep the loops out of the text column: push them further out, or put them behind a `max-w` text block with a cream backing. Or drop their opacity to about 0.25 where they cross copy. |
| H2 | High | Hierarchy | Home hero at 768 and 1440 | The "Retention" sticker covers the full stop of "LEAKING."; "Creative" overlaps the start of "ISN'T STUCK" at 768. The stickers are absolutely positioned in % of a block whose width changes with the `vh`-based font size. | `components/home/Hero.tsx:12–15` | Position stickers relative to the viewport-independent text box, or drop them inline below the H1 on `md` as already happens on mobile. |
| H3 | High | Contrast | Every eyebrow (Instrument Serif 20px, orange) | `#FF4B00` on `#FFFDF2` is 3.29:1 and on `#FCF5CD` 3.05:1; AA needs 4.5:1. Appears on every section. | Measured; `components/ui.tsx:88` | Add a text-safe orange token for small text on light backgrounds. `#C83A00` gives 5.07:1 on cream and 4.70:1 on `#FCF5CD`. Keep `#FF4B00` for fills, large display type and dark backgrounds, where it's 4.91:1 on charcoal. |
| H4 | High | Contrast | Ten Leaks "Measurement" cards | Body copy `rgba(255,253,242,.82)` on `#FF4B00` blends to 2.62:1. The lowest ratio on the site. | Measured; `components/home/TenLeaks.tsx` TONE map | Use charcoal text on orange cards (4.91:1), or a darker orange card fill. |
| H5 | High | Contrast | "We are a fit if" card, orange FitButton, Categories "Beauty" card, Hook loop active pill, sticker "✦ Ads we've made", Gauge "Measure" card | White or cream text on `#FF4B00` is 3.29–3.36:1 at 11–18px. | Measured | Same as H4. Charcoal on orange passes. If white must stay, the fill has to be about `#C83A00` or darker. |
| H6 | High | Contrast | Logo text cells | `#8C8579` on `#FFFDF2` is 3.58:1 at 16px. | Measured; `components/LogoRows.tsx:25` | `#6E685E` gives 5.41:1. |
| H7 | High | States / bug | Home `#portfolio` donuts | The rings never draw. Only the centre "48 brands" and the legend render, at 375 and 1440, after scrolling past. The `gsap.from({strokeDasharray: "0 C"})` tween appears to leave the segments collapsed. | Viewport screenshots of `#portfolio`; `components/home/PortfolioDonuts.tsx:32` | Animate `strokeDashoffset` or use `fromTo` with explicit end values from the attributes. Verify in Safari too. |
| H8 | High | Responsive | Fit section spend gauge at 375 | Zone labels are SVG text at 13–14px in a 590-unit viewBox drawn about 290px wide, so they render at about 6px and can't be read. The needle is also fixed in "Fit" whatever the visitor's spend. | `components/FitSection.tsx:142`; 375 screenshot | Move the labels out of the SVG into HTML below the dial, or scale up font size on mobile. Consider letting the needle follow the leak-test or calculator answer. |
| H9 | High | A11y / states | Leak test | After choosing an answer, the question card is re-keyed and the clicked button disappears, so keyboard focus falls to `<body>`. A keyboard or screen-reader user is thrown to the top of the document after every answer. | Measured: `activeElement` is BODY after click; `components/home/LeakTest.tsx:126` | After each step, move focus to the new question heading (`tabIndex={-1}` + `focus()`), and on completion to the diagnosis title. |
| H10 | High | A11y | Hero stickers (Ads / Creative / Retention), header wordmark, FAQ questions | No visible focus indicator. `.hero-sticker-pill` sets `outline: none`, while the wordmark and FAQ use `focus:outline-hidden` with no replacement. | Measured focus styles; `app/globals.css:102`; `components/Header.tsx:85`; `components/FAQ.tsx:31` | One global `:focus-visible` style (e.g. 2px `#1F1F1F` outline + 2px offset, or orange on dark sections), and remove the `outline-hidden` overrides. |
| H11 | High | A11y | Everything else | Focus rings are the browser default (1px auto, blue `#005FCC`). They're off-brand and nearly invisible on charcoal and orange sections. Only 13 elements define a `focus-visible` style. | Tab walk results | As H10: a designed, high-contrast ring applied site-wide. |
| H12 | High | Responsive | All pages | Tap targets under 44px: 28 on home, 20 on hook-os, 17 on media at 375. Smallest ones: <ul><li>region `₹`/`$` toggles 32×32</li><li>menu button 38×38</li><li>hero stickers ×33 tall</li><li>calculator chips ×34</li><li>FAQ question buttons 25px tall (padding is on the wrapper, not the button)</li><li>footer links 23px</li><li>"Privacy policy" / "Back to top" 16px tall</li><li>top-bar "See results" 17px</li></ul> | Measured | Minimum 44×44 hit area: move FAQ padding onto the `<button>`, use `py-3` on footer links, and use `w-11 h-11` for the compact region toggle and menu button. |
| H13 | High | Forms / states | Calculator | No validation or error state. Payment fee 99999% and shipping −500 are accepted silently. `:invalid` triggers on the negative field but there's no visual style, and the result jumps to "−$100k / Loss" with no field-level message. Percentages show no `%` suffix and money fields no currency prefix. | Interaction test; `components/home/Calculator.tsx:84,114` | Clamp or validate on blur: percent 0–100, no negatives. Show an inline error under the field, add `%` and currency adornments, and add `aria-invalid`. |
| H14 | High | Hierarchy | CTA semantics | In HookOsEdge the *primary* orange button is "See how Hook OS works" (exploratory) and the *ghost* button is "See if you're a fit" (conversion), the reverse of every other section. | `components/home/HookOsEdge.tsx:24` | One rule: the filled button always means "book / fit check", ghost always means "learn more". |
| H15 | High | Motion | Guarantee seal, SpinBadge, 3 logo marquees, Hook OS orbit | Continuous motion longer than 5 seconds with no pause control (WCAG 2.2.2). The marquees pause only on mouse hover, which touch and keyboard users can't do. | `components/Guarantee.tsx:18`; `components/SpinBadge.tsx:25`; `globals.css` | Stop the spinners after one turn, or only spin on hover. Make the logo rows static, or pause them on `:focus-within` and give them a pause button. |
| M1 | Medium | Layout | Home page length | 22,704px at 375 (about 28 screens) and 20,295px at 1440, with 15 sections. Ten Leaks pins and converts about 3,000px of vertical scroll into sideways motion on desktop. | Measured page heights | Cut to about 9 sections:<ul><li>Merge Portfolio into Logos.</li><li>Merge Guarantee into Fit.</li><li>Move the Calculator to its own page or into the leak test result.</li><li>Drop the repeated "Two engines" block, since it's covered by the nav and service pages.</li></ul> |
| M2 | Medium | Content | "Since 2022" | Used as the lead proof stat 7 times: the top bar, the hero stat ("Since 2022 / Growing D2C brands"), ticks, logo heading, the Hook OS edge, the footer and page heros. Three years in business isn't a differentiator, and repeating it signals there's nothing stronger. | `grep` count: 7 | Use it once, in the footer. Replace the hero stat with a real outcome number. |
| M3 | Medium | Typography | Site-wide | 18 font sizes; 10–11px used about 120 times per page (labels, chips, tags). At 375, 10px all-caps with 0.14–0.18em tracking is hard to read. | Measured | Define a scale: 12 / 14 / 16 / 18 / 24 / 32 / 48 / 72 / display clamp. Floor small caps labels at 12px. |
| M4 | Medium | Typography | Display headings | `font-black` (900) requested but Bricolage is loaded at 700/800 only, so the browser shows 800. Not a visual bug today, but the code lies about the design. | `app/layout.tsx:16` | Load 900 or change the classes to `font-extrabold`. |
| M5 | Medium | Typography | Step numbers, FAQ numbers | `font-mono` has no loaded font, so it falls back to SF Mono or Menlo. It's the only system font on the page and reads as a code fragment. | `components/FitCheck.tsx:189`; `components/FAQ.tsx:36` | Use Jakarta with `tabular-nums`, or the serif italic used for numbers elsewhere (Gauge Method, Problem cards). Right now numbers appear in three styles. |
| M6 | Medium | Typography | H1 sizing | The hero H1 is `min(8.4rem,13vh)` / `min(9rem,14vh)`. On short laptop screens (1280×720) the headline shrinks with viewport *height*, and the absolutely-placed stickers drift relative to it (cause of H2). | `components/home/Hero.tsx:78` | Use a width-based `clamp()` and fit the fold by trimming the content beneath the headline instead. |
| M7 | Medium | Consistency | Buttons | 8 separate button implementations with heights from 32 to 56px. The TwoEngines link button, the 404 button and the mobile CTAs copy FitButton's look by hand and have already drifted (dot 32 vs 28 vs 40 vs 44px). | §3 | Extend `FitButton` / `GhostButton` with size variants and replace the copies. |
| M8 | Medium | Consistency | Section headers | 7 hand-built headers duplicate `SectionHead` with different H2 sizes (`3xl/5xl`, `4xl/6xl`, `4xl/6xl/7xl`, `5xl/7xl`) and eyebrow margins (`mb-3`/`mb-4`/`mb-5`). | §3 | Route every section through `SectionHead`, with a `size` prop and a `dark` / `onOrange` tone. |
| M9 | Medium | Consistency | Radius and shadow | 13 radii and about 20 bespoke shadows. Cards in the same row use different corner radii. | §3 | Three radii (12 / 20 / 28 / full) and three elevations, as tokens. |
| M10 | Medium | Design system | `@theme` tokens | The theme tokens are defined and never used (0 uses vs 570 hex literals). Changing the brand orange would mean editing 156 places. | §3 | Replace hex literals with `bg-ng-orange` etc. One find-and-replace per colour. |
| M11 | Medium | States | FAQ | Answers mount and unmount with no transition. `aria-controls` points at an element that doesn't exist while the item is closed. No visible focus (H10). | `components/FAQ.tsx:33,48` | Keep the panel in the DOM with `hidden`, and animate height. |
| M12 | Medium | Responsive | 768 (tablet) | Header shows the logo, region switch, CTA and hamburger but no nav pills, so the nav is a full-screen phone menu on a 768px screen. The top bar also shows "48 brands grown" (a sample figure) only from `sm` up. | 768 screenshots | Show the nav pills from `md` and fold the region switch into the menu. |
| M13 | Medium | Responsive | Hook OS loop at 375 | The centre readout uses 9–11px text inside a 120px circle, and the orange "Illustrative" label collides with the ring. | `components/hookos/Loop.tsx:125`; 375 screenshot | Hide the centre detail below `sm`, or move it under the ring. |
| M14 | Medium | A11y | Hook OS stations tablist | `role="tablist"` without arrow-key navigation or roving `tabIndex`. (The media-buying case tabs implement this correctly.) | `components/hookos/Loop.tsx:129` | Reuse the `Cases.tsx` keyboard handler. |
| M15 | Medium | A11y | 404 page | The skip link targets `#main`, but the 404 has no `#main`, and it has no header or footer. The only way out is one button. | Measured: missing `#main` target | Wrap it in `SiteShell` (header and footer) and give it `id="main"`. Add links to the two service pages. |
| M16 | Medium | A11y | Privacy modal | The title is an `<h3>` with no `<h2>` in the dialog. "COMPLIANCE" is typed in caps rather than styled. The close button hover uses Tailwind `stone-200`, a colour outside the palette. The email is `privacy@…` while the rest of the site uses `hello@…`. | `components/PrivacyModal.tsx:32,41,63` | Make it `<h2>`, use the palette, confirm which inbox is monitored. |
| M17 | Medium | States | Modals | `animate-in fade-in` / `slide-in-from-bottom` classes do nothing, because `tw-animate-css` isn't installed. The modal and cookie banner just appear instantly. | `components/PrivacyModal.tsx:17`; `components/CookieBanner.tsx:57` | Install the plugin or use a GSAP or CSS transition. |
| M18 | Medium | Content | Spend thresholds disagree | The leak test offers "Under ₹5 lakh", the gauge says ₹5–8L is "with a 90-day plan", and the hero says "₹8 lakh+". On Global, the leak test's lowest band "$50k and under" includes $50k, which the hero says qualifies. | `components/home/LeakTest.tsx:16`; `components/FitSection.tsx:32` | One source for the bands in `content.ts`, used by all three. |
| M19 | Medium | Navigation | "Retention" hero sticker | "Ads" and "Creative" go to service pages; "Retention" scrolls to the Gauge Method section. Same-looking pills, different behaviour. | `components/home/Hero.tsx:14` | Either all three go to pages (and build a retention page), or make them non-interactive labels. |
| M20 | Medium | Motion | Splash screen | About 2.3s branded curtain on the first visit to the home page, with the page scroll-locked. Paid-traffic visitors see nothing readable for over a second. | `components/SplashScreen.tsx` | Cut it to about 0.8s, or show it only on direct visits (not `utm_*` / ad traffic). Never lock scroll. |
| M21 | Medium | Motion | Volume of motion | Most sections animate on scroll: card fans, elastic needles, bouncing hooks, tilting cards, blur-ins, pinned scroll. With everything moving, nothing stands out. | Code review | Keep 3 signature moments (hero entrance, Ten Leaks pin, leak-test hook drop). Make the rest a simple fade-up or nothing. |
| M22 | Medium | Content | Copy density | The Ten Leaks intro is a 70-word paragraph beside a 4-line heading. The Gauge Method cards each carry a headline, a paragraph and two definition rows. The site reads like a pitch deck pasted into a page. | Screenshots | Halve the body copy per section. Lead with the number, not the paragraph. |
| L1 | Low | States | Mobile menu button | The icon stays a hamburger while the menu is open (the menu covers it with its own close button, so this only shows during the clip-path animation). Its tap target is 38px. | `components/Header.tsx:110` | Swap to `X` when open, and give it `w-11 h-11`. |
| L2 | Low | Consistency | Footer | Instagram and LinkedIn render as greyed-out text (`/40` opacity), visibly broken links. © year is hard-coded "2026". | `lib/content.ts:268`; `components/Footer.tsx:103` | Hide socials until set; `new Date().getFullYear()`. |
| L3 | Low | States | Footer "Back to top" | Calls `window.scrollTo({behavior:"smooth"})` while Lenis is controlling the scroll. The two can fight and make the scroll jerky. | `components/Footer.tsx:116` | Make it an `<a href="#top">` so `SmoothScroll` handles it like every other anchor. |
| L4 | Low | States | Media tiles | `<video preload="none" autoPlay>` has no poster fallback or loading state when the source is slow. Images have no blur placeholder. | `components/Media.tsx` | Add `placeholder="blur"` for local images and a poster for every video. |
| L5 | Low | States | Cookie banner | The dismiss "X" is a 14px icon with no padding, about a 14px tap target. "Accept" turns orange on hover (brand colour used for a state). | `components/CookieBanner.tsx` | 44px hit area; keep hover within the charcoal range. |
| L6 | Low | Consistency | Calculator loss colours | The negative result uses `#FF6B6B` and the verdict uses `#FF8A80`: two new reds, neither in the palette, and very close to the brand orange in meaning. | `components/home/Calculator.tsx:141,156` | One `ng-loss` token, distinct from the brand orange. |
| L7 | Low | Content | 404 copy | "ERROR · 404 // OFF THE LINE" mixes three label styles in one line. | `app/not-found.tsx` | One eyebrow in the house style. |

---

## 5. Notes by category

### 5.1 Visual hierarchy and layout
- **The 3-second test passes on copy and fails on clarity.** "Your growth isn't stuck. It's leaking." plus the sub-line about spend makes the audience and promise clear. But the loops cut through the text (H1), and the first proof row is "Since 2022 / $11M / 31 / Backed by ISB", where two of the three numbers are samples and one is just a founding year.
- **Above the fold** at 1280×800 holds the eyebrow, H1, paragraph and both CTAs, which is good. At 375 the CTAs sit at about y=360 and the sticky CTA appears after 700px, which is fine.
- **Grid.** Mostly a 12-column grid inside `max-w-7xl`, but the containers drift: `max-w-6xl` (Guarantee, What ships, In/At cost), `5xl` (Report) and `4xl` (FAQ). The left edge of the text moves as you scroll, most noticeably FAQ → footer.
- **Section rhythm.** Cream, off-white, charcoal and orange sections alternate without a pattern. Two charcoal sections sit almost back to back (Guarantee → Fit → Leak test), and cream to off-white changes are so subtle (`#FCF5CD` vs `#FFFDF2`) they look like a rendering glitch rather than a deliberate break.

### 5.2 Typography
- **The three-family system is a good choice.** Line heights are sensible (body 1.5–1.63, display 0.85–0.92). The problems are the size sprawl (M3), the weight mismatch (M4) and the stray monospace (M5).
- **Line length.** Body copy is capped at `max-w-2xl` (about 75 characters at 18px). OK.
- **Font loading.** All three fonts come from `next/font` with `display: swap`, self-hosted and preloaded, so layout shift risk is low. The hero text starts at `opacity:0` and is revealed by GSAP, so slow JavaScript means a blank hero. With JS disabled the `<noscript>` override fixes it, but with JS that is slow or fails, it doesn't.

### 5.3 Colour and contrast
These are the AA failures I measured. Each distinct pairing is listed once, worst ratio first.

| Ratio | Needs | Text / background | Size | Example |
|---|---|---|---|---|
| 2.62 | 4.5 | `#FFDDC6` (cream 82%) on `#FF4B00` | 14px | Ten Leaks card body |
| 3.05 | 4.5 | `#FF4B00` on `#FCF5CD` | 11–20px | Eyebrows, media table "After" values, 404 label |
| 3.29 | 4.5 | `#FF4B00` on `#FFFDF2` | 11–20px | Eyebrows, "Engine 01 · Scale", "Pick a time", step numbers |
| 3.29 | 4.5 | `#FFFDF2` on `#FF4B00` | 11–18px | Fit card list, sticker, category chips, Measure card |
| 3.36 | 4.5 | `#FFFFFF` on `#FF4B00` | 12px bold | Orange `FitButton` label |
| 3.58 | 4.5 | `#8C8579` on `#FFFDF2` | 16–18px | Logo names |
| 4.16 | 4.5 | `#FFFDF2` on `#E04200` | 14–16px | Media "Structure" rows |
| 4.33 | 4.5 | `#4A455E` on `#B9A6FF` | 14px | Lilac Ten Leaks card body |

Colour meaning is also overloaded. Orange means "brand", "primary button", "highlighted word", "good" (the Scale verdict, the Fit zone) and, nearly, "bad" (the loss reds sit right next to it). Links in body copy have no single style: some are underlined orange, some underlined charcoal, some plain bold.

### 5.4 Spacing and consistency
- **Section padding** is consistent (`py-24 sm:py-32`) except LogoRows (`py-20 sm:py-28`), TenLeaks (`py-20 sm:py-24`) and FAQ (`py-24 sm:py-36`).
- **Gutters** are consistent (`px-6 sm:px-10`).
- **Card padding** varies: `p-5`, `p-6`, `p-7 sm:p-8`, `p-7 sm:p-9`, `p-7 sm:p-10`, `p-6 sm:p-10`.

Component drift is covered in §3 and findings M7–M9.

### 5.5 Non-functional and missing states

| Element | default | hover | focus | active | disabled | loading | error | success | empty |
|---|---|---|---|---|---|---|---|---|---|
| FitButton / GhostButton | ✓ | ✓ | browser default | – | n/a | n/a | n/a | n/a | n/a |
| Hero stickers | ✓ | ✓ | **none** | – | | | | | |
| Region switch | ✓ | ✓ | browser default | ✓ (pressed) | | | | | |
| Booking (Cal.com) | **empty** | | | | | **none** (embed loads into blank space) | **none** | tracked only, no on-page confirmation | **placeholder card** |
| Leak test options | ✓ | ✓ | ✓ | selected ✓ | | | | ✓ diagnosis | |
| Leak test flow | | | **focus lost** (H9) | | | | | | |
| Calculator inputs | ✓ | – | ✓ ring | | | | **none** (H13) | | |
| FAQ | ✓ | ✓ | **none** | ✓ | | | | | |
| Video tiles | poster | blur siblings | browser default | | | **none** | **none** | | text-only fallback |
| Mobile menu | ✓ opens, focus trap ✓, Esc ✓, scroll lock ✓ | | | | | | | | |
| Footer socials | **greyed, not links** | | | | | | | | |

- No `href="#"` or empty links were found, and every in-page `#` link resolves to a target, except `#main` on the 404 page.
- No `<img>` is missing `alt`.
- Missing routes: no error boundary (`error.tsx`) and no `loading.tsx`. A runtime error shows Next's default error screen.

### 5.6 Responsiveness
- **No horizontal scroll** at any of the four widths. `body { overflow-x: hidden }` hides most of the decorative bleed, and none of the elements I measured escaped it.
- **Swipe rows** (Ten Leaks, Proof, Findings, Process, Testimonials) work and show a "Swipe →" hint.
- **Hover-only interactions that fail on touch:**
  - the Ten Leaks "answer panel" colour flip;
  - the testimonial row blur-on-hover;
  - TwoEngines cursor tilt;
  - marquee pause;
  - SpinBadge speed-up.

  None of them block content, but the Ten Leaks flip is a reveal of the answer that touch users never see as intended.

### 5.7 Motion and interaction
- `prefers-reduced-motion` is respected by:
  - the CSS animations (the global `*` override);
  - every GSAP effect, through `prefersReducedMotion()`;
  - the splash, which is skipped.

  That's above average. The problems are volume (M21), endless loops with no pause control (H15) and the splash duration (M20).
- **Micro-interactions missing where feedback matters:**
  - No confirmation after a calculator change beyond the number updating.
  - No "copied" or "sent" state anywhere.
  - Picking a Global/India region re-renders prices with no transition, so the page just jumps.

### 5.8 Accessibility (UI-facing)
**Good:**
- skip link;
- `aria-pressed` on toggles;
- focus-trapped modals that return focus on close;
- `aria-live` on the quiz and calculator output;
- proper tab panels on media cases;
- `sr-only` "Not included" prefixes.

**Problems:**
- contrast (§5.3);
- missing focus rings (H10, H11);
- quiz focus loss (H9);
- the Hook OS tablist (M14);
- an H3 for every case titled "[Client name]";
- the 404 skip link (M15).

Heading order is otherwise correct: one H1, then H2 sections, then H3 cards.

### 5.9 Content and visual storytelling
- **The copy itself is strong:** specific, numerate, written in the founder's voice ("Meta says 4x. Shopify disagrees."). The Ten Leaks quotes and the "What's in / at cost" list are the best content on the site.
- **Imagery is the weakest layer.** Every photo is Unsplash stock (hero ads, Hook OS work grid, testimonial faces, founder video, case charts). Every graphic is a brand-shape illustration. **Nothing shows actual work** in an agency site whose product *is* the work.
- **No people.** No founder, no team, no named Growth Lead, even though "named Growth Lead in the contract" is a selling point.
- **Social proof** is ISB backing (repeated about 6 times) plus sample stats. ISB is a genuine trust signal, but it's carrying the whole page.

---

## 6. What the site lacks compared with best-in-class growth agencies

1. **Real case studies with their own pages.** A client name, logo, founder quote, before/after numbers, the creative that did it and a date range. Best-in-class agencies lead with 2–3 deep cases, not 3 cards plus 3 tabs of templates.
2. **Real creative.** A reel wall of actual ads made, with performance notes. Hook OS especially: "Made by Hook OS. Bought with real money" currently shows stock photos.
3. **People.** Founder bio and photo, team grid, who the Growth Lead is. Buyers hire people.
4. **A pricing signal.** Even "engagements start at ₹X / $Y a month" removes the biggest unknown for a founder. The site lists what's included but never says what it costs.
5. **A booking flow that works,** with a qualification step and an on-page confirmation, plus an alternative for people not ready to book (newsletter, the leak-test report by email).
6. **A downloadable proof asset.** The "sample P&L report" is mentioned in the booking steps but never offered. Gate it as a lead magnet.
7. **A retention page.** Retention is one of the three hero pills and one of the four method stages, but it has no page.
8. **Social links and off-site proof.** Instagram and LinkedIn are empty. Clutch, Google or partner badges (Meta Business Partner, Shopify Partner) are missing.
9. **Error and loading routes:** `error.tsx`, `loading.tsx`, and a 404 inside the site shell.
10. **A design-system foundation:**
    - use the `@theme` tokens;
    - define the type, radius, shadow and spacing scales;
    - one Button component, one Card component, one SectionHead.

    Today the site is about 570 hand-set hex values and about 20 hand-set shadows. That's why it drifts.

---

## 7. Suggested order of work

1. **Before any traffic:** C1–C6. Configure booking. Remove or replace every placeholder and stock face. Set `SHOW_EMPTY_SLOTS = false`.
2. **Week 1:**
   - contrast token (H3–H6);
   - global focus ring (H10, H11);
   - hero loop and sticker collisions (H1, H2);
   - donut fix (H7);
   - quiz focus (H9);
   - calculator validation (H13);
   - tap targets (H12).
3. **Week 2:**
   - tokens and component consolidation (M7–M10);
   - type scale (M3–M5);
   - cut the home page to about 9 sections (M1, M2, M21, M22).
4. **Then:** the missing pieces in §6, starting with real case studies and the people section.
