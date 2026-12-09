---
name: axiomui-portfolio
description: Picks and applies a design language for a personal site, portfolio, studio site or case study, where the work and a point of view must come through. Use when building or redesigning a designer or engineer portfolio, a studio homepage or a project write-up.
license: MIT
metadata:
  author: Nischal Skanda
  homepage: https://axiomui.nischal.fyi
  source: https://github.com/RexO77/axiomUI
  group: direction
---

# Portfolios

A portfolio is read for seconds on the index and minutes on one case study. The index must be scannable in one breath, each case study must stand alone, and the craft has to show in the site itself, because the reader is judging the person by it.

## The market now

- A personal domain is the canonical portfolio again, now that hosted profile services have wound down.
- Dated craft labs, where each entry is a working prototype with a month and a format label, are an active and respected format among design engineers.
- The most admired personal sites are typeset rather than decorated: a stepped size scale on a 4px grid, OpenType features turned on, one easing curve sitewide.

## Four languages

| Language | Idea | Fits |
|---|---|---|
| Quiet index | One narrow column of text: name, one positioning sentence, lists of work and writing | Designers and engineers with shipped work, writing or work under NDA |
| Craft lab | A collection of working interaction studies, each dated, so the reader feels the craft | People who build interactions in code and want to be hired for it |
| Studio showreel grid | Full-bleed case imagery, large grotesk type, filters by discipline and sector, credits | Agencies and studios pitching for commissions |
| Immersive experiment | The site is a real-time scene; the work is discovered inside it | Creative-technology teams who can keep it at 60fps |

## Pick the language

1. A team with clients and disciplines: studio showreel grid, unless the team sells real-time 3D, then immersive experiment.
2. A person who builds interactions in code and wants to be hired for that: craft lab, with a quiet index as the home page.
3. Real-time 3D or creative technology with the budget to run at 60fps: immersive experiment, always with an HTML version of every piece of content.
4. Everyone else (shipped products, writing, NDA work): quiet index, with case studies one click deep.
5. Fewer than three strong visual case studies rules out the studio grid; it exposes thin work. Nobody to maintain WebGL rules out the immersive experiment; a broken scene costs more than no scene.

## Quiet index

Study paco.me (a 640px column, a stepped size and leading scale, sections stacked as Building, Projects, Writing, Now, Connect), rauno.me (a token scale on a 4px grid and one snappy easing curve), emilkowal.ski (OpenType alternates and optical sizing set globally), leerob.com and brianlovin.com (serif reading text inside a minimal shell).

Values: one sans with features on (Inter with `cv01` and `ss03`, or Geist), optionally a serif for writing (Newsreader) and a mono for dates; 14–16px; a stepped scale on a 4px grid (10, 12, 14, 16, 20, 24, 32), at most three sizes on the index; leading 20px on 14px and 28px on 16px; one column 560–680px wide, rows 32–40px each holding a title and a one-line description, dates right-aligned in tabular figures; 48–64px between sections; radius 6px where any surface exists; no borders or shadows, hierarchy from gray value (`typo-9`); grayscale with no accent, or one accent on hover only, dark mode as a token swap (`color-8`); no imagery on the index, or small previews on hover; color and opacity transitions near 150ms on one easing curve, hover previews fading in within 150ms after a 100ms delay; the page itself never animates in.

Signature: a positioning sentence the person wrote, not a job title; every list row a specific title and description with a date; typography tuned at the feature level; one easing curve and duration family.

Faked: “Hi, I’m Alex 👋, a passionate designer and developer”; skill bars and a tech-logo grid; a typewriter headline; a gradient blob behind the name; project cards that lift on hover; a “Let’s work together!” block.

## Craft lab

Study rauno.me/craft (thumbnail, concrete title, month and year, and a link whose label names the format: prototype, production or essay), emilkowal.ski (interaction writing and demos in one minimal shell), joshwcomeau.com (staggered micro-timing on hover), jhey.dev (a demo-heavy site on a light framework).

Values: the quiet index’s type plus a mono for parameter readouts; 14–16px at 1.5; scale 1.2, because the demo is the hero, not a headline; a list or two-column grid of demo tiles at 4:3 or 16:10 with 16–24px gaps; each demo on a neutral stage with a 1px border or tint and a 12–16px radius, so component corners nest inside it (`comp-3`); shadows belong to the demos, not the page; a neutral page with color only inside demos; live components where possible, otherwise short silent loops with a visible play and pause and a poster frame loaded first; page chrome at 120–200ms; every demo has a reduced-motion variant rather than being switched off (`motion-17`), pauses off screen, and animates transform and opacity only (`sys-13`).

Signature: dated entries with a format label; live, interruptible demos rather than GIFs (`motion-12`); a one-line note on the detail that matters; readouts or toggles that expose the timing values.

Faked: a grid of polished shots with no working demos; videos autoplaying everywhere; demos that stutter on a mid-range phone or animate `top`, `left` or `width`; no dates; “Exploring the intersection of design and code.”

## Studio showreel grid

Study Pentagram’s work index (a filter phrased as a sentence, “We design [discipline] for [sector]”, sector tags on cards, the latest forty projects with a way to load more), Collins (slow, deliberate color transitions and one large radius used everywhere), Instrument (type sizes specified per design breakpoint), Koto (tiny labels and durations that land on whole frames at 60fps).

Values: a large grotesk for display and navigation (Geist, Inter Display, Instrument Sans, General Sans), optionally a serif for case-study text, a mono or condensed cut for labels; body 17–21px; scale 1.5 or more with display at 6–12vw, at 1.0–1.1 line height; a two-column feature grid alternating with three columns, thumbnails at one ratio per row, 16–32px gutters and an outer gutter of 2–4vw; radius 0 on imagery, or one large radius everywhere, never mixed; no borders or shadows; white or black ground and ink, with the clients’ work supplying the color; full-bleed case heroes and loops, mockups on real objects, credits on every case; image reveals and color changes at 300–800ms on custom ease-out curves, page transitions 400–600ms and interruptible, tile hover swapping the image or playing a loop; text never staggers in letter by letter.

Signature: discipline and sector filtering phrased as a sentence; case studies with credits and the client’s own results; one idiosyncratic timing system; display type so large it is also the navigation.

Faked: a centered “We craft digital experiences” hero; a logo marquee; a count-up stats row (“120+ projects · 15 awards”); a services accordion; equal shadowed cards; placeholder case studies with no credits or outcomes.

## Immersive experiment

Study Lusion (a restrained DOM layer in a mono HUD around a heavy scene), Bruno Simon’s portfolio (a playable scene whose interface keeps the same toy-like voice), Active Theory (nearly everything rendered in the canvas).

Values: one display grotesk plus a mono for HUD labels (Space Grotesk, Satoshi, IBM Plex Mono), or a face that matches the scene; viewport-relative sizes with a floor, such as `clamp(.875rem, 1vw, 2rem)`; labels 11–14px and one display moment at 8vw or more; fewer than 30 words per scene state; persistent controls (sound, menu, skip) in corners at 44px targets (`mobile-3`); pills for HUD controls; no borders or shadows in the DOM, depth lives in the render; the DOM in white or black only; compressed textures and meshes and a static poster fallback; UI ease-outs at 300–500ms, overshoot only if the scene is toy-like; the scene holds 60fps on a mid-range laptop and degrades by resolution, not by stutter.

Signature: content discoverable in the scene with a plain list one click away; mono HUD labels; sound behind an explicit toggle; a loader that reports real progress and finishes in under three seconds on broadband.

Faked: a spinning blob or particle field behind an ordinary portfolio; a 10 MB uncompressed model; a fake percentage loader; scroll-jacking that breaks Back; no content without WebGL.

## What every portfolio contains

Quiet means no decoration, never missing parts. Whatever the language, the first screen says who this is and what they want next, and the site has navigation to the work, writing and about; every case study visible as a titled entry, never hidden in an accordion; an about with history (roles, companies, years) or a résumé link; and a way to reach the person. Lead with the proof for the role they want: a design engineer leads with working prototypes, a product designer with a shipped case study. Name every employer and product that can be named; anonymity is for the NDA work only, and hiding everything reads as evasive. Work under NDA is described in words (the problem, their role, the hard decision, what shipped), never with invented numbers. Public case studies get a visual of the work, so the described NDA entries read as a deliberate contrast.

## The case study

1. Open with the outcome and the role in one line, in the reader’s terms: what changed, who used it, what you did. Then show the work.
2. Credit everyone who worked on it.
3. Show artifacts at true scale, at 1× or 2× with fixed dimensions (`layout-13`), not tilted mockups. Interactions as live embeds or short loops with controls.
4. Give dates and constraints: timeline, team size, platform.
5. Keep the story under about 1,500 words, with captions that say what to notice.

## Build order

1. Write the positioning sentence and the list of work with dates and one-line descriptions before choosing any type.
2. The index at 390 × 844 and 1440 × 900.
3. One complete case study, then the template the rest follow.
4. Writing, craft entries or the scene, depending on the language.
5. Share images for every page, and a check that the index loads light: a text portfolio should not ship a heavy script bundle.

## Failures in agent-built portfolios

1. The template intro: an emoji in the heading, “passionate”, “crafting digital experiences”, “pixel-perfect”.
2. Skill bars and logo walls that rate tools no one can verify.
3. Animation on load: staggered hero text, typing effects, smooth scrolling with no opt-out (`motion-29`).
4. Tilted device mockups and blurry screenshots in place of true-scale work.
5. Case studies with no outcomes, credits or dates.
6. A heavy scene behind a light text portfolio.
7. Undated work, so a reader cannot tell 2019 from 2026.

## Finish pass

Before showing anyone, run the eleven checks in `references/finish.md` (crops, dead space, repeated sections, unfinished copy, decorative devices, type, alignment, calls to action, payoff, completeness and data that agrees) at 1440 × 900, full page and 390 × 844. Fix every one that fails.

## Companion skills

These public skills do one job in this genre better than this playbook can. Use one if it is installed. If it is not, tell the person what it would do here, what it brings along, and its install command, and install it only once they agree.

- `stageshow` by Benji Taylor: A hero demo, a feature-card still, a cursor walkthrough or a bento of product tiles, in a React project. Install: `npx skills add benjitaylor/skills --skill stageshow` Brings along: A playground and filming scripts that need npm install inside the skill folder (Node 20.19 or later).
- `extract-taste` by Julien Thibeaut: The person says to make it feel like a named reference, and the direction needs that reference measured instead of guessed. Install: `npx skills add ibelick/skills --skill extract-taste`
- `link-previews` by Josh Puckett: Launching or redesigning a public site that has no per-page share images. Install: `npx skills add joshpuckett/skills --skill link-previews`
- `fix-layout-shift` by Emil Kowalski: Font swaps, images without dimensions, numbers that change width, or any visible jump while a page loads. Install: `npx skills add emilkowalski/skills --skill fix-layout-shift`
- `prototype` by Emil Kowalski: The person wants to compare treatments of one component before committing to it. Install: `npx skills add emilkowalski/skills --skill prototype`
- `learn-taste` by Emil Kowalski: The end of a direction session, so the corrections the person made become part of DESIGN.md. Install: `npx skills add emilkowalski/skills --skill learn-taste`
- `viewport-audit` by Jakub Krehel: A responsive pass across many breakpoints on a running app. Install: `npx skills add jakubkrehel/skills --skill viewport-audit` Brings along: Screenshots saved to the desktop.

## Rules cited

Each rule’s file holds its Do and Don’t examples, why it works and how to check it.

- `typo-9` Assign font weights by role (`references/rules/typo-9.md`)
- `layout-13` Reserve space for media before it loads (`references/rules/layout-13.md`)
- `color-8` Design the dark palette by role (`references/rules/color-8.md`)
- `comp-3` Align nested corner radii (`references/rules/comp-3.md`)
- `sys-13` Limit transitions to intended properties (`references/rules/sys-13.md`)
- `motion-12` Reverse motion from its current position (`references/rules/motion-12.md`)
- `motion-17` Preserve feedback with reduced motion (`references/rules/motion-17.md`)
- `motion-29` Show ready controls on first paint (`references/rules/motion-29.md`)
- `mobile-3` Give corner targets more room (`references/rules/mobile-3.md`)
