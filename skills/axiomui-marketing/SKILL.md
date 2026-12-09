---
name: axiomui-marketing
description: Picks and applies a design language for a marketing website, such as a product homepage, landing page, pricing page or launch page, matched to its market (developer tools, AI, fintech, consumer, hardware, enterprise or indie). Use when building or redesigning a landing page, a hero or product demo, or when a site looks like every other startup page.
license: MIT
metadata:
  author: Nischal Skanda
  homepage: https://axiomui.nischal.fyi
  source: https://github.com/RexO77/axiomUI
  group: direction
---

# Marketing sites

A marketing page has one job: help a first-time visitor decide. Show what only this product does, in the language its market trusts, and break that language only where the market has gone stale.

## The market now

- Category words have converged. Headlines built on the year’s word (agentic, AI-powered, all-in-one, platform) pass the swap test for every competitor, which means they fail it. The pages that stand apart lead with a claim only they could make.
- Warm serifs on cream have spread from AI brands into developer tools and fintech. A serif no longer sets an AI product apart; it is the expected look.
- Near-black with one accent is still the developer-tool default. Copies center a screenshot in a glowing card; the originals run flat and let the product window run off the fold.
- Button height follows the audience: 28–40px for engineers, 44–54px for consumer and enterprise buyers.
- Consent banners cover many first screens. Design the first screen with the banner showing.
- Grotesk display above 48px is tracked tight, −0.005em to −0.06em (`typo-15`), unless it is heavy caps.

## Six languages

| Language | Idea | Expected in |
|---|---|---|
| Product-led proof | The product’s own interface, at working density and cropped with intent, is the argument | Developer tools, productivity, business fintech, indie utilities |
| Technical instrument | The page reads like a spec sheet: mono labels, hairlines, numbers with units | Infrastructure, APIs, security, terminal tools |
| Warm editorial | A serif headline and calm prose carry the page; the product appears small, as one artefact | Writing and notes tools, AI products (now crowded) |
| Object and photograph | One physical object, lit like a studio shot, with few words | Hardware, premium consumer goods |
| Expressive brand | One owned color as a field, heavy or rounded type, characters or lifestyle imagery | Consumer fintech, habit apps, creators |
| Institutional proof | Named customers, outcomes with numbers and a sales path | B2B enterprise, buying committees |

Breaks that paid off (a serif on black for a developer tool, a dark editorial page for a business bank, a beige page and a joke headline for a networking product) each broke one axis toward the product’s real material and kept the market’s trust conventions: regulator lines, a plain primary button, real commands. Never break on a high-stakes page for a brand nobody knows yet.

## Pick the language

1. Name the visitor and what they came to decide: a user evaluating a tool, a buyer approving spend, or a consumer deciding whether to try something.
2. Score each language 0–2 on audience, frequency of use, density, trust stakes, personality and evidence in the repo. A user evaluating a daily tool favors product-led proof; invisible infrastructure favors technical instrument; prose output or a thoughtful brand favors warm editorial; a physical product favors object; a habitual consumer product with an owned color or mascot favors expressive brand; a buying committee favors institutional proof.
3. Apply hard constraints. No real UI yet: product-led proof shrinks to one faux interaction or loses. No customers who agreed to be named: no institutional proof. No photography or renders: no object language. No illustration system: no illustrated brand; generated filler is worse than none.
4. Use the market’s expected language unless a break scores within two points, moves toward the product’s real material, and keeps the trust conventions.
5. Tiebreaks: high stakes choose the language with more proof; a young product with a strong founder voice chooses editorial or expressive; between dark and light, use the product’s own default theme.

## Product-led proof

Fits when the buyer is the user and will live in the product daily. Study Linear (the product window starts under the headline and is cut by the fold), Attio (a light version with real data), Raycast (one brand mark behind the headline), Plausible (a live demo link proves more than custom tokens).

Values: one neo-grotesk (Inter, Geist) plus a mono for shortcuts and IDs; copy at 16px, UI inside frames at 13px and never scaled below 0.75; scale about 1.125 up to 16px and 1.333 above, hero near 64px at 1.0–1.1 line height and −0.02em; buttons 36–40px; radius 8–12px on frames, pills only for the main CTA or tags; 1px borders at 6–10% white on dark; accent only for state inside the frame and the main CTA; motion lives inside the frame as a scripted demo, hover 120–160ms ease-out, headline and nav still.

Signature: a product window larger than the viewport, cropped by the fold or page edge; real strings only where the story is; section labels set as product UI (a keyboard hint, a changelog date, a mono ID); a recently-shipped block as proof of momentum.

Faked: a screenshot centered in a rounded card with a colored glow, margins on all four sides; a wireframe of gray bars; every cell filled with readable fake text; a light-theme product pasted onto a dark page.

## Technical instrument

Fits when the product is invisible (API, infrastructure, security) or bought by engineers who read specs. Study Oxide (mono as a fifth of the text, radii of 1–4px, a terminal beside a lit render), Vercel (few type sizes, accent on about 1% of text), Ghostty (the hero is the product running in a terminal), Tailscale (the warm break).

Values: a neutral grotesk plus a mono carrying 15–25% of the text (Geist and Geist Mono, IBM Plex Mono); body 15–16px, mono labels 11–12px uppercase at +0.04em (`typo-2`); scale 1.25 with one deliberate jump to the hero; radius 0–4px; borders only, often a visible 1px grid the layout snaps to; mono neutrals plus one signal color used like an LED; diagrams, terminal sessions and datasheet-lit renders, never stock photos; stepped motion for terminal output, 150–200ms ease-out for UI, never springy, never parallax.

Signature: mono as a voice for labels, units and the install command; numbers with units on the first screen, each checkable; one real command with a copy button that works.

Faked: a terminal running a command that does not exist; green-on-black hacker styling for a tool whose buyers never see code; mono on long paragraphs; invented “10x faster” benchmarks with no method; a background grid nothing aligns to.

## Warm editorial

Fits when the product’s output is prose or judgement (notes, writing, summaries) and the brand is thoughtful. Study Granola (a display serif with 0.93 line height beside a real notes window), Resend (a serif on black with Inter body and a mono for code), Mercury (a 120px editorial headline that still keeps its regulator line on the first screen), iA (a 22px reading size; the product is one line of text).

Values: a display serif (Newsreader, Source Serif 4, Instrument Serif, Fraunces) over a humanist sans or text serif; body 18–20px at 1.6–1.7 (`typo-3`), measure 60–70ch; one display size two or three steps above the next heading, at 0.95–1.05 line height; section padding 120–160px; pill CTAs; warm hairlines and at most one soft shadow under the product; off-white or cream with warm near-black text and one muted accent; one 400–600ms reveal of the product, text in place on load.

Signature: a sentence-case serif that dominates; a body size that invites reading; the product as a single artefact (one note, one email); real authorship such as a founder letter.

Faked: a serif headline over a generic page of icon cards and logo walls; beige, serif and a blurred orb with no product in the first two screens; a light serif below 20px; warmth with no product noun in the first fifty words.

## Object and photograph

Fits a physical product, or the premium end of a market, bought once after consideration. Study Apple’s product pages (price and Buy pinned small on the first screen, a pause control on every autoplaying video), Teenage Engineering (the object shot on a gray that matches the page exactly), Nothing (a dot-matrix face that echoes the hardware), Oura (the product worn, so the hand gives scale).

Values: one grotesk with optical sizes, or a face that echoes the object; body 17–19px; hero at 4–5× body, 1.05–1.1 line height, tracking following the face’s optical design; one idea per screen height; pill actions, no radius on photography; no borders or shadows, the photograph owns light and shadow; black, white or a studio gray matching the photo background exactly; full-bleed AVIF or WebP with dimensions set (`layout-13`) and a crop that keeps the subject at every ratio (`layout-14`); scroll-linked sequences that move the object while the text holds still, stills under reduced motion, a visible pause on every loop (`a11y-6`).

Signature: the object larger than feels safe; no visible box around the photo; a 3–7 word headline that names a sensation or a fact.

Faked: generated 3D blobs standing in for a product that is not physical; a photo on a white box over a gray page; scroll-jacking with no reduced-motion path; an icon-card feature grid after a premium hero; unoptimized hero media that shifts the layout.

## Expressive brand

Fits a habitual consumer product (money, learning, health) with an owned color or character. Two variants: bold color with heavy type (Wise, Monzo) and illustrated (Duolingo, Headspace, Buttondown, Playdate). Study Wise (800-weight caps at 0.87 line height, lime on forest, trust lines written as headings), Duolingo (a modest headline while the characters do the shouting), Headspace (large consistent radii and a hard bottom shadow on the CTA).

Values: a heavy or rounded display face (Archivo at 800–900, Bricolage Grotesque, Nunito) over a plain text face; body 18px; scale 1.25 with display at 5–6× body for the bold variant; heavy caps at 0.85–0.95 line height; CTAs 48–50px; radius 16–32px and pill buttons; flat fills with optional hard offset shadows; one owned color used as a field, with one dark partner and status colors kept separate; one illustration or photographic style, never mixed; characters and controls may spring with mild overshoot, text never bounces.

Signature: the brand color as a full-bleed field; a display face no competitor uses; characters or people doing the benefit; trust facts in the same bold voice (regulated by, safe at every step).

Faked: emoji as icons and illustration; stock illustrations in several styles; a rainbow with no owned color; bouncing text; a playful bank with no regulator or security line in the first two screens.

## Institutional proof

Fits a buying committee (economic buyer, IT, security, finance) where careers ride on the purchase. Study Stripe (a two-color light-weight headline, a logo row under the hero, one ambient brand motion), Rippling (a demo button attached to an email field, ratings under the form), Retool (section headings that are customer outcomes with numbers), Ramp (live counters that roll only the digits that change).

Values: one versatile grotesk with a light display weight (Inter Display, Geist, Instrument Sans); body 16px, intro 18–20px; scale 1.2 with a 48–64px hero, smaller than other languages because there is more to say; CTAs 44–48px; radius 4–8px; soft layered shadows on product cards, 1px borders on comparison tables; white or navy base, one accent on CTAs and key words, slate body text; product composites, monochrome customer logos at equal optical size, diagrams of how money or data flows; one ambient motion, otherwise 200–300ms ease-out, counters in tabular figures.

Signature: six to eight real customer logos under the hero; outcome headings with numbers; a specific security and compliance section; self-serve and sales paths side by side, the sales path never hidden.

Faked: invented customers, numbers, testimonials or certifications; logos at mixed sizes; “boost productivity” headings with no number or product noun; twelve sections of equal weight.

## Hero demos and product shots

Show the product delivering the headline’s promise (`comp-15`). Choose the medium by the situation:

- The UI is the differentiator and mature: the real product, a 2× screenshot or a live demo link.
- Motion, theming, translation or crispness at any size, or the real UI is too dense at hero size: faux UI built from the real tokens.
- Pre-launch: faux UI of the core interaction only, labelled as a preview.
- The product is invisible: a diagram of the path data takes, or the real command.
- A physical product: photography or a physically lit render. An emotional benefit: people, plus the app on a cropped phone.
- Never an orb, a pebble, abstract 3D or a stock gradient in place of the product.

For faux UI: write three to five beats as sentences first, and give every change a cause on screen (a cursor, a finger, an incoming event). Decide the crop before building, and build nothing outside it: a window 1.2–1.5× its container, anchored to a corner and running off two edges by at least a third, cut between elements. On phones, contain it. Keep five to eight readable strings; everything else is placeholder lines at the right length. Chrome matches the real product: no address bar on a native app, no fake status bar. Pace: cursor travel 400–900ms by distance, state changes 200–300ms, a 1.5–2.5s hold on the payoff, a 6–12s loop whose last frame equals its first. Pause off screen, show the payoff as a still under reduced motion (`motion-17`), give loops over five seconds a pause control (`a11y-6`), and film one loop to check for one-frame jumps and the seam.

## Build order

1. Write the headline as a claim only this product could make, then the one-line subhead that says what it is.
2. Build the first screen at 1440 × 900 and 390 × 844 with the consent banner showing: headline, primary action (`comp-1`), and the evidence for the headline.
3. Each later section earns its place with a new kind of evidence (a workflow, a number with a source, a customer outcome). Section gaps are larger than gaps inside a section (`layout-10`).
4. Pricing (one highlighted tier, prices in tabular figures with the period beside them (`typo-7`), no hidden fees; a single price is one line and a worked example), then a closing call to action that repeats the primary action. Use links for navigation and buttons for actions (`comp-14`). The finished page tells the whole story in order: the claim, proof that reaches its payoff, how it works in the product’s own terms, the price, the action.
5. Motion last: at most one signature motion outside the demo, and everything readable before scripts run (`motion-29`).

## Failures in agent-built marketing pages

1. The category word in the headline. Run the swap test with a competitor’s name.
2. Tokens nobody chose: framework-default easing on every transition, indigo as the only accent, the same large radius on every box, gray body text.
3. Mixed languages: an editorial hero, a neon bento grid and a pastel pricing page. More than two radius families or more than one accent is the check.
4. A boxed hero screenshot with a glow, margins on all four sides.
5. A bento grid where several tiles show the same window chrome.
6. Fabricated proof. Every number and named customer must trace to the brief, the repo or a source; otherwise leave the element out until it is real.
7. Fade-in on scroll for every section, leaving content at `opacity: 0` without scripts, with reduced motion and in crawlers.
8. Gradient text and frosted glass with no reason recorded in `DESIGN.md`.
9. A feature grid of identical icon cards repeated three or six times.
10. Fake operating-system chrome at the wrong scale, and autoplay with no pause or reduced-motion path.

## Finish pass

Before showing anyone, run the eleven checks in `references/finish.md` (crops, dead space, repeated sections, unfinished copy, decorative devices, type, alignment, calls to action, payoff, completeness and data that agrees) at 1440 × 900, full page and 390 × 844. Fix every one that fails.

## Companion skills

These public skills do one job in this genre better than this playbook can. Use one if it is installed. If it is not, tell the person what it would do here and its install command, and install it only once they agree.

- `stageshow` by Benji Taylor: A hero demo, a feature-card still, a cursor walkthrough or a bento of product tiles, in a React project. Install: `npx skills add benjitaylor/skills --skill stageshow`
- `extract-taste` by Julien Thibeaut: The person says to make it feel like a named reference, and the direction needs that reference measured instead of guessed. Install: `npx skills add ibelick/skills --skill extract-taste`
- `filming-software` by Julien Thibeaut: A launch video or feature film for a marketing page. Install: `npx skills add ibelick/skills --skill filming-software`
- `link-previews` by Josh Puckett: Launching or redesigning a public site that has no per-page share images. Install: `npx skills add joshpuckett/skills --skill link-previews`
- `interrupt-ui` by Emil Kowalski: The motion pass after a build, for menus, sheets, toasts and toggles. Ask it with the target and the job in one message. Install: `npx skills add emilkowalski/skills --skill interrupt-ui`
- `fix-layout-shift` by Emil Kowalski: Font swaps, images without dimensions, numbers that change width, or any visible jump while a page loads. Install: `npx skills add emilkowalski/skills --skill fix-layout-shift`
- `prototype` by Emil Kowalski: The person wants to compare treatments of one component before committing to it. Install: `npx skills add emilkowalski/skills --skill prototype`
- `learn-taste` by Emil Kowalski: The end of a direction session, so the corrections the person made become part of DESIGN.md. Install: `npx skills add emilkowalski/skills --skill learn-taste`
- `viewport-audit` by Jakub Krehel: A responsive pass across many breakpoints on a running app. Install: `npx skills add jakubkrehel/skills --skill viewport-audit`
- `core-web-vitals` by Addy Osmani: A page fails Core Web Vitals, or a heavy hero or motion layer needs a performance check before launch. Install: `npx skills add addyosmani/web-quality-skills --skill core-web-vitals`

## Rules cited

Each rule’s file holds its Do and Don’t examples, why it works and how to check it.

- `typo-2` Check letter spacing on uppercase labels (`references/rules/typo-2.md`)
- `typo-3` Set line height for paragraphs (`references/rules/typo-3.md`)
- `typo-7` Line up amounts in a column (`references/rules/typo-7.md`)
- `typo-15` Stop tightening headline letters before they touch (`references/rules/typo-15.md`)
- `layout-10` Use larger gaps between sections (`references/rules/layout-10.md`)
- `layout-13` Reserve space for media before it loads (`references/rules/layout-13.md`)
- `layout-14` Keep the subject in the crop at every ratio (`references/rules/layout-14.md`)
- `comp-1` Prioritize the next action (`references/rules/comp-1.md`)
- `comp-14` Navigate with links, act with buttons (`references/rules/comp-14.md`)
- `comp-15` Show the product doing what the headline promises (`references/rules/comp-15.md`)
- `motion-17` Preserve feedback with reduced motion (`references/rules/motion-17.md`)
- `motion-29` Show ready controls on first paint (`references/rules/motion-29.md`)
- `a11y-6` Let people pause what moves or updates on its own (`references/rules/a11y-6.md`)
