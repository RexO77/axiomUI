# Design languages for three more site genres

This file covers commerce, content and portfolio sites as they stand in December 2026. Each genre gets three or four distinct languages, the fit signals for each, exemplars to study, concrete values, signature moves, and how an agent's imitation fails.

## How to read this

- **Observed** means I saw it myself: in a site's shipped CSS (font-face declarations, the most frequent declared values, custom properties), in the page content, or in a primary source. Frequency counts come from a script that downloaded each page's HTML and linked stylesheets on 9 December 2026 and tallied declarations. A frequent value is a strong signal of the house style. It does not prove what the value applies to.
- **Recommended** is my judgment: a value or rule to adopt, worked out from the observations.
- Paid typefaces are named because that is what the exemplar ships. Each has a free alternative. Free means an OFL or similar licence, or a face that ships with the operating system. Free alternatives are approximate matches, recommended rather than observed equivalents.
- Some sites refused automated fetches: SSENSE, Etsy, eBay, Arket, COS, Mr Porter, Fishwife, the NYT and Locomotive. Others rendered nothing without JavaScript: Airbnb and Amazon. I give no values for them. Where they are still worth studying, the entry says so and limits itself to what primary sources confirm.

---

## 1. Commerce and storefronts

### The market in late 2026

- **Observed.** Shopify's flagship theme is now Horizon, a block-based theme with ten industry presets. Version 3.3.1 shipped on 10 February 2026. Most agent-built storefronts converge on its defaults: a full-bleed hero, a three- or four-up product row, and pill buttons. [Shopify Summer '25 Edition](https://www.shopify.com/news/summer-25-edition-design) · [Horizon preset page](https://themes.shopify.com/themes/horizon/presets/horizon)
- **Observed.** On 24 March 2026 Shopify said millions of merchants could sell through AI assistant channels via "Agentic Storefronts". The channel is on by default for eligible stores. Digital Commerce 360 reports that after March 2026 changes, purchase completes on the merchant's own store, in an in-app browser or a new tab. [Shopify](https://shopify.com/news/agentic-commerce-momentum) · Digital Commerce 360, 17 March 2026
- **Recommended.** A growing share of buyers will land cold on a product page, skipping the homepage. Treat the product page as the front door. It has to carry the brand, the trust signals and the total cost on its own.
- **Observed (Baymard, updated 18 March 2026, 30,000+ hand-scored product page elements across 155+ sites).** 52% of desktop sites, 62% of mobile sites and 64% of apps rate "mediocre or worse" on product page UX. On product pages, 57% of sites don't use buttons for size selection, 67% don't show an estimated total cost near the buy section, 44% don't link the return policy, and 81% don't show unit price for multi-quantity products. [Baymard product page](https://baymard.com/blog/current-state-ecommerce-product-page-ux)
- **Observed (Baymard product lists, updated 9 September 2025).** 80% of sites show fewer than three thumbnails per list item, 51% lack all five essential filters (price, rating, color, size, brand), 69% lack all four essential sorts (price, rating, best-selling, newest), and 42% list each color variant as a separate item. [Baymard product list](https://baymard.com/research-articles/current-state-product-list-and-filtering)

### 1.1 Apothecary gallery

**Idea.** The store reads as a quiet, well-lit shop: small type, square edges, warm neutrals, and photography of the product as an object. The brand's restraint is the luxury signal.

**Fit signals**
- Audience: considered buyers of premium consumables or apparel (fragrance, skincare, homeware, fashion) who browse before buying.
- Frequency: occasional visits, a few times a year, plus replenishment.
- Density: low on brand pages, medium on product pages, which carry long ingredient and usage copy.
- Trust stakes: medium. The price is high but the purchase is reversible. Trust comes from craft and consistency, not badges.
- Personality: restrained, literate, adult.
- What reveals it: a brief that mentions "ritual", "ingredients", "considered" or "boutique", or that names flagship stores. Photography already shot on seamless neutral backgrounds. Average order value over about $60. A catalogue of tens to a few hundred SKUs, not thousands.

**Exemplars**
- [aesop.com](https://www.aesop.com/). Study how small the type is, the text-only category bar, and how long-form copy sits beside product photography. Observed: Suisse Intl paired with Zapf Humanist (a flared, Optima-like face) for display. The most frequent sizes are 0.875rem (78 declarations) and 0.75rem (60). `border-radius: 0` appears 67 times. Background transitions run `.3s ease-out` and the layout max-width is 75rem. In a screenshot of an Aesop page, the header was a single row of plain-text category links above a photographic panel.
- [lelabofragrances.com](https://www.lelabofragrances.com/). Study the label typography carried onto the screen. Observed: Magda and Bell Gothic Std (the phone-directory face) with Helvetica. 14px dominates (130 declarations). Letter-spacing is 0.02em (35). Radius is 3px or 0, and the near-whites are `#f6f8f6` and `#f7f7f5`.
- [byredo.com](https://www.byredo.com/). Study how a custom stencil display face carries the brand while everything else stays neutral. Observed: byredoSans with byredoStencil, sizes mostly 0.75rem and 0.875rem, 28 square-corner declarations, and 0.15s transitions on Tailwind's default curve `cubic-bezier(.4,0,.2,1)`.
- [glossier.com](https://www.glossier.com/). Study the softer, friendlier variant: one family (Apercu plus Apercu Mono), radius 0 throughout (29 declarations), and `opacity .4s ease-in-out` fades. Observed.
- SSENSE (ssense.com) is the monochrome multi-brand version of this language. It refused automated fetches, so I give no values. Study it by eye for its type-only product grid.

**Values**
- Type (observed): a neo-grotesk for UI plus one characterful display face, used sparingly. Recommended free alternatives: Instrument Sans or Inter Tight for Suisse Intl; Marcellus for the flared humanist display; IBM Plex Sans Condensed for the directory-listing feel of Bell Gothic.
- Base size: 14px UI and body, 12px for labels and price meta (observed on Aesop and Le Labo). Recommended: 16px for long product copy on mobile only.
- Scale: recommended ratio 1.25, capped at about 32px for product names. Display sizes appear only in campaign blocks.
- Line height: 1.5 to 1.6 for copy (observed on Aesop). Recommended: 1.1 to 1.2 for display.
- Density (recommended): 40px buttons and inputs, 24px gutters at 1440px, a product grid of 3 columns on desktop and 2 on mobile, and at least 96px between page sections.
- Radius: 0 on surfaces and buttons (observed on Aesop, Byredo and Glossier). 50% appears only on swatches and icon buttons (Aesop: 59 declarations).
- Borders vs shadows (recommended): 1px hairlines in a warm grey, no elevation shadows. The only shadow belongs to the cart drawer scrim.
- Color: warm off-white ground, near-black text and no accent hue (observed on Le Labo: `#333`, `#f7f7f5`). Recommended: under 2% of pixels are anything other than ground, ink and photography. Sale states use ink, not red.
- Imagery: the product as object on a seamless ground, at one consistent focal length and light direction, plus environmental shots in flagship interiors. Recommended aspect: 4:5 for product tiles.
- Motion: background and color transitions of 0.15 to 0.3s, ease-out (observed). Image swaps cross-fade at 300 to 400ms. Recommended: product images never zoom on hover, nothing parallaxes, and the add-to-cart confirmation is a text change, not a bounce.

**Signature moves**
1. A text-only category bar in the body size, with no icons and no mega-menu imagery.
2. Long, literate product copy (ingredients, usage, provenance) set at 14px beside the image.
3. Square corners everywhere, with circles reserved for swatches.
4. A single-hue page where photography supplies all the color.

**When an agent fakes it**
- The sloppy version: the default theme in beige. Keeping the default pill buttons (Graza and Olipop show how far that radius goes: 9999px and 3.125rem). Adding a serif display face at 64px on every section and a "Shop now" hero CTA. Hover-zoom on product cards. A trust-badge row ("Free shipping · Cruelty free · Vegan").
- Detection in code: `rounded-full` or a radius of 24px or more on buttons, `hover:scale-105` on product images, more than two families loaded, or a `text-5xl` and up appearing more than once per page.
- Detection in a screenshot: a blurred grid shows colored blocks besides the photography. The page shows an icon row or a review-star strip above the fold.

### 1.2 Packaging-loud CPG

**Idea.** The website is the package: oversized display type, saturated brand colors, jokes in the product names, and one hard graphic device repeated everywhere.

**Fit signals**
- Audience: impulse and repeat buyers of low-to-mid price consumables (drinks, snacks, pantry, personal care), often arriving from social.
- Frequency: first visit from an ad or post, then subscription or reorder.
- Density: low. Three to twelve SKUs.
- Trust stakes: low per order. Trust comes from personality and social proof.
- Personality: funny, confident, physical.
- What reveals it: a brief that talks about flavors, variants, "drops" or subscriptions. A packaging system with one color per variant. Fewer than 20 SKUs. Paid social as the main channel.

**Exemplars**
- [graza.co](https://www.graza.co/). Study product naming that is both joke and function: "Drizzle", "Sizzle" and "Frizzle", each paired with a plain label (Finishing, Cooking, High Heat Cooking) and a one-word descriptor (Punchy, Mellow, Neutral). Observed in page content. Observed CSS: Apercu body, GT Alpina Typewriter and ITC Garamond Condensed headings. `line-height: 1` appears 34 times, with 0.9 and 0.8 also present. Display tracking is about -0.03em (-1.44px, -2.16px, -3.6px). Pills use 9999px. The olive is `#3c422e` and the cream `#f6e6d9`. Easing is easeOutCubic `cubic-bezier(.215,.61,.355,1)`.
- [drinkolipop.com](https://drinkolipop.com/). Study the per-flavor theming and the hard offset shadow. Observed: Ano with WindsorEF. Weight 700 appears 151 times and 900 33 times. The dominant radius is 3.125rem. The shadow is `box-shadow: 4px 4px 0 0 var(--flavor-color-200, #ffdbd9)`, so each flavor recolors its own shadow. Deep green `#14433d` sits on cream `#fff7e5`, and one overshoot curve, `cubic-bezier(.9,-.1,.2,1.24)`, is reserved for a single interaction.
- [liquiddeath.com](https://liquiddeath.com/). Study a joke carried all the way into motion. Observed: Acumin Pro, SuperClarendon, a display face named Splash and a script face. Weight 700 appears 82 times and `line-height: 100%` 53 times. Radius is mostly 0 or 2px. A keyframe named `meltEnter` runs for 2s.

**Values**
- Type: one loud display face (soft serif, slab, or condensed grotesk) plus one plain sans. Recommended free alternatives: Fraunces (SOFT and WONK axes) for Windsor or Cooper-style softness; Zilla Slab for SuperClarendon; Archivo, whose width axis runs 62 to 125, for Acumin; DM Sans for Apercu; Courier Prime for GT Alpina Typewriter.
- Base size: 16px body, 18px on product cards (Olipop's most frequent sizes are 16px, 14px and 18px, observed).
- Scale: recommended ratio 1.5 or more, with display at 72 to 160px on desktop.
- Line height: 0.8 to 1.0 for display (observed on Graza and Liquid Death), 1.4 to 1.5 for body.
- Density (recommended): 48 to 56px buttons. Generous padding inside cards, at least 24px. Few elements per viewport.
- Radius: commit to one extreme. Either full pills (Graza 9999px, Olipop 50px) or near-square (Liquid Death 0 to 2px). Never 8 to 12px.
- Borders vs shadows: hard offset shadows with zero blur in a brand tint, or 2px solid ink borders. Never soft blurred elevation.
- Color: two or three saturated brand hues plus cream or off-white ground. One hue per variant, assigned through a variable (observed on Olipop). Recommended: accent fills 20 to 40% of the viewport. This is the one language where color is the surface.
- Imagery: packshots cut out on flat color, props, hands, and food in use. Illustrated stickers and badges with real wit.
- Motion: 0.25s ease-in-out is the workhorse (observed on Olipop, 31 declarations). One overshoot or signature keyframe per site (observed on Olipop and Liquid Death). Recommended: marquee tickers at no more than 40px/s, never under body copy. The signature animation plays once, not on loop.

**Signature moves**
1. Product names that are jokes, always paired with a plain functional label.
2. One graphic device repeated everywhere, such as Olipop's flavor-colored hard shadow.
3. Display type set solid or negative-leaded (`line-height` 0.8 to 1.0) and tracked tight.
4. Variant color that recolors the whole product page.

**When an agent fakes it**
- The sloppy version: "fun" that is only color. A purple-to-pink gradient, emoji in headings, Comic-adjacent rounded type at body size, a generic "Bold flavors. Zero guilt." headline, and soft `shadow-lg` cards. Variant pages all share one color.
- Detection in code: `bg-gradient-to-*` on hero sections, blurred box-shadows (`shadow-md`, `shadow-xl`), no per-variant color variable, display `line-height` of 1.1 or more, emoji characters in `h1`/`h2`.
- Detection in a screenshot: swap the logo for a competitor's and the page still works. The copy has no product-specific joke.

### 1.3 Spec-sheet object

**Idea.** One hero product, presented like an engineering drawing and a love letter at once. Precise numerals, monospace or pixel accents, grids that scale with the viewport, and specs as a feature.

**Fit signals**
- Audience: enthusiasts researching a single considered purchase (hardware, instruments, consoles, vehicles, tools) who read every spec.
- Frequency: many visits before one purchase, then support visits.
- Density: high in the spec section, low in the story section.
- Trust stakes: high. $200 to $80,000 purchases, preorders, and long waits.
- Personality: precise, nerdy, proud.
- What reveals it: one to five SKUs, a hardware or firmware product, a brief that lists dimensions or ports, a "preorder" or "ships in" state, a developer or support section.

**Exemplars**
- [teenage.engineering/products/op-1](https://teenage.engineering/products/op-1). Study the lowercase brand-voice headlines ("the beauty of evolution."), the all-caps list of roughly 100 features with no descriptions, and spec lines with units inline ("24 h battery life"). Observed in page content. Observed CSS: custom Univers-derived faces (`te-20`, `te-40`) at weight 300 (the most common, 12 declarations). Tile radius scales with viewport width: `calc(.0255102 * var(--client-width))` on large screens and 0 on others. Transitions are `transform .25s, opacity .15s`.
- [analogue.co/3d](https://www.analogue.co/3d). Study the section order: hero with "Buy now" and a "Ships now" tag, features, reviews, connectivity diagram, technical specification as grouped bullet lists, then numbered footnotes. Observed in page content. Observed CSS: Circular XX, neueBit (a pixel face) and Unica Mono. Nearly every size is a viewport clamp such as `clamp(10px,1.02vw,100px)`, so the page scales like a poster. Transitions run 0.15 to 0.3s.
- [nothing.tech](https://nothing.tech/). Study the dot-matrix display face used as a product-native element. Observed: Ndot, NType82, Geist and Geist Mono. Grayscale tokens carry everything, with accents limited to red `rgb(200 16 46)` and yellow `rgb(255 199 0)`. Radius is 0.5rem or 999px, and the default transition is 0.15s on `cubic-bezier(.4,0,.2,1)`.
- [play.date](https://play.date/). Study brand color in display-p3 with an sRGB fallback, and skeuomorphic buttons. Observed: Roobert. `--brand-yellow: #ffc833`, with `color(display-p3 1 0.784 0.2)` declared as well. Button shadows layer an inset top highlight, a bottom inner shadow and an underlight, each labelled in CSS comments. Radius is 1em.
- [apple.com/airpods-pro](https://www.apple.com/airpods-pro/). Study per-size tracking and a single motion curve. Observed: SF Pro with a 17px base (the most frequent size, 80 declarations). Letter-spacing is tuned per size (`-0.022em`, `-0.016em`, `.011em`…). `cubic-bezier(0.4, 0, 0.6, 1)` appears 238 times and 320ms is the most common transition duration.

**Values**
- Type: a neutral or engineered sans plus a monospace, pixel or dot-matrix accent for numerals and labels. Recommended free alternatives: IBM Plex Sans and Plex Mono for the Univers-like engineering voice; Figtree for Circular; Geist and Geist Mono (OFL) for Nothing's UI layer; Doto (OFL dot-matrix) or Departure Mono (OFL pixel) for the accent.
- Base size: 15 to 17px (Apple's 17px, observed). Spec rows at 13 to 14px in mono.
- Scale: recommended 1.25 for UI and a separate display tier at 8 to 10vw for the product name. Alternatively, scale everything with the viewport the way Analogue and Teenage Engineering do (observed).
- Line height: 1.0 to 1.1 for display (Nothing: `line-height: 1` appears 30 times, observed). 1.35 to 1.5 for body.
- Density (recommended): spec tables with 40px rows, a 1px rule between rows, label column 30 to 40%, values right-aligned in tabular numerals. Story sections take one idea per viewport.
- Radius: either square, or radius proportional to the viewport (Teenage Engineering, observed). Pills only for the buy button.
- Borders vs shadows: hairline rules for specs. Shadows only where they model a physical object (Playdate's buttons).
- Color: grayscale plus one or two signal colors taken from the product itself, such as Nothing's red or Playdate's yellow. Recommended: under 5% accent, on the buy button, state tags ("Ships now"), and one diagram highlight. Use display-p3 where the product color depends on it.
- Imagery: studio renders on true black or white, exploded views, port close-ups, real-scale photos with hands, and OS screenshots in their own frames.
- Motion: one curve for the whole site (Apple's `cubic-bezier(0.4,0,0.6,1)`, observed). 150 to 320ms for UI. Recommended: scroll-linked sequences only for the hero rotation, finished within one screen height. Specs, price and buy never animate in.

**Signature moves**
1. Spec lines with units inline and numerals in mono or tabular figures, grouped under plain subheads, with footnotes numbered and actually present (Analogue).
2. A display or pixel face derived from the product's own screen or label.
3. Layout and radius that scale proportionally with the viewport, like a drawing.
4. A buy or preorder action repeated after every major section, with a shipping-state tag beside it.

**When an agent fakes it**
- The sloppy version: a dark-mode SaaS landing page with a product photo. A glowing gradient orb behind the render. A three-up icon "feature grid" ("Powerful. Fast. Beautiful."). Specs collapsed into an accordion. A mono font used for paragraphs.
- Detection in code: `backdrop-blur` and `bg-gradient-radial` around the product, numerals without `font-variant-numeric: tabular-nums`, `<details>` wrapping the spec table, more than 30% of text nodes in the mono family.
- Detection in a screenshot: you cannot find the product's weight and dimensions within two scrolls of the spec heading. The headline would fit any product.

### 1.4 Trust-dense marketplace

**Idea.** Many sellers, one interface. Strict, repeatable listing cards that put price, rating with count, and seller standing in the same place every time, while the brand stays in the chrome and gets out of the inventory's way.

**Fit signals**
- Audience: comparison shoppers across many sellers (travel, resale, handmade, wholesale, crowdfunding).
- Frequency: high. Weekly or daily browsing, saved searches, alerts.
- Density: high. 12 to 60 results per view, with filters.
- Trust stakes: high, because the buyer is trusting a stranger. Trust is the product.
- Personality: neutral, warm at most. The listings provide the variety.
- What reveals it: a seller or host role in the data model, user-generated photos, reviews tied to transactions, payouts, search with facets, more than 1,000 listings.

**Exemplars**
- [airbnb.com](https://www.airbnb.com/). It renders nothing without JavaScript, so I have no CSS values. Primary sources: Cereal is a single custom family made with Dalton Maag, used across app, web and print. [airbnb.design](https://airbnb.design/cereal/introduction) Guest Favorites are selected from ratings, reviews and reliability data. Current criteria include at least 5 reviews, ratings above 4.9, and host cancellations below 1% on average. A gold tier marks the top 1%, 5% or 10%. [Airbnb help](https://www.airbnb.com/help/article/3495) The May 2025 relaunch moved to dimensional, animated icons. [Bloomberg](https://www.bloomberg.com/news/articles/2025-06-13/apple-airbnb-ditch-flat-app-icons-for-new-3d-ui-design) · [It's Nice That](https://www.itsnicethat.com/articles/airbnb-app-redesign-140525) Study how a trust badge is defined by published, checkable criteria.
- [grailed.com](https://www.grailed.com/). Study resale density. Observed: Helvetica plus a mono face named Video. Sizes are mostly 14px and 12px. Radius is mostly 4px. Transitions are `border-color .15s ease-in-out`. The declared shadows are large and soft (`0 6px 22px #00000047`), which fits floating layers rather than cards.
- [faire.com](https://www.faire.com/). Study a wholesale marketplace's design-system discipline. Observed: Graphik, GT Standard and the GT Canon serif, all driven by "slate" typography and radius tokens (`--slate-typography-font-size-200`, `--slate-radius-component-default`).
- [kickstarter.com](https://www.kickstarter.com/). Study funding progress as the trust signal. Observed: Inter. The most frequent sizes are 1.6rem and 1.4rem, which would be 16px and 14px on the common 62.5% root (I did not confirm the root). Line height is mostly 2.4rem. The brand green is `#05ce78` with a deeper `#009e74`. Transitions are 100ms (22 declarations) and `300ms cubic-bezier(0.175, 0.885, 0.335, 1)`.
- Etsy and eBay refused automated fetches. Third-party sources disagree on whether Etsy sets body text in Guardian Egyptian or Graphik, so I state neither.

**Values**
- Type: one workhorse sans with a full weight range and tabular figures. A serif or mono accent is optional and stays out of listing cards. Recommended free alternatives: Figtree or Plus Jakarta Sans for Cereal-style friendly geometry; Public Sans or Inter for Graphik; Geist Mono for prices and IDs.
- Base size: 14px in cards and 16px on listing detail pages (recommended; 14px dominates on Grailed, observed).
- Scale: recommended ratio 1.2. Card titles 14 to 16px, detail titles 24 to 32px. Nothing larger outside marketing pages.
- Line height (recommended): 1.3 to 1.4 in cards, 1.5 in descriptions and reviews.
- Density (recommended): cards in 4 to 6 columns at 1440px and 2 on mobile, with 16 to 24px gutters. Every image in a grid shares one fixed aspect ratio. Allow two lines for titles before truncating. Filter rows are 36 to 40px. Show at least 3 thumbnails per list item; Baymard found 80% of sites don't.
- Radius (recommended): 8 to 12px on card images and 4 to 8px on controls, applied consistently. Grailed's 4px is the strict end (observed).
- Borders vs shadows (recommended): no borders or shadows on cards. Images and whitespace separate them. Shadows only on floating layers such as filter sheets, menus and map popovers.
- Color: neutral chrome plus one brand accent for primary actions and selected filters (Kickstarter green, observed). Recommended: semantic colors for availability (sold, booked, ending soon) must never reuse the brand accent.
- Imagery: user-generated photos normalized by fixed aspect and `object-fit: cover`, with a carousel inside each card for multiple photos.
- Motion: 100 to 150ms for hovers and filter toggles, 250 to 300ms for sheets and maps (Kickstarter, observed). Recommended: the save heart gets a single 200ms scale pulse. Results never animate in one by one.

**Signature moves**
1. A listing card that always carries rating with count ("4.92 (318)"), price with unit ("$184 night", "$12.50 / 100g"), and a seller-standing marker, in fixed positions.
2. Trust badges defined by published criteria and linked to them (Airbnb Guest Favorites).
3. Applied filters always visible as removable chips, with a result count on the apply button.
4. Total price, including fees, shown before checkout. Baymard found 67% of product pages don't show an estimated total.

**When an agent fakes it**
- The sloppy version: cards with a border, a shadow and a hover lift. Inconsistent image aspect ratios. Five stars without a count. "Verified" badges with no criteria behind them. Filters in a horizontal toolbar with no applied-filter overview (Baymard flags horizontal filter toolbars because they hide options). Prices without units or fees.
- Detection in code: `shadow-*` together with `border` on the card component; images without `aspect-ratio` or fixed dimensions; a rating component that takes `value` but not `count`; price rendered from a number without currency or unit formatting (`Intl.NumberFormat`); no `tabular-nums`.
- Detection in a screenshot: card heights vary in one row. Thin stars without a count. You cannot tell fees from price.

### Commerce failure modes, genre-wide

1. **Default-theme sameness.** The hero is a lifestyle photo, a two-word headline and "Shop now", followed by a four-up product row and a three-icon value-prop strip. Detection: replace the logo and nobody could tell which brand it is.
2. **Hover-zoom and hover-lift on product cards.** It makes the grid jitter during comparison and does nothing on touch. Detection: `hover:scale-*` or `transition-transform` on `img` inside list items.
3. **Variant selection by dropdown.** 57% of sites don't use buttons for size selection (Baymard, observed). Detection: `<select>` for size or color on a product page.
4. **No total cost or return policy near the buy button.** 67% and 44% respectively (Baymard, observed). Detection: the buy section contains price only.
5. **Free-shipping threshold only in a site-wide banner.** Baymard reports 32% get this wrong (search summary of the 2026 benchmark). Detection: the threshold string appears only in the header component.
6. **Unnormalized imagery.** Mixed backgrounds, focal lengths and aspect ratios in one grid. Detection: no `aspect-ratio` on the card image, or multiple ratios in one list.
7. **Fake urgency and fake trust.** Countdown timers that reset, "12 people are viewing", badge rows with no criteria. Detection: timers computed client-side from page load. Badges without links.
8. **Product page that needs the homepage.** Buyers now arrive cold from assistant channels (Shopify, observed), so a product page must stand alone. Detection: shipping, returns and brand story exist only on other pages.
9. **Weak structured data.** Recommended: product name, price, availability, variants and reviews should be in schema.org Product markup that matches the visible page, because assistant channels read it. Detection: no `application/ld+json` with `@type: Product`, or JSON-LD price that differs from the rendered price.

### Choosing a commerce language from a brief

1. **Count SKUs and sellers.** Multiple independent sellers means 1.4 Trust-dense marketplace. Stop.
2. **One to five hero SKUs with specs that matter to the buyer** (ports, dimensions, battery, materials tolerances): 1.3 Spec-sheet object.
3. **Under 20 SKUs, price under about $40, variants as flavors or colors, social-led acquisition:** 1.2 Packaging-loud.
4. **Premium consumables, apparel or homeware, AOV over about $60, photography already art-directed:** 1.1 Apothecary gallery.
5. **Tie-breakers.** If the packaging already exists, the site follows the packaging: loud packaging means 1.2, quiet packaging means 1.1. If nobody in the brief can supply photography, do not pick 1.1. It collapses into the default theme without great images. Choose 1.2 (illustration and flat color) or 1.3 (renders).
6. **Never mix** 1.2's pills and hard shadows with 1.1's square hairlines on one site.

---

## 2. Content: documentation, editorial, blogs and changelogs

### The market in late 2026

- **Observed.** Documentation platforms now build for machine readers as well as people. Mintlify ships a contextual menu with "Copy page" (copies the page as Markdown), a view-source option, and buttons that open the page in an assistant. Adding `.md` to a page URL returns Markdown, and `llms.txt` and `llms-full.txt` are generated automatically. [Mintlify contextual menu](https://www.mintlify.com/docs/ai/contextual-menu.md) · [Markdown export](https://www.mintlify.com/docs/ai/markdown-export)
- **Observed.** Fetching `docs.stripe.com/payments/accept-a-payment` with an automated client returned a Markdown index of variants rather than HTML. Each variant is a URL with its choices in the query string, e.g. `?payment-ui=checkout&ui=stripe-hosted` or `?payment-ui=mobile&platform=ios`.
- **Observed.** Developer-tool changelogs have split into two forms. Versioned release notes (Raycast `v2.15`, dated December 3, 2026, sectioned "✨ New / 💎 Improvements / 🐞 Fixes") and dated product essays (Linear, with no version numbers, and Vercel, grouped by date with author names and "Learn more").

### 2.1 Three-pane reference

**Idea.** Documentation as an instrument panel: persistent navigation on the left, prose and code in the middle, an on-page outline on the right, a 14 to 15px sans, and everything addressable by URL.

**Fit signals**
- Audience: developers or operators mid-task, usually arriving from search or a link deep into the tree.
- Frequency: daily during integration, then sporadic.
- Density: high. Code, tables, parameters, callouts.
- Trust stakes: high. A wrong snippet ships bugs. Trust comes from accuracy, versioning and dates.
- Personality: neutral, exact. Brand lives in the header and code theme.
- What reveals it: MDX or Markdown content folders, an API reference, multiple SDK languages, versioned releases, a `docs/` route, "Quickstart" or "Reference" in the brief.

**Exemplars**
- [docs.stripe.com](https://docs.stripe.com/payments). Study variant selection encoded in the URL, and the system font stack. Observed: the UI typeface variable resolves to `-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif` and the code face to `Menlo, Monaco, monospace`. 14px with 20px line height is frequent, and tab-line transitions run 150ms.
- [nextjs.org/docs](https://nextjs.org/docs). Study the sidebar density and code block chrome. Observed: Geist and Geist Mono. The most frequent sizes are 14px (31), 13px (20) and 16px (18). The most frequent line height is 20px. Radius is mostly 0.375rem. A 240px width and a 65ch max-width both appear among the declarations.
- [tailwindcss.com/docs](https://tailwindcss.com/docs/installation). Study the code-forward examples and the type pairing. Observed: Inter with IBM Plex Mono (plus Source and Ubuntu Mono for samples), with `text-sm` as the most used size token.
- [developer.mozilla.org](https://developer.mozilla.org/en-US/docs/Web/CSS/color). Study reference page anatomy (syntax, values, formal definition, browser compatibility). Observed: Inter, JetBrains Mono and Barlow Condensed SemiBold for the logo and display.
- [linear.app/docs](https://linear.app/docs). Study a product's own type system reused for docs. Observed tokens: `--font-regular: "Inter Variable"`. Text sizes are regular 0.9375rem at line height 1.6, small 0.875rem, and mini 0.8125rem. Titles run 1.0625, 1.25, 1.5 and 2rem. Weights are the variable-axis values 510, 590 and 680. Speeds are 0.1s (quick) and 0.25s (regular) on `cubic-bezier(.25,.46,.45,.94)`.

**Values**
- Type: one sans and one mono, both with tabular figures and clear l/1/I and 0/O distinctions. The system stack is a legitimate choice (Stripe, observed). Free options: Inter, Geist, IBM Plex Sans; JetBrains Mono, Geist Mono, IBM Plex Mono, Commit Mono.
- Base size: 15 to 16px for prose (Linear's 15px, observed). 13 to 14px for navigation, tables and code (Next.js, observed).
- Scale: recommended ratio 1.2, with h1 around 32px and h2 around 24px. Linear's title scale runs 17, 20, 24, 32px (observed).
- Line height: 1.6 for prose (Linear, observed). 1.4 to 1.5 for UI and code at 20px (Next.js and Stripe, observed).
- Density (recommended): left nav 240 to 280px, 30 to 32px rows, 12px horizontal padding. Content column 65 to 75ch (Next.js declares 65ch, observed). Right outline 200 to 240px, hidden under 1280px. Code blocks with 16px padding, 13 to 14px type and a header row for filename, language tabs and copy.
- Radius: 6px on code blocks, callouts and inputs (Next.js 0.375rem, observed). 4px on inline code.
- Borders vs shadows: 1px borders on code blocks and callouts. Shadows only on the search dialog and popovers.
- Color: neutral grays plus one accent for links, current nav item and focus. Recommended: semantic callout colors (note, warning, danger) are the only other hues, each a tinted background with a 1px border. Under 3% accent.
- Imagery: annotated screenshots at 1x and 2x with fixed dimensions, diagrams in SVG, no stock imagery.
- Motion: 100 to 150ms color transitions (Stripe 150ms, Linear 0.1s, observed). Recommended: the outline scrollspy moves without animation or within 100ms. Sidebar sections expand at 150 to 200ms. Code tab switches are instant. Search opens at 150ms. Nothing animates on scroll.

**Signature moves**
1. Every state in the URL: page anchors, selected language and selected variant (Stripe, observed).
2. Copy page as Markdown, `.md` endpoints and `llms.txt` (Mintlify, observed). Recommended rationale: readers increasingly paste docs into other tools, and a clean Markdown copy beats a scraped page.
3. Language and framework tabs that sync across every code block on the page and persist across pages.
4. "Last updated" dates and version selectors visible at the top of the page, not the footer.

**When an agent fakes it**
- The sloppy version: a marketing page with a sidebar glued on. 18px body with a 900px measure. Code blocks without filenames or copy buttons. Headings without anchor links. An outline that doesn't track scroll. Gradient hero on the docs index. Emoji callouts.
- Detection in code: headings without `id`, `scroll-margin-top` missing (anchors land under the sticky header), code blocks with no `data-language`, a content `max-width` above 80ch, tabs whose state lives only in component state.
- Detection in a screenshot: the sidebar's current item is not visibly marked. Code tabs reset when you scroll to the next block.

### 2.2 Magazine longform

**Idea.** An editorial publication on screen: a text serif for reading, a contrasting display face, a narrow measure, strong section identity, and art direction per story.

**Fit signals**
- Audience: readers with time who choose to read 2,000 to 10,000 words.
- Frequency: weekly or per issue. Visitors arrive via newsletter or social link.
- Density: low per screen, high per page.
- Trust stakes: medium to high. Credibility is the product.
- Personality: authoritative, curious, literate.
- What reveals it: issues, sections or departments, bylines and illustrators in the content model, a print counterpart, a newsletter as the main distribution channel.

**Exemplars**
- [asteriskmag.com](https://asteriskmag.com/). Study the size system and measure. Observed tokens: `--size-base: 18px`, `--maxwidth-text: 750px` (60vw and 50vw at other breakpoints), and `--maxwidth-body: 1380px`. Families are Noe Text and Noe Standard for serif display and Atlas Grotesk for sans. Transitions run 0.2s ease-in-out, and no border-radius declarations were found.
- [worksinprogress.co](https://worksinprogress.co/). Study section-coded color. Observed tokens include `--color--science: #363b8f`, `--color--economics: #e20a39`, `--color--culture: #cee0dc` and `--color--politics: #f4d06f`, each with an alternate. Families are Editor (serif) and GT America Mono. The base max-width is 880px, and radius is mostly 0.
- [theatlantic.com](https://www.theatlantic.com/). Study four families with strict roles. Observed: AGaramondPro, Atlantic Serif, Graphik and Logic Monospace, with Druk for display. The most frequent sizes are 14px, 12px and 18px, and line height is mostly 26px.
- [newyorker.com](https://www.newyorker.com/). Study a heritage identity carried into web type. Observed font-faces: TNYAdobeCaslonPro, Irvin Heading and Irvin Text, Graphik and NeutrafaceNewYorker.
- [ft.com](https://www.ft.com/). Study a two-family system built from variable fonts. Observed: Financier Display VF and Metric 2 VF, used through `--o3-` design-system tokens.

**Values**
- Type: a text serif for body, a display serif or grotesk for headlines, a sans for UI and captions, and an optional mono for data and labels. Recommended free alternatives: Newsreader (has an optical size axis) or Source Serif 4 for text; Instrument Serif or Fraunces for display; Public Sans or Inter for UI; IBM Plex Mono for labels.
- Base size: 18 to 21px body (Asterisk 18px, observed).
- Scale: recommended 1.333 or more. Headlines at 48 to 96px desktop and section labels at 11 to 13px in caps or mono.
- Line height: about 1.45 body (Atlantic's 26px on 18px, observed). 1.0 to 1.15 for display.
- Density (recommended): measure 60 to 75 characters (Asterisk's 750px at 18px is about 80 characters, an upper bound). Paragraph spacing of one line, no indent, or a 1em indent with no spacing; pick one. Pull quotes and figures break the column up to 1.5 to 2 times its width.
- Radius: 0 (Asterisk none, WIP mostly 0, observed).
- Borders vs shadows: rules, not boxes. 1px rules between sections and under section labels, no shadows.
- Color: paper or white ground, ink text, section colors as the only hues (WIP, observed). Recommended: links underlined in ink, with offset and thickness set, rather than colored.
- Imagery: commissioned illustration or photography per story with credited artists. Figures with captions in the UI sans at 13 to 14px.
- Motion: 0.15 to 0.2s for links and navigation (Asterisk and WIP, observed). Recommended: reading surfaces do not animate. A progress indicator, if present, is a 2px bar with no easing.

**Signature moves**
1. A strict four-role type system (text, display, UI, label) with one family per role.
2. Section identity carried by color or label, as in WIP's science, economics, culture and politics hues.
3. Story-level art direction: the hero layout changes per feature while the body column stays fixed.
4. Credits and dates as real typography: byline, illustrator, issue number, reading time.

**When an agent fakes it**
- The sloppy version: a blog template with a serif swapped in. 16px body at a 900px measure. Every article with the same full-bleed stock hero. Cards with rounded corners and shadows on the index. Gray-on-gray low-contrast body text, centered body text, drop caps on every paragraph.
- Detection in code: body `font-size` under 17px on article pages, a `max-width` of 65ch or more combined with 16px type, `rounded-xl shadow` on article cards, no `font-feature-settings` or `font-variant-numeric` anywhere, headline `line-height` of 1.3 or more.
- Detection in a screenshot: lines run past about 90 characters. Every story looks identical above the fold.

### 2.3 Marginalia essay

**Idea.** A personal or research site where the writing is the interface. A book-like serif, sidenotes and footnotes in the margin, grayscale links, and almost no chrome.

**Fit signals**
- Audience: readers who follow a person or a body of thought, plus search arrivals on evergreen essays.
- Frequency: low per reader, long sessions, many returning readers over years.
- Density: very high in prose and references, very low in UI.
- Trust stakes: medium. Credibility comes from citations and dates.
- Personality: scholarly, personal, durable.
- What reveals it: Markdown or MDX essays with footnotes, citations or bibliographies, a single author, "notes", "garden" or "essays" in the IA, an RSS feed. A variant: interactive figures embedded in the prose (the explorable explainer).

**Exemplars**
- [gwern.net](https://gwern.net/). Study sidenotes, grayscale links, and decorative initials as the only ornament. Observed: Source Serif 4 and Source Sans 3 with IBM Plex Mono. `--GW-body-text-font-size: 20px` on desktop and 18px on small screens. `--GW-body-max-width: 935px`. Links are gray (`#333`, hover `#888`, visited `#666`), not hued. Five decorative initial families (Deutsche Zierschrift, Yinit, Goudy Initialen, Cheshire Initials, Kanzlei Initialen). Transitions run 0.1 to 0.15s.
- [Tufte CSS](https://edwardtufte.github.io/tufte-css/). Study the sidenote geometry, which is copyable. Observed in `tufte.css`: root 15px; body text `font-size: 1.4rem; line-height: 2rem` (21/30px); text column `width: 55%`; sidenotes `float: right; margin-right: -60%; width: 50%; font-size: 1.1rem; line-height: 1.3`; ground `#fffff8`, ink `#111`; et-book with a Palatino fallback.
- [leerob.com](https://leerob.com/). Study a system serif used as the reading face. Observed: a font-face named "Iowan Old Style Local" for reading, a UI sans, a Caveat handwriting accent, and line height 1.4.
- [brianlovin.com](https://brianlovin.com/). Study serif reading text paired with sans UI. Observed: Source Serif 4 with Inter.
- [ciechanow.ski](https://ciechanow.ski/). Study the explorable explainer variant, where figures are the argument. Observed: IBM Plex Sans and Inter, a 44rem max-width, and 0.1 to 0.2s linear transitions.

**Values**
- Type: a book serif with true italics and old-style figures for prose, plus a quiet sans or mono for metadata. Free: Source Serif 4, Newsreader, EB Garamond, Charter (shipped by Apple, freely licensed from Bitstream) or Charis SIL. Iowan Old Style is free only on Apple platforms, so give it a Charter fallback.
- Base size: 18 to 21px (gwern 20px, Tufte 21px, observed).
- Scale: recommended 1.2 to 1.25. Titles rarely above 40px. Tufte's h1 is 3.2rem, 48px (observed).
- Line height: 1.4 to 1.5 (Tufte 30/21 ≈ 1.43, leerob 1.4, observed).
- Density: text column 55% of the layout with sidenotes in the remaining margin (Tufte, observed). Recommended: sidenotes collapse to inline, tap-to-expand notes under about 760px.
- Radius: none to minimal (gwern 8px on a few elements, Tufte none, observed).
- Borders vs shadows: none, except a hairline under the header if needed.
- Color: off-white or white ground, near-black ink, grayscale links (gwern and Tufte, observed). Recommended: at most one accent, used for visited states or a single highlight.
- Imagery: figures and charts in the column or the margin, with captions. No hero images.
- Motion: 0.1 to 0.15s on link color (gwern, observed). Recommended: popovers for footnotes open after a 200 to 300ms hover delay and appear without movement. Explorable explainer figures animate only on direct manipulation or play, never on scroll.

**Signature moves**
1. Sidenotes in the margin rather than footnotes at the end, with numbering that matches the text.
2. Links distinguished by underline and gray value, not by color.
3. One ornament only: a decorative initial, a small-caps lead-in, or a fleuron.
4. Visible dates (created, modified) and a confidence or status note at the top of essays.

**When an agent fakes it**
- The sloppy version: footnotes rendered as tooltips that cover the text. A sans-serif body at 16px. Purple link color. A sticky table of contents covering the margin where sidenotes should be. Reading-time badges, tags as colored pills, and a newsletter modal at 30% scroll.
- Detection in code: footnotes as `title=""` attributes, sidenotes absolutely positioned without collision handling (they overlap at narrow widths), `color: #6366f1`-style link hues, no `hanging-punctuation` or `text-wrap: pretty` on prose.
- Detection in a screenshot: notes overlapping each other in the margin. The serif is set at 16px with 1.8 line height.

### 2.4 Dated ledger

**Idea.** A changelog that reads as a trustworthy record: an exact date on every entry, a scannable title, change items with the area they touch, and media only where a change is visual.

**Fit signals**
- Audience: existing users, admins checking what changed, prospects judging momentum.
- Frequency: weekly scans, plus deep links from release emails.
- Density: medium. Each entry is short, and the page is long.
- Trust stakes: medium. The page is evidence of shipping, and wrong or vague notes erode trust.
- Personality: the product's own voice, a little drier.
- What reveals it: a release cadence, semantic versions or continuous deploys, a `CHANGELOG.md`, release emails, feature flags.

**Exemplars**
- [linear.app/changelog](https://linear.app/changelog). Study the entry anatomy. Observed: a full date ("December 3, 2026"), a linked H2 title, an intro paragraph, optional H3 subsections, then bullet items each prefixed with a product-area label. There are no version numbers and 10 entries per page, then "Older updates". Observed tokens are the same Linear system as 2.1. The text-only view showed no images; I did not confirm whether entries embed media.
- [vercel.com/changelog](https://vercel.com/changelog). Study entries grouped under date headers, with an author name and a "Learn more" link to a full post. Observed: Geist, Geist Mono and the Geist Pixel faces (GeistPixelSquare, -Grid, -Line, -Circle, -Triangle). 14px with 20px line height dominates.
- [raycast.com/changelog](https://www.raycast.com/changelog). Study versioned release notes with fixed sections. Observed: "v2.15", "December 3, 2026", a banner image, then "✨ New", "💎 Improvements" and "🐞 Fixes", with bullets led by a bold product area. Observed type: Inter, Instrument Serif, Geist Mono and VT323. 14px dominates and line height 160% is frequent.
- [resend.com/changelog](https://resend.com/changelog). Study a serif display face on a developer changelog. Observed: Domaine, ABC Favorit and Commit Mono.
- [posthog.com/changelog](https://posthog.com/changelog). Study the maximal, personality-heavy counterexample. Observed font-faces include Charter, Computer Modern and several hand-drawn faces. Know where it diverges before borrowing from it.

**Values**
- Type: the product's own UI sans, mono for versions and dates, optionally one display serif for entry titles (Raycast and Resend, observed). Free: Inter or Geist; Geist Mono or Commit Mono; Instrument Serif.
- Base size: 14 to 15px (Vercel 14px, Linear 15px, observed).
- Scale: recommended ratio 1.2. Entry titles at 24 to 32px, dates at 13px.
- Line height: 1.6 for entry prose (Linear and Raycast, observed).
- Density (recommended): a date column of 140 to 180px on desktop, sticky within each entry, collapsing above the title on mobile. Content column 600 to 680px. 64 to 96px between entries. Bullet items at 14px with 8px between items.
- Radius (recommended): 8 to 12px on embedded media, matching the product's own surfaces.
- Borders vs shadows: a 1px rule between entries or a vertical timeline rule. Media gets a 1px inner border so screenshots don't bleed into the ground.
- Color: the product's palette. Recommended: category labels in muted text with no colored pills. New, Improved and Fixed are distinguished by section heading, not color.
- Imagery: real product screenshots or short loops at the product's true UI scale, not marketing renders.
- Motion: 0.1 to 0.25s UI transitions (Linear tokens, observed). Recommended: inline videos autoplay muted only when in view, loop under 10s, and offer a pause control. Entries never fade in on scroll.

**Signature moves**
1. An exact, machine-readable date on every entry (`<time datetime>`), plus a version where versions exist.
2. Change items prefixed with the product area they touch (Linear's labels, Raycast's bold lead-ins).
3. Fixed section names for versioned products (New, Improvements, Fixes), used consistently.
4. A permalink per entry and an RSS or Atom feed.

**When an agent fakes it**
- The sloppy version: a vertical timeline with colored dots and cards. "We're excited to announce…" openers. Relative dates ("3 days ago") with no absolute date. Category pills in four colors. Entries without permalinks. Every entry with a stock hero image.
- Detection in code: no `<time datetime>`; dates formatted relatively without a title or absolute fallback; entries without `id` anchors; no feed link (`<link rel="alternate" type="application/rss+xml">`).
- Detection in a screenshot: you cannot tell the month of an entry without hovering. Fixes are indistinguishable from features.

### Content failure modes, genre-wide

1. **Measure blowout.** Prose wider than about 80 characters because the container is the page width. Detection: computed line length over 90 characters on desktop.
2. **Body text too small for reading surfaces.** 16px sans with a gray color is borrowed from app UI. Detection: article body under 17px, or text contrast under 7:1 for long-form (recommended target).
3. **No addressability.** Headings without anchors, tabs without URL state, entries without permalinks. Detection: `h2`/`h3` without `id`, and the sticky-header offset missing (`scroll-margin-top`).
4. **Scroll-reveal on text.** Paragraphs fading up as you read. Detection: an `IntersectionObserver` or `whileInView` on article children.
5. **Decoration in place of hierarchy.** Colored tag pills, gradient title text and emoji headings standing in for a real type scale. Detection: more than three font sizes within 2px of each other, `bg-clip-text`.
6. **Machine-unreadable docs.** Content rendered client-side only, no Markdown export, no `llms.txt`. Detection: the page body is empty with JavaScript disabled. `/llms.txt` returns 404 on a docs site.
7. **Missing dates.** Undated essays and docs pages. Detection: no `datetime`, `dateModified` or visible date.

### Choosing a content language from a brief

1. **Is the reader mid-task, with code or settings open?** Then 2.1 Three-pane reference.
2. **Is it a record of changes over time?** Then 2.4 Dated ledger, styled in the product's own system.
3. **Many authors, issues or sections, and commissioned art?** Then 2.2 Magazine longform.
4. **One author, essays that last for years, footnotes and citations?** Then 2.3 Marginalia essay. If figures carry the argument, use the explorable explainer variant.
5. **Tie-breakers.** A company blog with mostly product news goes to 2.4, not 2.2. A docs site that is mostly conceptual essays still uses 2.1's navigation shell, with 2.3's reading column inside it.

---

## 3. Portfolios: designers, engineers, studios and case studies

### The market in late 2026

- **Observed.** Read.cv, which hosted many designer profiles, began winding down in January 2025 after its acquisition. Data export ran until 16 May 2025, and `.cv` domain management moved to Hello.cv. TechCrunch, 17 January 2025 · Neowin, January 2025
- **Observed.** The craft-lab format is active: rauno.me/craft lists entries from April 2021 to June 2026 as dated cards linking to prototypes, production work or essays.
- **Recommended.** A personal domain is again the canonical portfolio. Hiring readers spend seconds on the index and minutes on one case study, so the index must be scannable and each case study must stand alone.

### 3.1 Quiet index

**Idea.** A single narrow column of text: name, one-sentence positioning, and lists of work, writing and links. Quality shows in the typesetting, not in imagery.

**Fit signals**
- Audience: hiring managers, peers and founders who already know the field.
- Frequency: rare and brief, often from a link in a DM or application.
- Density: low in pixels, high in signal per line.
- Trust stakes: high for the owner's career. Trust comes from restraint and specifics.
- Personality: confident, understated.
- What reveals it: an individual designer or engineer with a body of shipped work or writing, more than 3 years' experience, links to employers or products, a brief that says "minimal", "personal site" or "just text".

**Exemplars**
- [paco.me](https://paco.me/). Study a 640px column and a stepped size and leading scale. Observed tokens: `--content-width: 640px`. Text sizes are 10, 12, 14, 16, 20, 24 and 30px, with leading of 18, 20, 28, 32, 40 and 54px. Families are Sohne with an Inter fallback, plus Newsreader as the serif. Sections stack as Building, Projects, Writing, Now, Connect, with each item a linked title plus a one-line description.
- [rauno.me](https://rauno.me/). Study a token system and one easing curve. Observed: `--fontSizes-` 10, 12, 14, 16, 20, 24, 32, 40 and 48px with line heights 12 to 56px on a 4px grid, and `--transitions-snappy: cubic-bezier(.2, .8, .2, 1)`. A custom face named X, JetBrains Mono and Georgia. Gray steps run from `hsl(0 0% 8.5%)` upward. Max-width is 960px.
- [emilkowal.ski](https://emilkowal.ski/). Study OpenType features set globally. Observed: `--font-settings: "cv01","ss03"` and `--font-variations: "opsz" auto`, with Sans, Serif and Mono families. 0.15s is the most common transition. One curve is `cubic-bezier(.165,.84,.44,1)` (easeOutQuart).
- [leerob.com](https://leerob.com/) and [brianlovin.com](https://brianlovin.com/). Study serif reading text inside a minimal personal shell (see 2.3).
- [mariusroosendaal.com](https://www.mariusroosendaal.com/). Study one variable family in three widths. Observed: Diatype Variable, Diatype Semi-Mono Variable and Diatype Mono Variable at 17px, with opacity transitions of 0.28s.

**Values**
- Type: one sans with features turned on (alternates, tabular figures), optionally a serif for writing and a mono for dates. Free: Inter (with `cv01`, `ss03` and others) or Geist; Newsreader; Geist Mono or JetBrains Mono.
- Base size: 14 to 16px (paco 14px small and 16px body; rauno has 14px and 16px steps, observed).
- Scale: a stepped scale on a 4px grid rather than a ratio (rauno and paco, observed). Recommended: use at most three sizes on the index.
- Line height: 20px on 14px, 28px on 16px (paco, observed), roughly 1.4 to 1.75.
- Density (recommended): one column of 560 to 680px, list rows at 32 to 40px, each a title and a one-line description, dates right-aligned in tabular figures. 48 to 64px between sections.
- Radius: 6px where any surface exists (paco, observed).
- Borders vs shadows: none. Hierarchy comes from gray value.
- Color: grayscale (rauno's gray steps, paco's `#3a3a3a` text, observed). Recommended: no accent, or one accent on hover only. Dark mode is a token swap, not a redesign.
- Imagery: none on the index, or small inline previews on hover. Work images belong on case study pages.
- Motion: 0.15s color and opacity transitions (emil, observed), one easing curve sitewide (rauno, observed). Recommended: hover previews fade in within 150ms after a 100ms delay. The page itself never animates in.

**Signature moves**
1. A one-sentence positioning line written by the person, not a job title.
2. Lists where every row is a title plus a specific one-line description, with dates.
3. Typography tuned at the feature level (`font-feature-settings`, optical sizing).
4. Exactly one sitewide easing curve and duration family.

**When an agent fakes it**
- The sloppy version: "Hi, I'm Alex 👋 — a passionate designer & developer." Skill bars, a tech-stack logo grid, a typing-effect headline, a gradient blob behind the name, cards with hover lift for every project, a "Let's work together!" CTA block.
- Detection in code: emoji in `h1`, a typewriter `setInterval` on the hero, `progress` elements for skills, a project card component with `hover:-translate-y-*`, more than two font families on the index, any `animate-*` on load.
- Detection in a screenshot: the first viewport says nothing specific about any project. Swap the name and it is anyone's site.

### 3.2 Craft lab

**Idea.** The portfolio is a collection of working interaction studies. Each entry is a live or recorded component with a date and a one-line framing, so the reader experiences the craft instead of reading about it.

**Fit signals**
- Audience: design engineers, product teams hiring for interaction quality, peers.
- Frequency: returning visits when new entries land, and heavy sharing.
- Density: medium. A list of demos, each focused.
- Trust stakes: high. Demos must perform flawlessly, because jank disproves the claim.
- Personality: inventive, rigorous, playful within constraints.
- What reveals it: the owner writes front-end code, the repo has many small isolated demo components, the brief mentions "prototypes", "interactions", "motion" or "explorations".

**Exemplars**
- [rauno.me/craft](https://rauno.me/craft). Study the entry anatomy: thumbnail, title, "Month YYYY", and a link whose label signals the format ("View Prototype", "View Production", "Read Essay"). Observed. Titles are concrete ("Radial Menu", "Vanish Input").
- [emilkowal.ski](https://emilkowal.ski/). Study how interaction writing and demos sit in one minimal shell, and the timing values listed in 3.1.
- [joshwcomeau.com](https://www.joshwcomeau.com/). Study staggered micro-timing. Observed: opacity transitions of 125ms with 125ms and 250ms delays, a custom font Wotfard with Cartograph CF mono, and radius mostly 4px.
- [jhey.dev](https://www.jhey.dev/). Study a demo-heavy personal site on a light framework. Observed: a single custom font-face "Inter Title", with curves such as `cubic-bezier(.2,.7,.3,1)` and `cubic-bezier(.3,.85,.2,1)`.
- [ciechanow.ski](https://ciechanow.ski/) for the long-form extreme, where demos are embedded in an essay (see 2.3).

**Values**
- Type: same as 3.1, plus a mono for parameter readouts. Free: Inter or Geist plus Geist Mono or JetBrains Mono.
- Base size: 14 to 16px.
- Scale: recommended 1.2. The demo is the hero, not a headline.
- Line height: 1.5.
- Density (recommended): a list or two-column grid of demo tiles at 4:3 or 16:10, 16 to 24px gaps. Each tile sits on a neutral stage with 1px border or tint.
- Radius (recommended): 12 to 16px on demo stages, so nested component radii can be concentric inside them.
- Borders vs shadows: a 1px border or a subtle tint for stages. Shadows belong to the demo components, not the page.
- Color: neutral page. Demos can carry color.
- Imagery: live components where possible, otherwise short silent loops with a visible play/pause. Poster frames load first.
- Motion: the demos carry all the motion. The page chrome uses 0.12 to 0.2s transitions (emil, observed). Recommended: every demo respects `prefers-reduced-motion` with a reduced variant, not a disabled one, and pauses when off-screen.

**Signature moves**
1. Dated entries with a format label (prototype, production, essay).
2. Live, interruptible demos rather than GIFs.
3. A short note on the detail that matters ("the menu follows pointer velocity").
4. Parameter readouts or toggles that expose the timing values.

**When an agent fakes it**
- The sloppy version: a grid of Dribbble-style shots, autoplaying videos everywhere, demos that stutter on mid-range phones, no dates, and copy like "Exploring the intersection of design and code."
- Detection in code: `<video autoplay loop>` without `muted playsinline` or an intersection pause; animations on `top`, `left`, `width` or `height` rather than transform and opacity; no `prefers-reduced-motion` query; demo components without `will-change` discipline.
- Detection in a screenshot or recording: frame drops when two demos are visible at once. Tiles without dates.

### 3.3 Studio showreel grid

**Idea.** The agency or studio site as a portfolio of clients: full-bleed case imagery, large grotesk display type, filters by discipline and sector, and long case studies with credits.

**Fit signals**
- Audience: marketing leads and founders commissioning brand, product or campaign work, plus prospective hires.
- Frequency: a few visits during a pitch cycle.
- Density: low on the index, medium on case studies.
- Trust stakes: very high. Six- to seven-figure engagements.
- Personality: confident, art-directed, opinionated.
- What reveals it: a team (not an individual), client names, disciplines and sectors in the content model, partners or credits per project, a brief about "new business".

**Exemplars**
- [pentagram.com/work](https://www.pentagram.com/work). Study the combined filter "We design [discipline] for [sector]", sector tags on cards, and "Showing the latest 40 projects" with Load more. Observed. Observed CSS: Plain and Neue Haas. Sizes include 19, 21 and 27px. `cubic-bezier(.59,.01,.28,1)` appears 52 times. Max-widths are computed as `calc(1776px - 2 * var(--outer-gutter, 0))`.
- [wearecollins.com](https://wearecollins.com/). Study slow, deliberate color transitions. Observed: COLLINS Graphik and COLLINS Portrait Text. `.7s color` and `.45s color` run on an ease-out-cubic variable, and `.8s transform` on ease-out-expo. Radii are large (6rem and 10rem).
- [instrument.com](https://www.instrument.com/). Study type sizes specified per design breakpoint. Observed: each size is computed for 390, 640, 1024 and 1440px artboards (`calc(var(--t-body-2-size)/1440*100vw)`). Families are Instrument Sans, Serif, Serif Italic and Mono, and color transitions run 0.35s ease-in-out.
- [koto.com](https://koto.com/). Study tiny labels and frame-based timing. Observed: GT Kotoheim with Condensed and Mono cuts. Label sizes are 0.6875rem and 0.5625rem (11 and 9px at a 16px root). Durations are 83ms, 0.133s, 0.167s and 0.333s, which equal 5, 8, 10 and 20 frames at 60fps (my inference about intent). Curves include `cubic-bezier(.15,0,.15,1)` and `cubic-bezier(0,0,0,1)`.
- [order.design](https://order.design/). Study a small studio using one mono-flavored family (Pitch Sans) with transform transitions of 0.9s.

**Values**
- Type: a large grotesk for display and navigation, optionally a serif for editorial case-study text, a mono or condensed cut for labels. Recommended free alternatives: Geist or Inter Display for Plain and Neue Haas; Instrument Sans and Instrument Serif (free, unrelated to the agency's custom cuts); General Sans or Satoshi (Fontshare, free commercial licence).
- Base size: 17 to 21px body (Pentagram's 19px and 21px, observed).
- Scale: 1.5 or more, with display at 6 to 12vw. Fluid sizing per artboard (Instrument, observed).
- Line height: 1.0 to 1.1 display, 1.3 to 1.45 body.
- Density (recommended): 2-column feature grid alternating with 3-column; thumbnails at 4:3 or 16:9, consistent per row; 16 to 32px gutters; outer gutter about 2 to 4vw.
- Radius: 0 on imagery, or a single large radius used everywhere (Collins, observed). Never mixed.
- Borders vs shadows: none. Imagery and whitespace carry structure.
- Color: white or black ground and ink. Clients' work supplies the color. Recommended: no brand accent on the index.
- Imagery: full-bleed case hero images and loops, mockups on real objects, credits on every case.
- Motion: 0.3 to 0.8s on custom ease-out curves for image reveals and color changes (Pentagram, Collins, observed). Recommended: page transitions at 400 to 600ms, interruptible. Hover on project tiles swaps image or plays a loop. Text never staggers in letter by letter.

**Signature moves**
1. Discipline × sector filtering phrased as a sentence (Pentagram, observed).
2. Case studies with credits (partners, team, collaborators) and the client's own results.
3. One idiosyncratic timing system, slow and custom-curved (Collins) or frame-quantized (Koto).
4. Huge display type that is also the navigation.

**When an agent fakes it**
- The sloppy version: a centered hero reading "We craft digital experiences", a logo wall, a stats row ("120+ projects · 15 awards"), a services accordion, equal cards with hover lift, and lorem case studies with no credits or outcomes.
- Detection in code: a `stats` component with count-up animation, a `marquee` of client logos, project cards using `shadow` and `rounded-2xl`, page transitions that block input, Lenis-style smooth scroll with no reduced-motion opt-out.
- Detection in a screenshot: no client name is legible on the first screen. All thumbnails have the same color treatment.

### 3.4 Immersive experiment

**Idea.** The site is a real-time WebGL piece. The visitor explores a scene, and the work and the person are discovered inside it. The DOM is a thin layer of labels.

**Fit signals**
- Audience: creative-tech clients, award juries, peers. Hiring for WebGL or 3D roles.
- Frequency: one memorable visit, heavy sharing.
- Density: very low text, high sensory content.
- Trust stakes: high for capability claims. A slow load disproves them.
- Personality: playful, technical, spectacular.
- What reveals it: three.js, OGL or WebGPU in dependencies, 3D assets in the repo (glTF, KTX2, Draco), a brief about "experience", "awards" or "immersive", a team with a creative technologist.

**Exemplars**
- [lusion.co](https://lusion.co/). Study the DOM layer's restraint around a heavy scene. Observed: Aeonik, IBM Plex Mono and a custom LusionMono. Sizes in vw (8vw, 4vw, 2.7vw) and clamps (`clamp(.875rem,1vw,2rem)`). Two curves, `cubic-bezier(.4,0,.1,1)` and `cubic-bezier(.35,0,0,1)`, appear 32 times each.
- [bruno-simon.com](https://bruno-simon.com/). Study a playable portfolio (you drive a car) whose UI keeps the same toy-like voice. Observed: Nunito and Amatic SC, with overshoot curves `cubic-bezier(.4,1.6,.65,1)` and `cubic-bezier(.49,2.2,.53,.75)` on UI transforms.
- [activetheory.net](https://activetheory.net/). Study a site where nearly everything renders in the canvas. Observed: the stylesheet declares only one font-face (nbarchitekt), one font-size (20px) and one radius (10px).

**Values**
- Type: one display grotesk plus a mono for HUD-style labels (Lusion, observed), or a character face matching the scene (Bruno Simon, observed). Free: Satoshi or General Sans (Fontshare), Space Grotesk, IBM Plex Mono, JetBrains Mono.
- Base size: viewport-relative with a floor, e.g. `clamp(.875rem, 1vw, 2rem)` (Lusion, observed).
- Scale: driven by the scene. Labels at 11 to 14px, one display moment at 8vw or more.
- Line height: 1.0 to 1.2 display, 1.4 labels (Lusion, observed).
- Density (recommended): fewer than 30 words per scene state. Persistent controls (sound, menu, skip) in corners at 44px targets.
- Radius: scene-dependent. Lusion declares 100px and 100% radii (observed). Recommended: pills for HUD controls.
- Borders vs shadows: none in the DOM. Depth lives in the render.
- Color: the scene's lighting. The DOM uses white or black only.
- Imagery: real-time 3D, compressed textures, and a static poster fallback.
- Motion: long custom ease-outs for UI, 0.3 to 0.5s (Lusion, observed). Overshoot only if the scene is toy-like (Bruno Simon, observed). Recommended: the scene runs at 60fps on a mid-range laptop and degrades by resolution scaling, not by stutter. An HTML version of all content, with project names, roles and contact, exists for reduced motion, low-power devices and crawlers.

**Signature moves**
1. Content discoverable inside the scene, plus a plain list fallback one click away.
2. A HUD-like DOM layer in mono labels.
3. Sound design with an explicit opt-in toggle.
4. A loader that shows real progress and finishes in under 3s on broadband (recommended).

**When an agent fakes it**
- The sloppy version: a spinning low-poly blob or particle field behind an ordinary portfolio, a 10 MB uncompressed GLB, a fake percentage loader, scroll-jacking that breaks the back button, and no fallback.
- Detection in code: three.js imported for a single decorative mesh; `.glb` assets without Draco or Meshopt compression; textures as PNG rather than KTX2 or WebP; no `prefers-reduced-motion` or `navigator.hardwareConcurrency` branch; a loader progress not tied to `LoadingManager` events.
- Detection on device: under 30fps on a 2022-class laptop, the fans spin on an idle scene, and content is unreachable without WebGL.

### Writing the case study (applies to 3.1 to 3.3)

Recommended, drawn from the exemplars above:

1. Open with the outcome and the role in one line, in the reader's terms: what changed, who used it, and what you did. Then show the work.
2. Credit everyone. Pentagram cards carry clients and sectors (observed). Studio case pages carry teams.
3. Show the artifact at true scale. Interfaces at 1x or 2x pixel density with fixed dimensions, not tilted mockups. Interactions as live embeds or short loops with controls.
4. Give dates and constraints (timeline, team size, platform), because hiring readers check fit against them.
5. Keep the narrative under about 1,500 words, with captions that state what to notice.

### Portfolio failure modes, genre-wide

1. **Template intro.** "Hi, I'm ___ 👋 passionate about ___". Detection: an emoji in `h1`, or the words "passionate", "crafting digital experiences" or "pixel-perfect".
2. **Skill bars and logo walls.** Unverifiable ratings of tools. Detection: percentage bars, or arrays of technology logos.
3. **Animation on load.** Staggered hero text, typing effects, smooth-scroll libraries without opt-out. Detection: `animate-*` or `initial={{ opacity: 0 }}` on above-the-fold text.
4. **Unscaled imagery.** Tilted device mockups and blurred screenshots in place of true-scale work. Detection: CSS `rotate` or `perspective` on case images, and images under 2x density.
5. **Case studies without outcomes or credits.** Detection: no named collaborators, no dates, no result statement.
6. **Heavy pages for light content.** A WebGL background on a text portfolio. Detection: total JavaScript over 300 KB gzip on an index that is mostly text (recommended threshold).
7. **Undated work.** Readers cannot tell 2019 from 2026. Detection: no years on any list item.

### Choosing a portfolio language from a brief

1. **Team or individual?** A team with clients and disciplines means 3.3 Studio showreel grid, unless the team sells real-time 3D (then 3.4).
2. **Does the person build interactions in code, and is that what they want to be hired for?** Then 3.2 Craft lab, with a 3.1 index as the home page.
3. **Is the work real-time 3D or creative technology, with the budget to make it run at 60fps?** Then 3.4 Immersive experiment, always with an HTML fallback.
4. **Otherwise** (designers and engineers with shipped products, writing or under-NDA work): 3.1 Quiet index, with case studies one click deep.
5. **Tie-breakers.** If the owner cannot supply at least three strong visual case studies, do not pick 3.3. It exposes thin work. If the owner cannot maintain WebGL, do not pick 3.4. A broken scene costs more than no scene.

---

## Uncertain or unverified

- Frequency counts come from linked stylesheets and inline styles at fetch time. CSS-in-JS rendered after load, and styles behind consent walls, are missing. Stripe's docs and The Verge use hashed variable names, so I could resolve few of their values.
- Linear's changelog showed no images in the text-only view. I did not confirm whether entries embed media.
- Etsy's typefaces are reported inconsistently by third parties and could not be checked. Airbnb and Amazon values could not be probed at all.
- The Baymard 32% free-shipping-banner figure comes from a search summary of the 2026 benchmark, not the article text itself.
- Koto's frame-multiple durations are observed. That they were chosen as frame counts is my inference.
- Free typeface alternatives are judgment calls on feel, not metric-compatible substitutes.
