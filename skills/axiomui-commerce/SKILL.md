---
name: axiomui-commerce
description: Picks and applies a design language for a storefront, such as a direct-to-consumer brand, single-product shop, catalog or marketplace, covering product pages, collections, cart and checkout. Use when building or restyling a shop so its products, photography and buying flow carry the brand.
license: MIT
metadata:
  author: Nischal Skanda
  homepage: https://axiomui.nischal.fyi
  source: https://github.com/RexO77/axiomUI
  group: direction
---

# Commerce

A shop sells through its photographs, its product names and how little stands between wanting something and knowing what it will cost. Build the product page as the front door: more buyers now arrive on it directly, from search and from assistant channels, and it has to carry the brand, the trust and the total cost on its own.

## The market now

- Most agent-built storefronts converge on one platform theme’s defaults: a full-bleed lifestyle hero, a two-word headline over “Shop now”, a four-up product row, pill buttons and a three-icon value strip. Replace the logo and nobody could say whose shop it is.
- Baymard’s 2026 benchmark found most product pages mediocre or worse: 57% do not use buttons for size selection, 67% show no estimated total near the buy button, 44% do not link the return policy, and 81% omit unit price for multi-quantity products. In product lists, 80% show fewer than three thumbnails per item and 51% lack the five essential filters (price, rating, color, size, brand).

## Four languages

| Language | Idea | Fits |
|---|---|---|
| Apothecary gallery | A quiet, well-lit shop: small type, square edges, photography of the product as an object | Premium consumables, apparel and homeware, tens to hundreds of SKUs |
| Packaging-loud | The website is the package: oversized type, saturated variant colors, jokes in the names | Drinks, snacks and personal care, under 20 SKUs, social-led |
| Spec-sheet object | One hero product presented like an engineering drawing and a love letter at once | Hardware, instruments, vehicles, one to five SKUs |
| Trust-dense marketplace | Many sellers, one strict listing card that puts price, rating and standing in the same place every time | Resale, travel, handmade, wholesale, thousands of listings |

## Pick the language

1. Several independent sellers: trust-dense marketplace. Stop.
2. One to five hero products whose specs matter to the buyer (ports, dimensions, battery, tolerances): spec-sheet object.
3. Under 20 products, price under about $40, variants as flavors or colors, customers arriving from social: packaging-loud.
4. Premium consumables, apparel or homeware with art-directed photography: apothecary gallery.
5. If packaging already exists, the site follows it: loud packaging means packaging-loud, quiet packaging means apothecary. If nobody can supply real photography, do not pick apothecary; without great images it collapses into the default theme. Choose packaging-loud (flat color and illustration) or spec-sheet (renders).
6. Never mix packaging-loud’s pills and hard shadows with apothecary’s square hairlines.

## Apothecary gallery

Study Aesop (small type, a text-only category bar, long ingredient copy beside the photograph, square corners), Le Labo (label typography carried onto the screen, near-white grounds), Byredo (one custom display face carries the brand while everything else stays neutral), Glossier (the softer variant: one family, square corners, slow fades).

Values: a neo-grotesk for UI (Instrument Sans, Inter Tight) plus one characterful display face used sparingly (Marcellus for a flared humanist feel); 14px for UI and copy, 12px for labels and price meta, 16px for long copy on phones (`typo-11`); scale 1.25 capped near 32px for product names; copy at 1.5–1.6; 40px buttons and inputs, a three-column grid on desktop and two on phones, 96px or more between sections; radius 0, circles only for swatches; warm gray hairlines, no elevation except the cart drawer scrim; warm off-white ground and near-black ink with no accent hue, so photography supplies the color and sale states use ink, not red; product on a seamless ground at one focal length and light direction, 4:5 tiles; transitions 150–300ms ease-out, image swaps cross-fade at 300–400ms, no hover zoom, no parallax, and add to cart confirms with a text change rather than a bounce.

Signature: a category bar of plain text at body size; literate product copy (ingredients, use, provenance); square corners everywhere; a single-hue page where only photographs carry color.

Faked: the default theme in beige with its pill buttons; a 64px serif on every section; hover zoom on product cards; a badge row (“Free shipping · Cruelty free · Vegan”) above the fold.

## Packaging-loud

Study Graza (product names that are jokes, each paired with a plain label and a one-word descriptor; display type set solid), Olipop (each flavor recolors its own hard offset shadow; one overshoot curve kept for a single interaction), Liquid Death (the joke carried all the way into motion).

Values: one loud display face (Fraunces with its soft axes, Zilla Slab, Archivo at a narrow width) plus a plain sans (DM Sans); body 16px, product cards 18px; scale 1.5 or more with display at 72–160px, set at 0.8–1.0 line height and tracked tight (`typo-15`); buttons 48–56px, card padding 24px or more, few elements per screen; commit to one radius extreme, full pills or near square, never 8–12px; hard offset shadows with zero blur in a brand tint, or 2px ink borders, never soft elevation; two or three saturated hues on a cream ground, one hue per variant assigned through a variable, accent filling 20–40% of the screen; cut-out packshots on flat color, hands and food in use, stickers with real wit; 250ms ease-in-out as the workhorse, one signature animation that plays once, marquees no faster than 40px per second and never under body copy.

Signature: joke names always paired with a plain functional label; one graphic device repeated everywhere; variant color that recolors the whole product page.

Faked: fun that is only color, such as a purple-to-pink gradient; emoji in headings; a generic “Bold flavors. Zero guilt.” headline; soft shadowed cards; every variant page in the same color.

## Spec-sheet object

Study Teenage Engineering (lowercase brand-voice headlines, a long all-caps feature list, specs with units inline, radius that scales with the viewport), Analogue (hero with buy and a ships-now tag, then features, reviews, a connectivity diagram, grouped specs and numbered footnotes that exist), Nothing (a dot-matrix face drawn from the product’s own display), Playdate (brand color in display-p3 with an sRGB fallback, buttons lit like objects), Apple (tracking tuned per size, one motion curve for the whole site).

Values: an engineered sans (IBM Plex Sans, Geist) plus a mono, pixel or dot-matrix accent for numerals and labels (Plex Mono, Doto, Departure Mono); body 15–17px, spec rows 13–14px in mono; scale 1.25 for UI plus a display tier at 8–10vw for the product name; display at 1.0–1.1; spec tables with 40px rows, 1px rules, a 30–40% label column and right-aligned tabular values (`typo-7`); square or viewport-proportional radius, pills only on the buy button; hairlines for specs, shadows only where they model a physical object; grayscale plus one or two signal colors taken from the product, under 5% of the page; studio renders on true black or white, exploded views, close-ups at real scale with hands; one curve for the whole site, 150–320ms for UI, scroll-linked rotation only in the hero and finished within one screen; specs, price and buy never animate in.

Draw or render the product in full: every control labelled, the feature the brief leads with visible in the hero. A sketch with blank controls reads as a wireframe, and the buyer cannot tell what the product does.

Signature: spec lines with units inline in tabular figures under plain subheads; a display face derived from the product’s own screen or label; buy or preorder repeated after each major section with a shipping-state tag beside it.

Faked: a dark landing page with a glowing orb behind the render; a three-up icon grid (“Powerful. Fast. Beautiful.”); specs hidden in an accordion; mono for paragraphs; weight and dimensions nowhere within two scrolls of the spec heading.

## Trust-dense marketplace

Study Airbnb (a trust badge defined by published, checkable criteria and linked to them), Grailed (resale density at 12–14px with a strict 4px radius), Faire (typography and radius driven entirely by tokens), Kickstarter (funding progress as the trust signal).

Values: one workhorse sans with tabular figures (Figtree, Plus Jakarta Sans, Public Sans), optional serif or mono accents kept out of cards; 14px in cards and 16px on detail pages; scale 1.2, card titles 14–16px and detail titles 24–32px; 1.3–1.4 in cards, 1.5 in reviews; four to six columns at 1440px and two on phones, 16–24px gutters, one fixed image ratio for every card (`layout-13`), two lines for titles before truncating, at least three thumbnails per item; radius 8–12px on card images and 4–8px on controls; no borders or shadows on cards, shadows only on floating sheets, menus and map popovers; neutral chrome with one accent for primary actions and selected filters, and availability colors (sold, booked, ending soon) that never reuse the accent (`color-4`); user photos normalized with `object-fit: cover`; hovers and filter toggles 100–150ms, sheets and maps 250–300ms, results never animate in one by one.

Put the category’s own facets and trust signals on the card and in the filters: the attribute buyers sort by (lens mount, size, model year), inspection or verification status, listing age, where it ships from, a reduced price struck through, and a price distribution on the price filter.

Signature: a card that always shows rating with count, price with unit (“$184 night”, “$12.50 / 100g”) and seller standing in fixed positions; applied filters as removable chips with a result count on the apply button (`mobile-19`); total price including fees before checkout.

Faked: cards with a border, a shadow and a hover lift; mixed image ratios; five stars with no count; “Verified” badges with no criteria; prices without units or fees.

## The product page

Every language shares these, because they are where buyers decide.

1. Variants as visible buttons or swatches, not a dropdown (`form-5`), with sold-out options shown and explained (`comp-8`).
2. Price, estimated total with shipping, delivery estimate and a link to the return policy beside the buy button. Show unit price for multi-quantity products.
3. One primary action (`comp-1`); a second action (save, share) is visibly quieter.
4. Images reserve their space before loading (`layout-13`) and keep the product in frame at every crop (`layout-14`).
5. Schema.org Product data that matches the visible name, price, availability and reviews, because assistant channels read it.
6. On phones, the buy button within reach (`mobile-4`) and clear of the browser bars (`mobile-2`).

## Build order

1. Product page first, at 390 × 844 and 1440 × 900, with real photography or the best stand-in available.
2. Cart and checkout: a short form that keeps answers on errors (`form-15`), reuses earlier answers (`form-11`), confirms what was ordered (`form-12`), and shows progress through steps (`sys-7`).
3. Collection grid with filters, sorting and returning to the same scroll position after a product (`sys-15`).
4. Homepage last, built from the product page’s language rather than a new one.

## Failures in agent-built shops

1. Default-theme sameness: the lifestyle hero, “Shop now”, a four-up row and a three-icon strip.
2. Hover zoom and hover lift on product cards: the grid jitters during comparison and nothing happens on touch.
3. Size and color in a dropdown.
4. Price alone in the buy section, with no total, delivery estimate or return policy.
5. A free-shipping threshold that appears only in a site-wide banner.
6. Unnormalized imagery: mixed backgrounds, focal lengths and ratios in one grid.
7. Fake urgency and fake trust: countdowns that reset on reload, “12 people are viewing”, badges with no criteria.
8. A product page that depends on the homepage for shipping, returns and the brand story.

## Finish pass

Before showing anyone, run the eleven checks in `references/finish.md` (crops, dead space, repeated sections, unfinished copy, decorative devices, type, alignment, calls to action, payoff, completeness and data that agrees) at 1440 × 900, full page and 390 × 844. Fix every one that fails.

## Companion skills

These public skills do one job in this genre better than this playbook can. Use one if it is installed. If it is not, tell the person what it would do here, what it brings along, and its install command, and install it only once they agree.

- `link-previews` by Josh Puckett: Launching or redesigning a public site that has no per-page share images. Install: `npx skills add joshpuckett/skills --skill link-previews`
- `interrupt-ui` by Emil Kowalski: The motion pass after a build, for menus, sheets, toasts and toggles. Ask it with the target and the job in one message. Install: `npx skills add emilkowalski/skills --skill interrupt-ui`
- `gestures` by Emil Kowalski: A drawer, swipe to dismiss, a reorderable list or a carousel with momentum. Install: `npx skills add emilkowalski/skills --skill gestures`
- `fix-layout-shift` by Emil Kowalski: Font swaps, images without dimensions, numbers that change width, or any visible jump while a page loads. Install: `npx skills add emilkowalski/skills --skill fix-layout-shift`
- `break-ui` by Emil Kowalski: Lists, tables, cards and profiles before they ship. Install: `npx skills add emilkowalski/skills --skill break-ui`
- `prototype` by Emil Kowalski: The person wants to compare treatments of one component before committing to it. Install: `npx skills add emilkowalski/skills --skill prototype`
- `learn-taste` by Emil Kowalski: The end of a direction session, so the corrections the person made become part of DESIGN.md. Install: `npx skills add emilkowalski/skills --skill learn-taste`
- `better-writing` by Jakub Krehel: Copy is the weakest part of the surface. Install: `npx skills add jakubkrehel/skills --skill better-writing`
- `viewport-audit` by Jakub Krehel: A responsive pass across many breakpoints on a running app. Install: `npx skills add jakubkrehel/skills --skill viewport-audit` Brings along: Screenshots saved to the desktop.
- `vercel-react-view-transitions` by Vercel: Route changes, shared elements or directional navigation in React 19.3 or later, or Next.js. Install: `npx skills add vercel-labs/agent-skills --skill vercel-react-view-transitions`
- `shadcn` by the shadcn/ui project: The project has a components.json. Install: `npx skills add shadcn-ui/ui --skill shadcn`
- `core-web-vitals` by Addy Osmani: A page fails Core Web Vitals, or a heavy hero or motion layer needs a performance check before launch. Install: `npx skills add addyosmani/web-quality-skills --skill core-web-vitals`

## Rules cited

Each rule’s file holds its Do and Don’t examples, why it works and how to check it.

- `typo-7` Line up amounts in a column (`references/rules/typo-7.md`)
- `typo-11` Choose a readable body size (`references/rules/typo-11.md`)
- `typo-15` Stop tightening headline letters before they touch (`references/rules/typo-15.md`)
- `layout-13` Reserve space for media before it loads (`references/rules/layout-13.md`)
- `layout-14` Keep the subject in the crop at every ratio (`references/rules/layout-14.md`)
- `color-4` Use status colors consistently (`references/rules/color-4.md`)
- `comp-1` Prioritize the next action (`references/rules/comp-1.md`)
- `comp-8` Explain unavailable actions (`references/rules/comp-8.md`)
- `form-5` Match selection controls to the choice (`references/rules/form-5.md`)
- `form-11` Reuse answers from earlier steps (`references/rules/form-11.md`)
- `form-12` Confirm what was saved (`references/rules/form-12.md`)
- `form-15` Keep entered answers when validation fails (`references/rules/form-15.md`)
- `sys-7` Show the current step in a multi-step flow (`references/rules/sys-7.md`)
- `sys-15` Return people to the result they opened (`references/rules/sys-15.md`)
- `mobile-2` Fit the page above browser bars (`references/rules/mobile-2.md`)
- `mobile-4` Bring repeated actions within reach (`references/rules/mobile-4.md`)
- `mobile-19` Apply multiple filters together (`references/rules/mobile-19.md`)
