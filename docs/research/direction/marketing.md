# Marketing sites: design languages by market

This is the research behind the marketing genre playbook. It covers product homepages, landing pages, pricing pages and launch pages as they stood in December 2026. It names six design languages, maps which markets expect each one, and gives values an agent can build from and checks a reviewer can run.

## How this was gathered

On 9 December 2026 I loaded 50 live marketing pages in headless Chromium at 1440 × 900. I read computed styles from the DOM: the hero headline's family, size, weight, line height and tracking, the body text, the first filled call to action, header height, and the radius on every visible box. A second pass scrolled each page to the end and tallied font sizes, line heights and text colours by character count, so the numbers show what visitors actually read rather than what a stylesheet happens to declare. That tally ignores any size used for fewer than 40 characters on a page, so a short hero headline can be missing from a site's scale; where that happens, the hero size is given separately from the first pass. I also downloaded each homepage's HTML and linked CSS and counted `@font-face` families, radii, durations and easing curves, and took first-screen screenshots.

Two labels are used throughout.

- **Observed** means I measured it on the live page or read it in that page's shipped source on that date. Sites change, so recheck before you quote a value as current.
- **Recommended** is my judgement, drawn from the observations.

Limits. Computed styles come from one viewport, one locale and one moment. Several sites had a consent dialog over the hero. The CSS tallies only cover stylesheets linked from the HTML, so styles bundled into JavaScript were missed; Linear's are the main example. Where a number came from that tally rather than from the DOM, the text says so. Frame.work and Snowflake returned bot challenges and are not used.

## The market in December 2026

Three things stood out across all 50 pages.

**1. Headlines have converged on agents (observed).** Several first screens and top headings use the same word:

| Site | First-screen headline (observed) |
| --- | --- |
| vercel.com | Agentic Infrastructure |
| attio.com | Welcome to agentic revenue. |
| linear.app | The product development system for teams and agents |
| railway.com | Let agents ship products as fast as they write code |
| ramp.com (first section heading) | One platform for all of finance. Agents for every workflow, working 24/7. |
| warp.dev | The software factory infrastructure platform |
| mercury.com (news heading) | Building banking for the agentic era |

A headline built on the category's word of the year passes the swap test for every company in that category, which means it fails it. The sites that stand apart lead with a claim only they could make: Tailscale's "Maybe don't put it on the public internet.", Flighty's "Get the truth when you travel", Stripe's revenue framing with its live GDP counter.

**2. Serif display faces have spread from AI brands into developer tools and fintech (observed).** `@font-face` declarations in the shipped CSS:

| Site | Serif loaded | Where it is used |
| --- | --- | --- |
| granola.ai | Quadrant | Hero, 86.4px |
| resend.com | Domaine | Hero, 96px, on black |
| zed.dev | IBM Plex Serif | Italic hero, 44.8px |
| mercury.com | Tiempos Headline | Loaded alongside its own Arcadia faces |
| attio.com | Tiempos Text | About 1% of visible text |
| raycast.com, warp.dev | Instrument Serif | Loaded; accents |
| ouraring.com | Editorial New | Hero, 80px |

Design press has reported the same move, mostly about AI brands: [Creative Bloq](https://www.creativebloq.com/design/fonts-typography/why-ai-brands-are-obsessed-with-serif-fonts) and [Monotype](https://www.monotype.com/company/thought-leadership/why-ai-brands-are-obsessed-serif-fonts), which sells serifs. In June 2026 [DesignRush](https://www.designrush.com/agency/website-design-development/trends/ai-startup-homepage-design) described AI startup homepages as cream and warm grey, set in sans headlines with serif accents, over abstract blurred gradients. Treat those explanations as commentary. The spread itself is what I measured. Recommended: a warm serif no longer sets an AI product apart. It is now the expected look.

**3. The dark "Linear look" is still the developer-tool default, and it is still widely copied (observed and reported).** Linear, Raycast, Resend, Oxide, Warp, Retool and Ghostty all ship near-black first screens. Commentary such as [this Linear breakdown](https://webtrends.pages.dev/posts/linear-landing-page-breakdown) and [brainy.ink](https://brainy.ink/paper/why-every-saas-looks-the-same-2026) argues that copies get the structure backwards: they centre a large screenshot inside a glowing frame, where Linear runs flat dark with one accent. That matches the screenshots. Linear's hero has no glow, and its product window starts below the fold line and is cropped by it.

Smaller observations:

- **Call-to-action height follows the audience (observed).** Sites for engineers use 28–40px buttons: Oxide 32, Raycast 36, Tailscale 36, Vercel 40, Mercury 40, Linear's pricing 40. Consumer and enterprise sites use 44–54px: Apple 44, Stripe 48, Monzo 48, Headspace 48, Resend 48, Duolingo 50, Ramp 52, Rippling 54. Template-built pages go taller still: Plausible 58, Obsidian 60.
- **Consent dialogs cover the hero (observed).** On the first load, Granola, Nothing, Monzo, Rivian, Oura and ElevenLabs had a consent dialog over part of the headline or the product. Design the first screen with the banner showing, because that is how first-time visitors see it.
- **Display type is tracked tight unless it is heavy caps (observed).** Every hero above 48px in a grotesk had negative tracking, from −0.005em (Apple) to −0.06em (Vercel). The exceptions were Wise's 800-weight caps and Datadog.

## The six languages

| # | Language | One idea |
| --- | --- | --- |
| 1 | Product-led proof | The product's own interface is the argument, shown at working density. |
| 2 | Technical instrument | The page reads like a spec sheet or a terminal: mono labels, hairlines, numbers. |
| 3 | Warm editorial | A serif headline and calm prose carry the page, with the product kept small. |
| 4 | Object and photograph | One physical or rendered object, photographed or lit like a studio shot, with few words. |
| 5 | Expressive brand | One owned colour, heavy or rounded type, and characters or lifestyle imagery. The brand is the hook. |
| 6 | Institutional proof | Named customers, numbers and a demo button. The page argues that it is safe to buy. |

### Market map

**E** = expected (visitors arrive assuming it). **B** = a break that has paid off, with an observed example. A dash means a rare or risky fit.

| Market | Product-led proof | Technical instrument | Warm editorial | Object and photograph | Expressive brand | Institutional proof |
| --- | --- | --- | --- | --- | --- | --- |
| Developer tools | E (Linear, Raycast, Zed) | E (Vercel, Oxide, Ghostty) | B (Resend serif on black; Zed's serif italic) | – | – | E above roughly $50k ACV (Vercel enterprise, Warp) |
| AI products | B (Granola puts a real notes window beside its serif; Perplexity's homepage is the product) | B for APIs (ElevenLabs API section) | E, now crowded (Granola, ElevenLabs, Runway) | – | – | E for enterprise lines |
| Fintech, consumer | – | – | – | – | E (Wise, Monzo) | Trust bars still required (Wise lists its regulator on the homepage) |
| Fintech, business | E (Ramp's card and ticker) | – | B (Mercury, dark and editorial at 120px) | – | – | E (Stripe) |
| Consumer apps | E for utilities (Flighty, Things) | – | – | E (Flighty's phone in hand) | E (Duolingo, Headspace) | – |
| Hardware and premium | – | B (Oxide's rack render and mono; Nothing's dot-matrix face) | E for wellness (Oura) | E (Apple, Teenage Engineering, Rivian) | B (Playdate) | – |
| B2B enterprise | B (Attio) | – | Rising | – | – | E (Rippling, Datadog, Retool) |
| Indie and solo | E (Plausible's live dashboard, Things) | E for terminal tools (Ghostty) | E for writing tools (iA) | – | E (Buttondown, Panic) | – |

**When breaking expectation pays (recommended, from the B cases above):**

1. **Break one axis and keep the trust conventions.** Mercury breaks fintech's blue and white with a dark, editorial page, but keeps the FDIC disclaimer on the first screen, an email field and a plain "Open account" button (observed). Resend breaks the developer-tool grotesk with a serif, but keeps Inter for body text, Commit Mono for the 16% of text that is code, and a dark field (observed). In each case the type changed and the trust conventions stayed.
2. **Break where the category has converged.** A serif means nothing among AI brands now. Dark-with-glow means nothing among developer tools. A break there gets noticed. A break in a market that has not converged mostly reads as wrong.
3. **Break toward the product's real material.** Oxide sells a rack, so it shows the rack and writes like its own spec sheet. Tailscale sells peace of mind about networks, so it uses beige (#F9F7F6) and a joke headline (observed). Neither break is arbitrary.
4. **Don't break on a high-stakes, low-awareness page.** A bank nobody has heard of, a security product before its first audit, healthcare: these need the expected language plus proof.

---

## 1. Product-led proof

**Idea.** The product's own interface, shown at real working density and cropped with intent, is the main argument. Copy is short because the screen does the work.

### Fit signals

| Signal | Fits when |
| --- | --- |
| Audience | The buyer is also the user (engineers, designers, PMs, operators) |
| Frequency of use | Daily or hourly. The interface is what they will live in. |
| Information density | High inside the product frame, low in the copy around it |
| Trust stakes | Medium. Trust comes from craft ("if the site is this careful, the tool is"). |
| Brand personality | Precise, fast, quietly confident |
| What reveals the fit | The repo has a real app with a mature component library and tokens; the brief mentions keyboard shortcuts, speed, workflows, "built for"; competitors are tools with visible UI; a changelog exists and ships weekly |

### Exemplars

| Site | What to study |
| --- | --- |
| [linear.app](https://linear.app) | The hero product window starts below the headline and is cut off by the fold. Measure the 64px headline over 15px secondary copy at #8A8F98. Note how little accent colour there is: the visible text is 33% #D0D6E0, 30% #8A8F98, and Berkeley Mono makes up 16% of characters (observed). |
| [attio.com](https://attio.com) | A light take on the same idea. The product window has real data ("Good morning, Alex"), and the headline is 64/60.8 interDisplay at weight 600. Tiempos Text appears as a serif accent on about 1% of text (observed). |
| [raycast.com](https://www.raycast.com) | Dark, with one red diagonal brand mark behind the headline. The 36px "Download for Mac" button sits over two small mono lines about platform support and installing. Radii cluster at 10–12px, and easing is cubic-bezier(.23,1,.32,1) at .3s (observed). |
| [plausible.io](https://plausible.io) | The indie version: a real dashboard under the hero and a "View live demo" link to the real product (observed). It uses a system-ui stack and Tailwind defaults (indigo #5850EC button, 150ms default easing), which shows that the proof matters more than custom tokens. |
| [zed.dev](https://zed.dev) | Two real product windows side by side under a serif headline. The UI text is 11–13px, which makes these the densest frames in the sample (observed). |

### Values

| Token | Value |
| --- | --- |
| Type | One neo-grotesk for UI and copy, plus a mono for code, shortcuts and IDs. Observed: Linear uses Inter Variable and Berkeley Mono; Raycast uses Inter and Geist Mono; Attio uses Inter, Inter Display and JetBrains Mono. Free alternatives: Inter or Geist. In place of Berkeley Mono (paid), use JetBrains Mono, Commit Mono or Geist Mono. |
| Base size | Observed: marketing copy at 15–16px; the text people read most on Linear's page is 13–15px. Recommended: 16px for prose and 13px for UI inside frames, with the product shown at 1:1 or slightly reduced, never below 0.75 scale. |
| Scale | Observed on Linear: 12, 13, 14, 15, 16, 24, 32, 48, 64. That is tight steps at UI sizes and roughly 1.33 at display sizes. Recommended: a two-part scale, about 1.125 up to 16px and 1.333 above. |
| Line height | Observed: 64/64 (1.0) for the hero; 1.5–1.71 at 13–15px. Recommended: 1.0–1.1 for display and 1.5–1.6 for copy. |
| Tracking | Observed: −1.408px on Linear's 64px heading (−0.022em); −1.28px on Attio and Raycast's 64px (−0.02em). |
| Density | Observed: nav 57–73px; buttons 28–40px; Linear's section pill is 28px high with 7px padding. Recommended: buttons 36–40px with 12–14px horizontal padding; product frames at real row heights (32–36px rows in lists). |
| Radius | Observed: Linear 8, 12 and pill; Raycast 10–12; Attio 8 and 12. Recommended: 8–12px on frames and cards, pills only for the main CTA or tags. |
| Borders or shadows | Recommended: in dark mode, 1px borders at 6–10% white, or an inset ring. Observed: Linear's button uses inset 0 0 0 1px rgba(255,255,255,.03) over a 5% white fill. Shadows mainly on floating product windows. |
| Colour | Observed: near-black (#08090A Linear, #07080A Raycast) or near-white; text in three greys; accent on under 5% of text. Recommended: one accent, used only for state in the product frame and the main CTA. |
| Imagery | Real or faux product UI only. No stock photos and no abstract 3D. |
| Motion | Observed: Linear's loops run at 1600, 2800 and 3200ms; hover is 160ms with cubic-bezier(.25,.46,.45,.94). Recommended: motion lives inside the product frame as a scripted demo (see the hero demo section). Headline and nav stay still. Hover 120–160ms ease-out. Nothing bounces. |

### Signature moves

1. A product window larger than the viewport, cropped by the fold or the page edge, so it reads as a real workspace rather than a thumbnail.
2. Real strings only where the story is (one issue title, one name); everything else at real density but unreadable or placeholder.
3. Section labels set as product UI: a 28px pill with a keyboard hint, a changelog date, a mono ID.
4. A changelog or "recently shipped" block on the homepage, as proof of momentum (observed on Linear and Vercel).

### How agents fake it, and how to detect it

| Sloppy version | Detect in code | Detect in a screenshot |
| --- | --- | --- |
| A screenshot centred in a rounded card with a purple glow behind it | `box-shadow` with a coloured blur over 40px on the hero image; `rounded-2xl` on an `<img>` of the app | The whole app fits inside the frame with margins on all sides |
| A wireframe of grey bars posing as the product | Faux UI with no text nodes, or with every row the same width | Nothing in the frame could be read as this product |
| Fake product text in every cell, all readable | Over 40 text nodes in the frame, all real words | Your eye tries to read the demo instead of the headline |
| Accent colour everywhere in the frame | Accent hex used on more than 3 kinds of element | More than one coloured region in the frame |
| A dark theme with a light-theme product | Product tokens and page tokens don't match | The frame looks pasted in from another site |

---

## 2. Technical instrument

**Idea.** The page reads like documentation for a precision instrument: monospace labels, hairline rules, small radii, numbers with units, diagrams. Restraint is the brand.

### Fit signals

| Signal | Fits when |
| --- | --- |
| Audience | Infrastructure, platform and security engineers; hardware buyers with a technical background |
| Frequency of use | Ranges from constant (a terminal) to rare but critical (a rack purchase) |
| Information density | High: specs, benchmarks, architecture |
| Trust stakes | High. Being wrong costs outages or money. |
| Brand personality | Exacting, honest, engineering-led, sometimes dry humour |
| What reveals the fit | CLI install commands; an API-first product; open-source repo; benchmarks in the README; hardware specs; terms like latency, throughput, uptime, SOC 2; no consumer-facing UI to show |

### Exemplars

| Site | What to study |
| --- | --- |
| [oxide.computer](https://oxide.computer) | GT America Mono makes up 22% of visible text, and radii are only 1px, 2px and 4px (observed). The headline is SuisseIntl 65/65 at weight 400, tracked −0.025em. Cookie buttons are 11px uppercase mono with 0.5px tracking. A terminal panel sits next to a lit render of the rack. |
| [vercel.com](https://vercel.com) | Geist at 64/64, weight 400, tracked −3.84px (−0.06em). Apart from the 64px hero, text appears at only five sizes: 13, 14, 16, 24 and 56. Text is 54% #4D4D4D and 42% #171717, with blue #0070F3 on 1% (observed). A single black triangle stands in for hero art. |
| [ghostty.org](https://ghostty.org) | The whole hero is an animated ASCII figure in a terminal window. JetBrains Mono over Pretendard. One blue-bordered button (#3551F3, 6px radius) (observed). |
| [planetscale.com](https://planetscale.com) | Section headings read like a benchmark report: Performance, Uptime, Cost, Security (observed). |
| [tailscale.com](https://tailscale.com) | A warm break inside this language: beige #F9F7F6, Inter 64/70.4 at weight 500, a mono face (mdio) for labels, and a joke headline (observed). |

### Values

| Token | Value |
| --- | --- |
| Type | A neutral grotesk and a mono, with the mono carrying a real share of the text (15–25%). Observed: Oxide uses SuisseIntl and GT America Mono; Vercel uses Geist and Geist Mono. Free alternatives: in place of Suisse Int'l, use Inter or Hanken Grotesk; in place of GT America Mono, use Geist Mono or IBM Plex Mono. Geist and Geist Mono are free (OFL). |
| Base size | Observed: Oxide's most-read sizes are 12, 14 and 16px; Vercel's are 14 and 16. Recommended: 15–16px body, 11–12px mono labels in uppercase with +0.04em tracking. |
| Scale | Observed: Oxide uses 10, 11, 12, 14, 16, 18, 20, 25, 36, 50, plus the 65px hero (about 1.25 in the middle of the scale, widening at the top). Vercel jumps from 24 to 56 and then to the 64px hero. Recommended: 1.25, with one deliberate jump to the hero. |
| Line height | Observed: 1.0 hero; 1.29–1.38 at 14–16px (Oxide); 1.43–1.5 (Vercel). Recommended: 1.0–1.05 display, 1.4–1.5 copy, 1.0–1.2 for mono labels. |
| Tracking | Display −0.025em to −0.06em. Uppercase mono +0.04em (observed: Oxide's 11px labels at 0.504px). |
| Density | Observed: Oxide's nav is 60px and its buttons 32px. Recommended: 32–36px buttons; 1px rules every 8px multiple; tables for specs. |
| Radius | 0–4px (observed: Oxide 1, 2 and 4px; Vercel 6px). |
| Borders or shadows | Borders only. A visible grid of 1px lines is the signature on several sites. No soft shadows. |
| Colour | Observed: Oxide uses oklch neutrals (background 0.162, text 0.606, 0.717 and 0.9) with green as the only hue. Vercel has accent on 1% of text. Recommended: mono neutrals plus one signal colour used like an LED, for status and the CTA. |
| Imagery | Diagrams, terminal sessions, renders lit like a datasheet, ASCII. Never stock photos. |
| Motion | Observed: Ghostty animates ASCII frames; Oxide's transitions are 200–300ms with cubic-bezier(0,0,.2,1). Recommended: typed or stepped motion (terminal output, counters, packet paths); 150–200ms ease-out for UI; `steps()` timing for terminal effects. Never springy, never parallax. |

### Signature moves

1. Mono as a voice, not decoration: labels, units, section numbers, the install command.
2. Numbers with units on the first screen ("2-hour setup" on Oxide, observed), each one checkable.
3. A visible grid or hairline structure that the layout snaps to.
4. One real command or API call, with a copy button that works.

### How agents fake it, and how to detect it

| Sloppy version | Detect in code | Detect in a screenshot |
| --- | --- | --- |
| A fake terminal with a blinking cursor and a command that doesn't exist | The command in the hero isn't in the README or docs | `npm install` of a package name nobody published |
| Green-on-black "hacker" styling for a product its buyers never see code in | A mono font on body copy; #00FF00-like accents | Matrix-style colours on a sales tool |
| Mono everywhere, including long paragraphs | `font-family: monospace` on `<p>` longer than two lines | Ragged, slow-reading prose |
| Invented benchmarks ("10x faster") | Numbers with no source link or methodology | Round-number multipliers with no unit |
| Grid lines drawn but nothing aligns to them | Decorative background grid with content offset from it | Text baselines don't meet the rules |

---

## 3. Warm editorial

**Idea.** A serif headline and calm, well-set prose carry the page. Colour is warm and quiet. The product shows up small and late, like a figure in an essay.

### Fit signals

| Signal | Fits when |
| --- | --- |
| Audience | Knowledge workers, writers, founders, buyers of products whose output is text or judgement |
| Frequency of use | Daily but light-touch (notes, writing, banking for a startup) |
| Information density | Low on the page; the argument is in sentences |
| Trust stakes | Medium to high. Warmth stands in for "this won't misuse you or your data". |
| Brand personality | Thoughtful, humane, literate, slightly premium |
| What reveals the fit | The product's output is prose (notes, writing, summaries, voice); the brief uses words like calm, thoughtful, human, craft; the founder writes long posts; there is no dense UI to show yet |

### Exemplars

| Site | What to study |
| --- | --- |
| [granola.ai](https://www.granola.ai) | A Quadrant headline at 86.4/80.35. That is a line height of 0.93, tracked −0.02em. Body text is Melange, and the most-read size is 18px at 1.78 line height. Text is #292929 and the warm grey #72726E. A real notes window and a video-call tile sit beside the headline (observed). |
| [resend.com](https://resend.com) | Dark editorial: Domaine at 96/96 on black, Inter 18/27 at #A1A4A5, Commit Mono for code (16% of text), and a lit 3D render (observed). |
| [mercury.com](https://mercury.com) | Arcadia Display at 120/108, weight 500, on a deep violet gradient. A 40px pill CTA in #5266EB. The FDIC disclaimer is visible at 12px on the first screen (observed). |
| [ia.net](https://ia.net) | Body at 22px with 36.3px line height (1.65), the largest reading size in the sample. The product appears as one line of text in a writing window (observed). |
| [ouraring.com](https://ouraring.com) | Editorial New at 80/88, weight 300, tracked −4px (−0.05em), over warm cream with hand photography. This is the bridge to language 4 (observed). |

### Values

| Token | Value |
| --- | --- |
| Type | A display serif for headlines and a humanist or neutral sans for text, or a text serif for long reading. Observed: Granola uses Quadrant and Melange; Resend uses Domaine and Inter; Mercury uses Arcadia Display and Arcadia; Zed uses Plex Serif and Writer. Free alternatives: in place of Tiempos, Newsreader or Source Serif 4; in place of Domaine or Editorial New, Instrument Serif (condensed display) or Fraunces at low softness; for text, Literata. Instrument Serif is already loaded on Raycast and Warp (observed), so it reads as current but common. |
| Base size | Observed: 18px (Granola, ElevenLabs), 22px (iA). Recommended: 18–20px body. |
| Scale | Observed: Granola spans 10 to 108px, with a big jump from 48 to 108. Recommended: a modest 1.2 scale for text and one display size two to three steps above the next heading. |
| Line height | Observed: 0.9–0.93 for display (Mercury 0.9, Granola 0.93); 1.6–1.78 for body. Recommended: 0.95–1.05 for a serif display, 1.6–1.7 for body. |
| Tracking | Display −0.01em to −0.02em for serifs. Light-weight serifs can go to −0.05em (Oura, observed). Body 0. |
| Density | Low: section padding 120–160px at desktop (recommended); measure 60–70 characters. |
| Radius | Observed: Granola uses pill buttons with 4–16px boxes; iA uses pills and 12px. Recommended: pill CTAs, 4–8px images. |
| Borders or shadows | Hairlines in warm grey; one soft shadow at most, under the product window. |
| Colour | Off-white or cream (#F7F7F2 chip on Granola, #FDFCFC on ElevenLabs, observed), warm near-black text, one muted accent. Dark variant: true black with warm greys (Resend). |
| Imagery | A small product window, hand-made illustration, documentary photography. Never AI-generated gradients standing in for "intelligence". |
| Motion | Observed: Granola's easing is cubic-bezier(.16,1,.3,1), with durations of 0.33, 0.5, 0.6 and 0.92s. Recommended: little motion. One 400–600ms ease-out reveal of the product, with text already in place on load. No parallax, no scroll-triggered fades on paragraphs. |

### Signature moves

1. A display serif at a size that dominates (80–120px) with tight leading, set in sentence case.
2. A reading-sized body (18–22px) with generous leading: the page invites reading.
3. The product shown as a single artefact (one note, one email, one line of text) rather than a full UI.
4. Real authorship: a founder letter, a manifesto link, a named team.

### How agents fake it, and how to detect it

| Sloppy version | Detect in code | Detect in a screenshot |
| --- | --- | --- |
| A serif dropped onto a generic SaaS layout (three icon cards, logo wall, gradient) | Serif only in the `<h1>`; `rounded-2xl` cards with Lucide icons below | The top looks like a magazine, the rest like a template |
| Beige plus serif plus blurred orb, with no product | No product image in the first two screens; `blur(` over 60px on decorative divs | You can't tell what the product does by scrolling once |
| A light serif at 14–16px for body copy | Display serif used below 20px | Thin, spindly text |
| Fake warmth in the copy ("We believe in humans") | Copy contains no product noun in the first 50 words | Swap test: any company could sign it |
| Leading too loose on display | Line height ≥1.2 on a serif over 64px | Headline lines float apart |

---

## 4. Object and photograph

**Idea.** One object, either a real product photographed or rendered like a studio shot, fills the screen. Words are few, large and confident. Scrolling reveals the object rather than the features.

### Fit signals

| Signal | Fits when |
| --- | --- |
| Audience | Consumers buying a physical product, or the premium end of any market |
| Frequency of use | A considered purchase, made once |
| Information density | Very low per screen and very long overall (observed: AirPods Pro page 29,006px tall, OP-1 page 20,285px) |
| Trust stakes | Price-driven. The page must justify a premium. |
| Brand personality | Confident, crafted, aspirational |
| What reveals the fit | The product is physical or has a hero render; the brief has prices with hardware SKUs; there are photo or 3D assets in the repo; the brand has a design language for the object itself |

### Exemplars

| Site | What to study |
| --- | --- |
| [apple.com/airpods-pro](https://www.apple.com/airpods-pro/) | SF Pro Display at 64/68, weight 600, tracked −0.009em. Body text 17px with 25px line height. A 980px-radius "Buy" pill in #0071E3 and a price chip pinned to the first screen. Sixteen `<video>` elements, and a pause control on the autoplaying hero video (observed). |
| [teenage.engineering/products/op-1](https://teenage.engineering/products/op-1) | A lowercase light headline ("the beauty of evolution.") in te-40 at about 53px, weight 300. The object is photographed on a grey (#F0F0EF) that matches the page, so it appears to sit on the page itself (observed). |
| [nothing.tech](https://nothing.tech) | A custom dot-matrix display face (Ndot) and NType82 headlines, with Geist and Geist Mono for UI on #F4F4F4 (observed). Here the type is part of the product's look. |
| [rivian.com](https://rivian.com) | The Adventure face at 72/72, tracked −3px (−0.04em), over full-bleed vehicle photography. A pill "Demo drive" CTA (observed). |
| [ouraring.com](https://ouraring.com) | Photography of the product being worn. The hand and ring carry scale and use (observed). |

### Values

| Token | Value |
| --- | --- |
| Type | One neo-grotesk family with optical sizes, or a custom face that echoes the object. Observed: Apple uses SF Pro Display and Text; Nothing uses NType82, Ndot and Geist. Free alternatives: SF Pro is licensed for Apple platforms, so on the web use the `system-ui` stack on Apple devices and Inter Display elsewhere. In place of a dot-matrix face, use Doto (Google Fonts). In place of Editorial New, use Instrument Serif. |
| Base size | Observed: Apple body is 17px with 25px line height (1.47) and −0.022em tracking, the most frequent value in its CSS. Recommended: 17–19px. |
| Scale | Observed Apple headline classes: 48px/1.083, 40px/1.1, 32px/1.125, all weight 600; the hero is 64–80px. Recommended: 1.2 steps with a hero at 4–5× body. |
| Line height | 1.05–1.1 display, 1.45–1.5 body. |
| Tracking | Apple's display is close to 0 (−0.002em to −0.009em) because SF Display is already tight. Recommended: follow the face's optical design; tighten only faces without optical sizes. |
| Density | Very low: one idea per screen-height. Observed: Apple's global nav is 44px; CTA pills are 39–44px with padding 8–11px × 15–21px. |
| Radius | Pills for actions (980px on Apple, 36px on Rivian, observed); 0 on photography, or the product's own corner radius on device frames. |
| Borders or shadows | None. Light and shadow belong to the photograph. |
| Colour | Black or white, or a studio grey that matches the photo background. A single system blue for action (Apple #0071E3). |
| Imagery | Real photography or physically lit renders at full bleed, served as AVIF/WebP with explicit dimensions; video for materials and motion. |
| Motion | Observed: Apple's UI uses cubic-bezier(.4,0,.6,1) at 320ms and .24s. Recommended: scroll-linked sequences that rotate or open the object, with the text block fixed while the object moves. Every autoplaying video needs a visible pause button. Reduced motion swaps the sequence for stills. Never move type and object at the same time. |

### Signature moves

1. The object at a size larger than feels safe, often cropped.
2. Photography whose background matches the page colour exactly, so there is no visible box.
3. Price and Buy on the first screen, small and calm.
4. A headline of 3–7 words that names a sensation or a fact, not a feature list.

### How agents fake it, and how to detect it

| Sloppy version | Detect in code | Detect in a screenshot |
| --- | --- | --- |
| Generated 3D blobs or a stock render standing in for a product that isn't physical | Hero image named `abstract`, `orb`, `3d`; no product in alt text | A shiny shape that is not the product |
| Photo on a white box over a grey page | Image background colour doesn't equal page background | A visible rectangle around the product |
| Scroll-jacking with no pause and no reduced-motion path | `wheel` listeners with `preventDefault`; no `prefers-reduced-motion` branch | The page fights the trackpad |
| Feature grid under a premium hero | Icon cards after the first screen | The premium feeling ends at the first scroll |
| Huge unoptimised hero media | Images over 500KB; no `width`/`height`; video without `poster` | Layout shift as the hero loads |

---

## 5. Expressive brand

**Idea.** The brand itself is the hook: one owned colour used at full saturation, heavy or rounded display type, and characters, illustration or lifestyle imagery. It promises that using the product will feel good.

There are two variants. In the **bold-colour** variant (Wise, Monzo), heavy type and one loud colour field carry the page. In the **illustrated** variant (Duolingo, Headspace, Buttondown, Playdate), characters and drawings carry it.

### Fit signals

| Signal | Fits when |
| --- | --- |
| Audience | Consumers, often mass market; creators; people who'd rather not think about the category |
| Frequency of use | Habitual (daily lessons, meditation, spending) |
| Information density | Low; one benefit per section |
| Trust stakes | Variable. In consumer finance and health, this must sit beside explicit regulatory and safety facts. |
| Brand personality | Friendly, bold, playful, opinionated |
| What reveals the fit | A mascot or illustration system already exists; the brand colour is distinctive and owned; the copy uses "you" and humour; the app is on phones first; the product reduces anxiety or makes a chore fun |

### Exemplars

| Site | What to study |
| --- | --- |
| [wise.com](https://wise.com/gb/) | Wise Sans at weight 800, 103.5/90.4 (line height 0.87), in uppercase. Lime #9FE870 on forest #163300, with the colours swapping on the CTA. Inter for body. Colour transitions use cubic-bezier(.8,.05,.2,.95) at .35s. Trust lines are section headings: "100% transparent", "Safe at every step", and on the India-locale homepage, "Regulated by the Reserve Bank of India" (observed). |
| [monzo.com](https://monzo.com) | MonzoSansDisplay at weight 800. The type scale follows a 1.25 ratio: 13, 16, 20, 25, 31, 39, 49, plus one 44px size (observed). Twenty-seven `<video>` elements of lifestyle footage, and a 48px white pill CTA. |
| [duolingo.com](https://www.duolingo.com) | A modest 32px bold headline. The owl and its characters do the shouting. Green #58CC02, a 50px CTA with 12px radius, and a language strip of flags (observed). |
| [headspace.com](https://www.headspace.com) | Apercu throughout. Radii 16, 24 and 32px. A 48px CTA with 32px radius and a hard bottom shadow (0 2px 0 rgba(65,61,69,.2)). Easing cubic-bezier(.32,.94,.6,1) at 150ms (observed). |
| [buttondown.com](https://buttondown.com) and [play.date](https://play.date) | Buttondown uses Auto Pro at weight 900, 96/96, with flat illustrations and a yellow quote highlight (#FEF08A). Playdate uses Roobert at 57px weight 700 around the yellow device (observed). |

### Values

| Token | Value |
| --- | --- |
| Type | A heavy or rounded display face with personality, plus a plain text face. Observed: Wise uses Wise Sans and Inter; Monzo uses its own Display and Text; Headspace uses Apercu. Free alternatives: for heavy display, Archivo at 800–900 (it has a width axis) or Bricolage Grotesque; in place of Apercu, Figtree; for a rounded friendly face, Nunito; in place of Roobert, Hanken Grotesk. |
| Base size | Observed: 16–20px (Monzo 16 and 20, Wise 16–20, Headspace 20). Recommended: 18px. |
| Scale | Observed: Monzo steps on a 1.25 ratio. Wise jumps to 89–104px. Recommended: 1.25, with a display size of 5–6× body for the bold variant. |
| Line height | Heavy caps 0.85–0.95 (Wise 0.87, observed); body 1.4–1.5. |
| Tracking | Heavy caps 0 or slightly positive; rounded display −0.01em to −0.03em (observed: Headspace −1.56px on 52px, which is −0.03em). |
| Density | Observed: CTAs 48–50px; nav 76–87px. Recommended: generous touch-sized targets; cards with 24–32px padding. |
| Radius | Large and consistent: 16–32px cards, pill buttons (observed on Headspace, Monzo and Wise). |
| Borders or shadows | Flat fills. Optional hard offset shadows (0 2px 0 or 0 4px 0) for a tactile press. No blur shadows. |
| Colour | One owned brand colour used as a field, not a tint (Wise lime, Monzo coral, Duolingo green). One dark partner colour. Status colours kept separate from the brand colour. |
| Imagery | A consistent illustration system or a consistent photographic style. Never mix clip-art styles. |
| Motion | Recommended: springy with mild overshoot for characters and buttons (for example a spring with stiffness 300 and damping 20, or cubic-bezier(.34,1.56,.64,1) at 300–400ms); press feedback by moving 2px down onto its hard shadow. Text never bounces; only characters and controls do. |

### Signature moves

1. The brand colour as a full-bleed field, with type in its partner colour.
2. A display face at weight 800–900, or a rounded face, that no competitor uses.
3. Characters or people doing the benefit, not posing next to it.
4. Trust facts written in the same bold voice ("Regulated by…", "Safe at every step", observed on Wise).

### How agents fake it, and how to detect it

| Sloppy version | Detect in code | Detect in a screenshot |
| --- | --- | --- |
| Emoji as icons and illustration | Emoji characters in headings or feature cards | 🚀 ✨ in a feature grid |
| Mismatched stock illustrations (several styles on one page) | Illustration files from different sources/naming schemes | Different line weights and palettes between sections |
| Rainbow palette with no owned colour | More than 4 saturated hues used at similar area | Nothing reads as "their" colour |
| Bounce on everything, including text | Spring or overshoot on headings and paragraphs | Text wobbles on load |
| Playful styling for a high-stakes product without trust facts | No regulator, security or guarantee text on the first two screens | A cartoon bank |

---

## 6. Institutional proof

**Idea.** The page argues that buying is safe. It shows who already trusts the product (named logos, case studies with numbers, analyst badges, ratings), has a structured feature tour, and leads to "Talk to sales" or a demo.

### Fit signals

| Signal | Fits when |
| --- | --- |
| Audience | Buying committees: an economic buyer, IT, security, finance |
| Frequency of use | The buyer may never use it; users do, daily |
| Information density | Medium-high, spread across many sections (Stripe uses 14 font sizes from 8 to 48px, observed) |
| Trust stakes | Highest: contracts, compliance, careers on the line |
| Brand personality | Assured, global, serious, polished |
| What reveals the fit | "Request a demo" or "Contact sales" in the brief; SSO/SAML, SOC 2, HIPAA; enterprise pricing tier; named customers with permission; a sales team |

### Exemplars

| Site | What to study |
| --- | --- |
| [stripe.com](https://stripe.com) | Söhne at 48/55.2, weight 300, tracked −0.02em, with the headline in two colours (navy #061B31, then slate). A logo row directly under the hero, an animated gradient canvas and a live "Global GDP running on Stripe" counter. Radii 4–6px; transitions .3s cubic-bezier(.25,1,.5,1) (observed). |
| [rippling.com](https://www.rippling.com) | Basel at 48/52, weight 500, on plum. An orange #FFA81D "See a demo" button, 54px high with 4px radius, attached to an email field. A ratings strip from software review sites under the form (observed). |
| [retool.com](https://retool.com) | Section headings are customer outcomes with numbers ("Ramp saved $8M and 20,000+ hours", observed). Saans at 72/75.6, weight 300. |
| [datadoghq.com](https://www.datadoghq.com) | An analyst-report banner at the very top, and a tilted dashboard render under a 68px headline (observed). |
| [ramp.com](https://ramp.com) | A product-led variant: a lime CTA on white, Lausanne 64/64, and a strip of live counters along the bottom of the hero (receipts processed, expenses reviewed, invoices processed, and so on). The counters roll their digits using the number-flow library (observed). |

### Values

| Token | Value |
| --- | --- |
| Type | One versatile grotesk with a light display weight. Observed: Stripe uses Söhne (weight 300 for display); Rippling uses Basel; Ramp uses Lausanne; Retool uses Saans at 300. Free alternatives: in place of Söhne or Lausanne, Inter Display or Geist; in place of Basel or Saans, Instrument Sans or Hanken Grotesk. |
| Base size | Observed: 16px (Stripe, Rippling 18px for intro text). Recommended: 16px body, 18–20px intro. |
| Scale | Observed: Stripe uses 8, 9, 10, 11, 12, 14, 15, 16, 18, 20, 22, 26, 32, 48, a fine scale for dense diagrams. Rippling uses 12, 15, 16, 18, 24, 30, 42, 48. Recommended: 1.2 with a hero of 48–64px. Enterprise hero type is smaller than in other languages because there is more to say. |
| Line height | 1.08–1.15 display (Stripe 1.15, Rippling 1.08, observed); 1.4–1.5 body. |
| Tracking | −0.015em to −0.02em on display. |
| Density | Observed: Stripe's header is 76px and its CTA 48px with 4px radius; Rippling's CTA is 54px. Recommended: 44–48px CTAs; sections of 96–128px; cards 24–32px padding. |
| Radius | Small and serious: 4–8px (observed: Stripe 4–6, Rippling 4, 8 and 12). |
| Borders or shadows | Soft layered shadows on product cards, plus 1px borders on tables and comparison grids. |
| Colour | A white or navy base, one brand accent on CTAs and key words (Stripe #533AFD on 4% of text, observed), slate greys for body. |
| Imagery | Product UI composites, customer logos, customer photos in case-study cards, diagrams of how money or data flows. |
| Motion | Observed: Stripe uses .3s cubic-bezier(.25,1,.5,1) and an animated gradient canvas behind the hero. Recommended: one ambient brand motion (gradient, globe, counter), and otherwise 200–300ms ease-out on interactions. Counters must use tabular figures. |

### Signature moves

1. A logo row directly under the hero, 6–8 real customers, monochrome, at equal optical size.
2. Case-study headings that are outcomes with numbers.
3. A visible security, compliance and trust section with specific certifications.
4. Two CTAs, self-serve and sales, with the sales one never hidden.

### How agents fake it, and how to detect it

| Sloppy version | Detect in code | Detect in a screenshot |
| --- | --- | --- |
| Invented customers, logos, stats or testimonials | Logo SVGs named `logo1.svg`; numbers not in any source file or brief | "Trusted by 10,000+ teams" for a pre-launch product |
| Logos at mixed sizes and colours | Logos with different heights and fills | A ragged logo row |
| Vague outcome copy ("Boost productivity") | Headings with no number and no noun from the product | Swap test passes for any vendor |
| Badges and certifications the company doesn't hold | SOC 2/ISO/HIPAA strings with no trust page | Compliance claims beside a waitlist form |
| Twelve sections of equal weight | Every section the same height and layout | Scrolling feels endless and flat |

---

## Hero demos and faux product UI

The bar is [Stageshow](https://benji.org/stageshow) by Benji Taylor (31 October 2026). It is a skill for building animated faux UI, written from reviewing many attempts side by side. I read it as of 9 December 2026. Its central rule is that "every motion has a cause". The rest of this section summarises it and adds my own recommendations.

### What Stageshow sets as the bar (observed on the page)

- **One idea.** The demo reads as a real product, simplified to what the viewer needs, framed with intent, and nothing moves without a cause.
- **Five failure modes.** *Too much*: real words in every cell, packed tight. *Too little*: a wireframe that doesn't read as a product. *Boxed*: the whole window shrunk into a card like a pasted screenshot. *Flat*: everything at the same weight. *Bland*: the brief's style never shows.
- **Workflow, mostly before code.** (1) Medium: still or animated, looping or once, where it sits and at what size. (2) Look: light, dark, blueprint or glass; one accent or mono; the chrome the product really has and its real icons. (3) Story: three to five beats. (4) Start from the closest worked example. (5) Screen: a few real strings, placeholder lines for everything else. (6) Choreograph: overlapping beats, staggered groups, a loop that ends exactly where it began. (7) Rehearse: film it, read every frame, check it at phone width, watch the loop seam.
- **Framing.** Decide the crop first. Windows run off the edge of the frame. Phones are cropped, never shown whole.
- **Chrome follows the product.** A native Mac app never gets a browser address bar. Traffic lights sit in the same place in every window. Fake iOS status bars with wrong-sized glyphs are called out as a tell.
- **Cursor.** Moves like a hand, in shallow arcs timed by distance, with visible presses. It changes shape over elements (I-beam, hand, grab, crosshair). One cursor style per site.
- **Mechanics.** Parts stay mounted while they transition rather than popping in. Numbers roll only the digits that change. A camera can push in on the key detail and pull back out without the scene changing. The payoff beat holds; the example script waits 2000ms.
- **Grids.** In a bento grid only a third to a half of the tiles show UI, window chrome appears once, and no two tiles of the same kind sit side by side.
- **Tokens.** Map the product's real colours, type, radii and spacing onto the demo, so it sits beside the real product without looking like a mock-up of it.
- **Checks.** Code review and a settled screenshot both miss the motion in between, where the bugs are (a pill that hops 4px, one frame where everything has faded out). Film the demo as a contact sheet and check for one-frame jumps and text that overflows its box.
- **Limits it states.** Checks catch mistakes, not dull ideas. Illustration and photography should be made by hand and dropped in.

### Rules for this playbook (recommended)

1. **Script the story before building the screen.** Write the three to five beats as sentences ("A customer subscribes. The row lands in billing. MRR rolls up."). If a beat has no cause on screen (a cursor, a finger, an incoming event), cut it or add the cause.
2. **Use real tokens.** The demo uses the product's real font, colours, radii, icon set and copy voice. If the product has none yet, the demo defines them, and they go into `DESIGN.md`.
3. **Crop to the story.** Anything you crop out, don't build. A good default at 1440px: the window is 1.2–1.5× the width of its container, anchored to one corner, running off two edges.
4. **Keep reading density low.** At most five to eight readable strings in a hero demo. Everything else is placeholder bars at the right length and weight.
5. **Pace.** Recommended starting values: cursor travel 400–900ms scaled by distance; state changes 200–300ms ease-out; payoff hold 1500–2500ms; whole loop 6–12s. Overlap beats by 100–200ms so it never feels like a slideshow.
6. **Loop invisibly.** The last frame must equal the first. Undo on screen (the cursor reverses the change) rather than fading to black.
7. **Respect reduced motion and visibility.** With `prefers-reduced-motion: reduce`, show the payoff frame as a still. Pause when off-screen (IntersectionObserver) and when the tab is hidden. Provide a pause control if the loop is longer than 5 seconds; WCAG 2.2.2 requires a way to pause motion that lasts longer than that.
8. **Build it as DOM, not video, when it must theme, translate or stay sharp.** Use video for physical products and real recordings.
9. **Film it.** Capture frames every 50–100ms across one loop, plus a 390px-wide pass. Look for one-frame jumps, overlapping text and the loop seam.

### When to show the real product, faux UI, illustration or photography (recommended)

| Situation | Show | Why |
| --- | --- | --- |
| The UI is the differentiator and is mature (developer tools, productivity, analytics) | Real product: a screenshot at 2× DPR, or a live embed or demo link like Plausible's "View live demo" (observed) | Visitors are judging the thing they will use; any simplification looks like hiding |
| You need motion, theming, translation or crispness at any size, or the real UI is too dense to read at hero size | Faux UI built from real tokens | Control over the story without lying about the product |
| Pre-launch, or the UI is about to change | Faux UI of the core interaction only, labelled honestly ("Early preview") | Avoids promising screens that will not ship |
| The product is invisible (API, infrastructure, security, networking) | A diagram or a terminal session; a blueprint-style illustration of the flow | There is no screen; show the path data takes or the command people run (Tailscale, Oxide, observed) |
| Physical product | Photography or a physically lit render | People are buying the object |
| The benefit is emotional (health, money anxiety, learning) | Illustration or documentary photography of people, plus the app on a cropped phone | The outcome is a feeling; the app proves it is real |
| Never | AI-generated abstract 3D, a stand-in pebble, an orb or a stock gradient in place of the product | Stageshow names "a pebble standing in for the product" as a failure; it tells the visitor nothing |

---

## Pricing and launch pages by language

**Pricing (observed):**

- Linear's pricing page (product-led proof) has four columns: Free $0, Basic $10, Business $16, Enterprise Custom. Each has a "billed yearly" toggle and a checklist. Every column has a 40px pill button, and only Business's is filled.
- Tailscale's (technical) has a "MOST POPULAR" label, a monthly/annual switch and a comparison table of about 53 rows.
- Plausible's (indie) has four traffic-based tiers and a monthly/annual toggle on the homepage.
- Things (indie, one-off purchase) skips tiers entirely and shows one price per platform: $49.99 Mac, $9.99 iPhone, $19.99 iPad, $29.99 Vision Pro.

**Pricing (recommended):**

- Highlight exactly one tier.
- Set prices in tabular figures so the columns align.
- Put the billing period next to the number, not in a footnote.
- In institutional proof, keep "Contact sales" visible on every tier above self-serve.
- In expressive brand, show the price in the brand's voice, but never hide fees. Wise's "100% transparent" heading is the model (observed).

**Launch pages (recommended):** A launch page is a temporary extension of the homepage's language, not a new language. Raise the volume of the signature move rather than introducing a new style: a bigger product frame, a darker field, a dated changelog entry. Observed examples of this: Teenage Engineering's advent calendar runs in its usual catalogue grid; Rivian announced its December event in a homepage carousel slide rather than on a separate page.

---

## Genre-wide failure modes of agent-built marketing UI

Each failure comes with a check that a script or a reviewer can run.

1. **The category's word in the headline.** The `<h1>` contains "agent", "agentic", "AI-powered", "all-in-one", "platform", "supercharge", "unlock" or "seamless" without a product-specific noun. Check: run the swap test (put a competitor's name on it). Observed: six sampled sites put agents in a headline or a top section heading, and Warp's "software factory" makes the same pitch.
2. **Template tokens that nobody chose.** Every value is a framework default: 150ms cubic-bezier(.4,0,.2,1) on every transition, indigo-500/600 as the only accent, `rounded-2xl` on every box, gray-500 body text. Defaults alone are not the fault; Plausible and ElevenLabs ship Tailwind's default easing (observed). The fault is a page where no token was chosen. Check: count custom properties that differ from framework defaults. Zero means no direction.
3. **Mixed languages.** A serif editorial hero followed by a neon bento grid and a pastel pricing page. Check: list the font families, radius values and accent colours per section. More than two radius families or more than one accent means mixed.
4. **Boxed hero screenshot with a glow.** Check: the hero image has margins on all four sides of its container, plus a coloured blur shadow over 40px.
5. **Bento grid of identical windows.** Check: count tiles with window chrome. More than one is the Stageshow failure.
6. **Fabricated proof.** Invented logos, user counts, testimonials, ratings or certifications. Check: every number and every named customer must trace to the brief, the repo or a source. Otherwise use a visibly marked placeholder (`[customer logo]`). Never ship an invented one.
7. **Fade-in on scroll for every section.** Content starts at `opacity: 0` in server HTML, so it is invisible without JavaScript, with reduced motion, or in a screenshot crawler. Check: load with JavaScript disabled and with reduced motion. Every word must be visible.
8. **Display type with default tracking.** A grotesk headline at 48px or more with `letter-spacing: normal`. Check: computed style on the `<h1>`. Every grotesk hero I measured above 48px was tracked between −0.005em and −0.06em.
9. **Gradient text and glass for no reason.** `background-clip: text` on the headline, or `backdrop-filter` on cards that don't overlap anything. Check: grep. Each use needs a reason in `DESIGN.md`.
10. **Emoji and icon-library feature grids.** Three or six cards, each with an icon in a tinted square, a two-word title and a sentence. Check: identical card markup repeated three or more times with an icon as the first child.
11. **Fake operating-system chrome.** Status bars with wrong glyphs, an address bar on a native app, traffic lights at the wrong size. Check: compare against a real screenshot at the same scale.
12. **Untested first screen.** Nobody looked at the hero with the consent banner, at 390px, or at 200% zoom. Check: capture all three.
13. **Copy that is too long for the language.** Product-led and object languages need headlines of 3–9 words; institutional proof can run longer (Stripe's hero sentence is about 25 words, observed). Check: word count against the chosen language.
14. **Autoplay with no pause.** Check: every autoplaying `<video>` or loop over 5 seconds has a visible pause control and respects reduced motion.

## Picking a language from a brief

Run this in order and write down each answer in `DESIGN.md`.

1. **Name the visitor and what they came to decide.** Are they a user evaluating a tool, a buyer approving spend, or a consumer deciding whether to try something?
2. **Score the six signals from 0 to 2 for each language:** audience, frequency of use, density, trust stakes, personality, and evidence in the repo or brief (see each language's fit table).
   - A user evaluating a daily tool favours product-led proof.
   - Invisible infrastructure, or a technical buyer, favours technical instrument.
   - Output that is prose, or a brand built on thoughtfulness, favours warm editorial.
   - A physical product favours object and photograph.
   - A habitual consumer product with an owned mascot or colour favours expressive brand.
   - A buying committee favours institutional proof.
3. **Apply the hard constraints.**
   - No real UI exists: product-led proof drops to faux UI of one interaction, or loses to another language.
   - No permitted customer names: institutional proof cannot be used yet.
   - No photography budget or assets: object and photograph is out.
   - No illustration system: avoid the illustrated variant of expressive brand. Generated filler is worse than none.
4. **Check the market map.** If the top scorer is the market's expected language, use it. If two languages score within 2 points and one is a break listed as B for this market, consider the break, but only if the break is toward the product's real material (rule 3 under "When breaking expectation pays") and the trust conventions can be kept.
5. **Choose one signature move** from the chosen language's list, plus one thing only this product has: real data, its vocabulary, its output.
6. **Write the runner-up and why it lost.** If the person disagrees, the runner-up is the fallback.
7. **Set tokens from the language's values table,** then adjust to the brand's existing assets. The brand's own face and colour win over the table.
8. **Rehearse with the failure list above** and the chosen language's "how agents fake it" table.

**Tie-breakers (recommended).**

- When trust stakes are high, choose the language that shows more proof (institutional over editorial, product-led over expressive).
- When the product is young and the founder's voice is strong, choose editorial or expressive over institutional.
- When unsure between dark and light, use the product's own default theme.

## Sources

Live pages loaded on 9 December 2026 (computed styles, CSS and screenshots):

- **Developer tools:** [linear.app](https://linear.app), [linear.app/pricing](https://linear.app/pricing), [vercel.com](https://vercel.com), [raycast.com](https://www.raycast.com), [resend.com](https://resend.com), [supabase.com](https://supabase.com), [planetscale.com](https://planetscale.com), [oxide.computer](https://oxide.computer), [zed.dev](https://zed.dev), [ghostty.org](https://ghostty.org), [warp.dev](https://www.warp.dev), [railway.com](https://railway.com), [tailscale.com](https://tailscale.com), [tailscale.com/pricing](https://tailscale.com/pricing)
- **AI products:** [granola.ai](https://www.granola.ai), [elevenlabs.io](https://elevenlabs.io), [runwayml.com](https://runwayml.com), [perplexity.ai](https://www.perplexity.ai)
- **Fintech:** [stripe.com](https://stripe.com), [mercury.com](https://mercury.com), [ramp.com](https://ramp.com), [wise.com](https://wise.com/gb/), [monzo.com](https://monzo.com)
- **Consumer:** [duolingo.com](https://www.duolingo.com), [headspace.com](https://www.headspace.com), [flighty.com](https://flighty.com), [culturedcode.com/things](https://culturedcode.com/things/)
- **Hardware and premium:** [apple.com/airpods-pro](https://www.apple.com/airpods-pro/), [apple.com/macbook-pro](https://www.apple.com/macbook-pro/), [teenage.engineering](https://teenage.engineering), [teenage.engineering/products/op-1](https://teenage.engineering/products/op-1), [nothing.tech](https://nothing.tech), [rivian.com](https://rivian.com), [ouraring.com](https://ouraring.com), [play.date](https://play.date)
- **B2B enterprise:** [rippling.com](https://www.rippling.com), [retool.com](https://retool.com), [attio.com](https://attio.com), [datadoghq.com](https://www.datadoghq.com)
- **Indie and solo:** [plausible.io](https://plausible.io), [buttondown.com](https://buttondown.com), [ia.net](https://ia.net), [panic.com](https://panic.com), [obsidian.md](https://obsidian.md), [tldraw.com](https://tldraw.com)

Hero demos:

- [Benji Taylor, Stageshow](https://benji.org/stageshow), 31 October 2026

Commentary (interpretive, not measured):

- [Creative Bloq, "Why AI brands are obsessed with serif fonts"](https://www.creativebloq.com/design/fonts-typography/why-ai-brands-are-obsessed-with-serif-fonts)
- [Monotype, "Why AI brands are obsessed with serif fonts"](https://www.monotype.com/company/thought-leadership/why-ai-brands-are-obsessed-serif-fonts) (a type foundry, so it has a commercial interest)
- [DesignRush, AI startup homepage design](https://www.designrush.com/agency/website-design-development/trends/ai-startup-homepage-design), June 2026
- [Linear landing page breakdown](https://webtrends.pages.dev/posts/linear-landing-page-breakdown)
- [brainy.ink, "Why every SaaS looks the same"](https://brainy.ink/paper/why-every-saas-looks-the-same-2026)

Standard:

- [WCAG 2.2, Success Criterion 2.2.2 Pause, Stop, Hide](https://www.w3.org/TR/WCAG22/#pause-stop-hide)
