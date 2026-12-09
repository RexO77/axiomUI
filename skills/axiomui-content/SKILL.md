---
name: axiomui-content
description: Picks and applies a design language for reading-first sites, such as documentation, editorial publications, blogs, newsletters and changelogs. Use when building or restyling a docs site, an article template or a changelog, choosing type, measure, navigation and code presentation.
license: MIT
metadata:
  author: Nischal Skanda
  homepage: https://axiomui.nischal.fyi
  source: https://github.com/RexO77/axiomUI
  group: direction
---

# Docs and editorial

A reading surface is judged by what it lets people do with their attention: find the answer mid-task, read ten thousand words without tiring, or check what changed last week. Type, measure and addressability matter more here than anywhere else.

## The market now

- Documentation now serves machine readers as well as people: a copy-page-as-Markdown action, a `.md` version of each page, and generated `llms.txt` files are becoming standard on docs platforms.
- Strong docs put every choice in the URL. Selecting a payment variant, an SDK language or a platform changes the query string, so a link reproduces the exact page someone saw.
- Developer changelogs have split into versioned release notes (a version, a date, fixed New, Improvements and Fixes sections) and dated product essays (no versions, an author, a link to the full post).

## Four languages

| Language | Idea | Fits |
|---|---|---|
| Three-pane reference | Docs as an instrument: navigation left, prose and code center, outline right, everything addressable | Developers and operators mid-task |
| Magazine longform | A publication on screen: text serif, contrasting display face, narrow measure, art direction per story | Publications with issues, sections and commissioned art |
| Marginalia essay | The writing is the interface: a book serif, sidenotes, grayscale links, almost no chrome | One author, essays that last for years |
| Dated ledger | A changelog that reads as a trustworthy record: exact dates, scannable titles, the area each change touches | Release notes and product updates |

## Pick the language

1. The reader is mid-task with code or settings open: three-pane reference.
2. A record of changes over time: dated ledger, in the product’s own type and color.
3. Many authors, issues or sections, and commissioned art: magazine longform.
4. One author, durable essays with footnotes and citations: marginalia essay. If interactive figures carry the argument, use its explorable explainer variant.
5. Tiebreaks: a company blog of mostly product news is a dated ledger, not a magazine. A docs site of mostly conceptual essays keeps the reference shell with a marginalia reading column inside it.

## Three-pane reference

Study Stripe’s docs (variant selection encoded in the URL, a system font stack), the Next.js docs (sidebar density and code block chrome), Tailwind’s docs (code-forward examples), MDN (reference anatomy: syntax, values, formal definition, browser support), Linear’s docs (the product’s own type system reused for docs).

Values: one sans and one mono with tabular figures and clear l, 1, I and 0, O (Inter, Geist or IBM Plex Sans; JetBrains Mono, Geist Mono or Commit Mono; the system stack is a legitimate choice); prose at 15–16px and 1.6, navigation, tables and code at 13–14px; scale 1.2 with h1 near 32px; left navigation 240–280px with 30–32px rows, content 65–75ch (`layout-2`), outline 200–240px hidden under 1280px; code blocks with 16px padding and a header row for filename, language tabs and copy; radius 6px on code and callouts, 4px on inline code; 1px borders on code and callouts, shadows only on search and popovers; neutral grays plus one accent for links, the current item and focus, with note, warning and danger callouts as the only other hues; annotated screenshots and SVG diagrams with fixed dimensions; color transitions 100–150ms, the outline’s scroll tracking instant, code tab switches instant, nothing animating on scroll.

Signature: every state in the URL (anchors, language, variant); copy page as Markdown, `.md` endpoints and `llms.txt`; language tabs that sync across every code block and persist across pages; last-updated dates and the version selector at the top.

Faked: a marketing page with a sidebar glued on; 18px body at a 900px measure; code blocks with no filename or copy button; headings with no anchors, or anchors that land under the sticky header (`layout-12`); an outline that does not track scroll; tab state that resets on the next block.

## Magazine longform

Study Asterisk (an 18px base and a 750px text measure inside a wide body), Works in Progress (each section has its own color), The Atlantic (four families with strict roles), The New Yorker (a heritage identity carried into web type), the Financial Times (a two-family system built from variable fonts).

Values: at most three families: a text serif for body (Newsreader with its optical sizes, Source Serif 4), a display face for headlines (Instrument Serif, Fraunces, or a grotesk), and one sans for UI, captions and labels; body 18–21px at about 1.45; scale 1.333 or more with headlines 48–96px at 1.0–1.15 and section labels 11–13px in caps or mono (`typo-2`); measure 60–75 characters, paragraphs separated by a line or indented, never both; ragged right without automatic hyphenation (use `text-wrap: pretty`), or, if justified, hyphenation limited so no more than two lines in a row end in a hyphen; a small-caps lead-in covers only the first three to five words; figures and pull quotes may break out to 1.5–2× the column; radius 0; 1px rules, not boxes, no shadows; paper or white ground, ink text, section colors as the only hues, links underlined in ink with a set offset and thickness (`a11y-7`); commissioned art per story with credited artists, captions at 13–14px in the UI sans; links and navigation 150–200ms, reading surfaces never animate.

Use the publication’s apparatus, because it is what makes a page read as a magazine: a byline grid that separates words, illustrations, section and read time; numbered section heads with a kicker; numbered figures with a credit on each; sidenotes or figures in the margin, or a centered measure when there are none; recirculation into the same section at the end.

Signature: one role per family (text, display, UI and labels); section identity by color or label; a hero layout that changes per feature while the body column stays fixed; bylines, illustrators, issue numbers and dates set as real typography.

Faked: a blog template with a serif swapped in; 16px body at a 900px measure; the same full-bleed stock hero on every article; rounded, shadowed cards on the index; centered body text (`typo-8`); headlines at 1.3 line height.

## Marginalia essay

Study gwern.net (sidenotes, grayscale links, decorative initials as the only ornament), Tufte CSS (a copyable sidenote geometry: a 55% text column with notes floated into the margin), leerob.com (a system serif as the reading face), Bartosz Ciechanowski’s site (the explorable explainer, where figures are the argument).

Values: a book serif with true italics and old-style figures (Source Serif 4, Newsreader, EB Garamond, Charter), plus a quiet sans or mono for metadata; body 18–21px at 1.4–1.5; scale 1.2–1.25, titles rarely above 40px; text column about 55% of the layout with notes in the margin, collapsing to tap-to-expand notes under about 760px; no radius; no borders except a hairline under the header; off-white or white ground, near-black ink, links distinguished by underline and gray value rather than hue, at most one accent; figures and charts in the column or margin with captions, no hero images; link color at 100–150ms, footnote popovers after a 200–300ms hover delay with no movement, explainer figures that animate only when someone drags or presses play.

Signature: sidenotes whose numbering matches the text; links set apart by underline, not color; one ornament only (an initial, a small-caps lead-in, a fleuron); created and modified dates with a status note at the top.

Faked: footnotes as tooltips that cover the text; a 16px sans body; purple link color; a sticky contents list covering the margin the notes need; tags as colored pills; a newsletter modal at 30% scroll.

## Dated ledger

Study Linear’s changelog (a full date, a linked title, an intro, then items prefixed with the product area), Vercel’s changelog (entries grouped under date headers with an author and a link to the full post), Raycast’s changelog (a version, a date, and fixed New, Improvements and Fixes sections led by a bold product area), Resend’s changelog (a serif display face on a developer changelog).

Values: the product’s own UI sans, a mono for versions and dates, optionally one display serif for entry titles; 14–15px at 1.6; entry titles 24–32px, dates 13px; a 140–180px date column on desktop, sticky within each entry and moving above the title on phones; content 600–680px wide with 64–96px between entries; radius on media matching the product’s own surfaces; a 1px rule between entries, and a 1px inner border on screenshots (`color-11`); the product’s palette, with category labels in muted text rather than colored pills; real screenshots or short loops at true UI scale; loops autoplay muted only in view, stay under ten seconds and offer a pause control (`a11y-6`); entries never fade in on scroll.

Signature: an exact date on every entry in `<time datetime>`, plus a version where versions exist (`sys-4`); items prefixed with the area they touch; fixed section names used consistently; a permalink per entry and an RSS or Atom feed.

Faked: a vertical timeline of colored dots and cards; “We’re excited to announce” openers; relative dates with no absolute date; category pills in four colors; entries without permalinks; a stock hero on every entry.

## Build order

1. The reading column first: size, measure, line height, paragraph spacing and headings in outline order (`a11y-5`), with a real long page of content.
2. Navigation and addressability: anchors on every heading, a sticky-header offset, state in the URL.
3. Code, figures, tables and callouts, each with fixed dimensions so nothing shifts as it loads (`layout-13`).
4. Index pages: lists of articles, docs sections or entries, built from the reading column’s type.
5. Machine access: Markdown export, `llms.txt` and a feed, with the content present in the server HTML.

## Failures in agent-built reading surfaces

1. Measure blowout: prose as wide as the page, over 80 characters a line.
2. App-sized body text: 16px gray sans borrowed from a dashboard for a reading surface (`typo-11`, `color-9`).
3. No addressability: headings without anchors, tabs without URL state, entries without permalinks.
4. Scroll reveal on text: paragraphs fading up while someone reads.
5. Decoration in place of hierarchy: colored tag pills, gradient title text, emoji headings and several sizes within 2px of each other.
6. Content rendered only in the browser, with an empty body when scripts are off and no Markdown or `llms.txt`.
7. Undated essays and docs pages.

## Finish pass

Before showing anyone, run the eleven checks in `references/finish.md` (crops, dead space, repeated sections, unfinished copy, decorative devices, type, alignment, calls to action, payoff, completeness and data that agrees) at 1440 × 900, full page and 390 × 844. Fix every one that fails.

## Companion skills

These public skills do one job in this genre better than this playbook can. Use one if it is installed. If it is not, tell the person what it would do here, what it brings along, and its install command, and install it only once they agree.

- `extract-taste` by Julien Thibeaut: The person says to make it feel like a named reference, and the direction needs that reference measured instead of guessed. Install: `npx skills add ibelick/skills --skill extract-taste`
- `link-previews` by Josh Puckett: Launching or redesigning a public site that has no per-page share images. Install: `npx skills add joshpuckett/skills --skill link-previews`
- `fix-layout-shift` by Emil Kowalski: Font swaps, images without dimensions, numbers that change width, or any visible jump while a page loads. Install: `npx skills add emilkowalski/skills --skill fix-layout-shift`
- `prototype` by Emil Kowalski: The person wants to compare treatments of one component before committing to it. Install: `npx skills add emilkowalski/skills --skill prototype`
- `learn-taste` by Emil Kowalski: The end of a direction session, so the corrections the person made become part of DESIGN.md. Install: `npx skills add emilkowalski/skills --skill learn-taste`
- `viewport-audit` by Jakub Krehel: A responsive pass across many breakpoints on a running app. Install: `npx skills add jakubkrehel/skills --skill viewport-audit` Brings along: Screenshots saved to the desktop.
- `vercel-react-view-transitions` by Vercel: Route changes, shared elements or directional navigation in React 19.3 or later, or Next.js. Install: `npx skills add vercel-labs/agent-skills --skill vercel-react-view-transitions`
- `core-web-vitals` by Addy Osmani: A page fails Core Web Vitals, or a heavy hero or motion layer needs a performance check before launch. Install: `npx skills add addyosmani/web-quality-skills --skill core-web-vitals`

## Rules cited

Each rule’s file holds its Do and Don’t examples, why it works and how to check it.

- `typo-2` Check letter spacing on uppercase labels (`references/rules/typo-2.md`)
- `typo-8` Align paragraphs to their starting edge (`references/rules/typo-8.md`)
- `typo-11` Choose a readable body size (`references/rules/typo-11.md`)
- `layout-2` Limit the width of long paragraphs (`references/rules/layout-2.md`)
- `layout-12` Keep scroll and focus targets clear of sticky headers (`references/rules/layout-12.md`)
- `layout-13` Reserve space for media before it loads (`references/rules/layout-13.md`)
- `color-9` Check text contrast (`references/rules/color-9.md`)
- `color-11` Outline images that blend into the page (`references/rules/color-11.md`)
- `sys-4` Use relative time for activity, dates for records (`references/rules/sys-4.md`)
- `a11y-5` Choose heading levels by outline, not size (`references/rules/a11y-5.md`)
- `a11y-6` Let people pause what moves or updates on its own (`references/rules/a11y-6.md`)
- `a11y-7` Underline links in paragraphs (`references/rules/a11y-7.md`)
