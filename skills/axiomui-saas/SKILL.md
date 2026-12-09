---
name: axiomui-saas
description: Picks and applies a design language for SaaS product UI, such as dashboards, issue trackers, admin panels, internal tools, editors and settings, so a product looks like it belongs to its market instead of a generic template. Use when building or restyling an app screen, choosing density, type, color and motion for a working tool, or when an app looks like every other dashboard.
license: MIT
metadata:
  author: Nischal Skanda
  homepage: https://axiomui.nischal.fyi
  source: https://github.com/RexO77/axiomUI
  group: direction
---

# SaaS and product UI

A working tool should look like the job it does: an issue tracker, a payroll console and an incident dashboard are three different products and need three different languages.

## Read the brief on five axes

- Session: all day in one tool, or a short weekly visit.
- Density: how many records must be visible at once.
- Stakes: what happens if someone misreads a value.
- Input: keyboard-driven or pointer-driven.
- Personality: should the tool disappear, or be felt?

| Language | Idea | Session | Density | Stakes |
|---|---|---|---|---|
| Command surface | The keyboard drives everything; dim chrome keeps the work brightest | All day | High | Medium |
| Quiet page | The document is the interface; tools appear only when called | Daily, long | Low | Low to medium |
| Instrument panel | Every pixel carries data; color is reserved for signal | Shifts, under pressure | Very high | High |
| Warm workboard | Color, plain words and rare rewards make shared work easy | Daily, short | Medium | Low |
| Governed system | A tokenized, accessible, auditable standard with chosen density | Daily, mandated | Medium to high | Very high |
| Ledger | Exact numbers set like a statement, with nothing that feels like a game | Weekly, deliberate | Medium | Very high |

Across all six in late 2026: neutrals are warmer, chrome recedes, containers separate by a 1px border or a lightness step instead of a shadow, and type uses in-between variable weights (510, 590) rather than only 400, 600 and 700.

## Pick the language

Stop at the first decisive answer.

1. Regulated, procured or white-labelled (compliance standard named, government, healthcare, customers retheme it): governed system. If the company already uses Carbon, Fiori, Fluent or Lightning, adopt it instead of imitating it.
2. Money is the main object (balances, payments, approvals): ledger, even for a young startup.
3. A stream of machine data read under time pressure (metrics, logs, traces, alerts): instrument panel.
4. Long-form text or nested documents: quiet page.
5. Specialists in it most of the day, working keyboard-heavy queues: command surface. Mixed or non-technical teams on short visits: warm workboard.
6. Tiebreaks: when density and frequency disagree, frequency wins. When the brand is loud but stakes are high, stakes win; put the brand in the logo, empty states and one accent.
7. Mixed products take one language for the shell and at most one more for a distinct surface (a tracker can host quiet-page documents). The shell’s motion timing applies everywhere.

Write the five numbers into `DESIGN.md` before building: base size, row height, radius, accent budget and longest duration. If a reviewer cannot name the language from a screenshot, it is still generic.

## Command surface

For engineers, designers, PMs and support agents who triage queues all day. Signals: the brief says power users, triage, fast or keyboard shortcuts; the code has `cmdk`, `kbar` or `tinykeys`, a ⌘K handler, list or split views, optimistic mutations or a sync engine.

Study: Linear (the dimmed sidebar and fewer separators of its 2026 refresh, themes generated from base, accent and contrast), Superhuman (every interaction under 100ms, shortcut hints in the UI), Raycast (the ⌘K action panel that shows each shortcut), Vercel’s Geist (a 10-step gray scale with a fixed job per step).

Values: Inter or Geist, 13px for rows and metadata, 14px for body; scale 12, 13, 14, 16, 20, 24 (page titles rarely above 24px); rows 32–36px, sidebar items 28–30px, header 44–48px; radius 6px on controls, 8–12px on popovers; surfaces separate by lightness, hairlines only on floating layers; accent on under 2% of pixels (focused row, primary button, unread dot); hover at 0–100ms, popovers and palette 120–160ms ease-out, side panels 200–250ms; selection and J/K movement never animate.

Signature: a palette that holds every action with its shortcut on the right; a sidebar dimmer than the content; one highlight shared by keyboard focus and hover; rows that change on keypress before the server answers (`sys-9`).

Faked: a dark theme whose ⌘K only searches page names; indigo on every button, link and badge; 48–56px rows under a 32px bold title; a spinner on every row action.

## Quiet page

For writers, researchers and teams whose output is prose and lightweight structured docs. Signals: docs, notes, wiki, editor, knowledge base; the code has ProseMirror, Tiptap, Lexical or BlockNote, a block model, a `/` menu, one centered column.

Study: Notion (the system font stack, a 708px text column, Default, Serif and Mono page styles), Craft (pages that become cards in their parent), Coda (tables and buttons inline without turning the doc into a dashboard).

Values: system UI stack or a serif such as Source Serif 4 or Newsreader at 16/24; headings 16, 20, 24, 30, 40 at 1.2 line height, chrome at 14px; measure 60–75ch (`layout-2`); blocks with 2px padding and a 28px minimum line; radius 4–6px on blocks and menus, never on the page; no borders on text, one soft shadow on floating menus; warm text near `rgb(44,44,43)` on white; accent for links and selection only; handles fade in at 100–150ms; the text column never reflows while someone types or a sidebar opens.

Signature: one readable column whose chrome fades while typing; slash to insert and drag handles that appear only on hover or focus; warm neutrals that feel native, not branded.

Faked: the editor inside a bordered, shadowed card under a toolbar of colored icons; text running 1200px wide; handles and plus buttons visible at rest; 14px body text.

## Instrument panel

For SREs, analysts, security and trading operators reading many signals at once, often in a dark room. Signals: observability, metrics, logs, alerts, query, time range; the code has uPlot, ECharts or visx with many series, virtualized tables, a time-range picker, a query editor, polling or websockets.

Study: Grafana’s public play demo (borders-only panels on a grid, the time and variables bar), Honeycomb (a query result as a heatmap, a selected region compared with its baseline), Supabase Studio (spreadsheet density inside a developer console).

Values: Inter at 14/22, panel titles 14px at 500, page title 24px; a monospace such as JetBrains Mono or IBM Plex Mono at 12–13px for queries, IDs and log lines; flat scale 12, 14, 16, 20, 24 because panels are the hierarchy; `tabular-nums` on every changing number (`typo-7`); controls 28px, rows 36px, log rows 22–26px; panels with a 12px radius and a 1px border, no shadow; a categorical series palette safe for color-blind viewers, in fixed order; red, amber and green mean alert states only, and thresholds are lines or bands; data redraws in place with no tween; drawers 150–200ms; panels never animate in.

Signature: one time range and variable bar every panel obeys, with a crosshair synced across panels; bordered panels packed with small even gaps; units on every axis and legend; a healthy screen that is mostly gray. State each chart’s finding in words where readers need it (`comp-13`).

Faked: four big-number cards with green +12.5% pills over one gradient area chart, the starter dashboard most component kits ship; axes without units and no visible time window; lines that tween on every poll; counters that change width as they tick.

## Warm workboard

For marketing, ops, HR, agencies and small businesses with mixed technical comfort, visiting briefly to update status. Signals: teams, projects, templates, onboarding, collaborate, non-technical; the code has kanban drag and drop, colored labels as user data, a template gallery, an onboarding checklist.

Study: monday.com’s Vibe system (status as full-color cells, Poppins titles over Figtree body), Asana (rare completion celebrations people can turn off), Airtable (select chips drawn from a fixed palette tuned for contrast).

Values: a rounded geometric face for titles at weight 500 over a humanist body face, both free; 14px UI and 16px reading; scale 14, 16, 18, 24, 32; rows 36–40px, targets at least 40px; radius 4, 8 and 16px; a light border and soft shadows on raised cards; saturated status fills (done, working, stuck) as the main use of color, with chrome kept neutral; productive motion 70–150ms, a 250–400ms reward reserved for completion, with an off switch and a reduced-motion version (`motion-17`).

Signature: status a person can read across a room; titles that are friendly without being bold; a rare, earned celebration; no one starts from a blank board.

Faked: color on nav icons, card headers and buttons instead of on status; confetti from every success handler; emoji standing in for an icon set; “Oopsie!” where an error should say what failed and how to fix it.

## Governed system

For enterprise, government, healthcare and finance staff, and admins configuring others’ access, using a tool they did not choose. Signals: enterprise, compliance, WCAG 2.2 AA, Section 508, SOC 2, roles and permissions, audit log, white-label; the code has `@carbon/react`, `@fluentui/react-components`, UI5 or Lightning hooks, theming tokens, RTL support, density classes.

Study: IBM Carbon (productive and expressive type sets, five table sizes, square corners), SAP Fiori (cozy and compact density, never mixed on one page), Fluent 2 (radius scaled to component size), Salesforce Lightning 2 (semantic hooks customers can retheme).

Values: IBM Plex Sans and Mono or the system’s own face; a 14px productive base (body 14/20, labels 12/16 with slight positive tracking); headings at weight 400 that do not scale with the viewport; row sizes 24, 32, 40, 48 and 64px with a user-selectable density mode; radius 0–4px; rows separated by 1px borders and layers by stepped backgrounds rather than elevation; one accent for primary action and focus; semantic colors always paired with an icon and text (`a11y-2`); motion 70–240ms on a productive curve, longer only for significant moments; nothing in a form or table moves unless the person caused it.

Signature: one density setting that changes every row and control together; semantic token names (`sys-5`) so customers retheme without forking; labels above fields with required, error, disabled and read-only all distinct (`form-2`); breadcrumbs, record headers and audit metadata on every object page.

Faked: a dark theme, a gradient hero card and a 16px radius on a compliance console; placeholders as labels; a compact table inside a cozy form; focus outlines removed with nothing in their place (`a11y-1`).

## Ledger

For founders, finance teams, accountants and merchants moving or reconciling money around payroll, approvals and month end. Signals: banking, payments, invoices, spend, payroll, treasury, approvals; the code has `Intl.NumberFormat` with `style: 'currency'`, a decimal library, pending, failed and settled statuses, approval flows.

Study: Mercury’s public demo (a balance with smaller cents, true minus signs, borders-only cards, pill actions), the Stripe dashboard (a fixed token set that keeps one brand across third-party apps), Ramp (every row in an approval queue says what is missing and what to do next).

Values: Inter or Geist at in-between weights (body 16px near 360, titles near 380); amounts at 15px with `tabular-nums` and about −0.03em tracking, right-aligned (`typo-7`); headline balances 28–40px with cents at about 0.73 of the integer size, never dropped; scale 13, 15, 16, 20, 28, 40; transaction rows about 50px, because each row is a decision; cards with a 12px radius and a faint 1px border, no shadow; one accent for the primary action and selection; red only for failed or overdrawn, never for ordinary outflows; debits with a true minus sign (U+2212); drawers and confirmations 150–250ms; amounts never count up or tween.

Signature: aligned figures with a true minus sign; quiet surfaces with no gradient behind a number; a review screen that restates amount, fee, recipient and arrival date before money moves (`comp-2`); statuses in words with a small color cue.

Faked: balances counting up from zero on load; `-$750` built with a hyphen and proportional digits; gradient or frosted-glass balance cards; currency summed as floating-point numbers and shown with `toFixed(2)`.

## Build order

1. Shell first: navigation, header and the one main view, at the chosen density. Get row height and type right before adding features.
2. The primary object’s list or table with real-length data: long names, empty, 500 rows, a failed request (`sys-1`, `sys-2`, `sys-10`).
3. The detail view, and how people return to their place in the list (`sys-15`). Choose a side panel, dialog or page by the task (`comp-5`).
4. States and recovery: optimistic changes that roll back visibly, errors that keep their recovery action on screen (`sys-16`).
5. Keyboard: tab through every flow, then the language’s own shortcuts (`sys-8`).
6. Motion last, inside the language’s duration budget.

## Failures in agent-built apps

1. The starter dashboard: four equal KPI cards with trend pills and no time window, a gradient area chart, a recent-sales list. Replace it with the views this product’s users actually check first.
2. Cards around everything: a bordered, shadowed card with 24px padding around every section, cards nested in cards. More than six cards on a working view is the smell; group with space first (`layout-7`).
3. One density everywhere: table rows, form spacing and card padding all the same size.
4. An icon beside every nav item and button. Icons help when they distinguish; beside every label they are noise.
5. Only the happy path: no empty, loading, error, partial or permission-denied state, no truncation for long names.
6. Undefined numbers: proportional digits, “1.2k” beside “1,204”, missing units, hyphens for minus.
7. Color without a budget: an accent on every link, six badge colors with no legend, status by color alone (`color-4`).
8. Motion as decoration: every panel fading in on mount, staggered card entrances, springy modals in a work tool (`motion-1`).
9. A modal for every edit, where inline editing or a side panel would keep context.
10. Dark mode as personality, chosen for looks rather than for an audience that works in the dark.

## Finish pass

Before showing anyone, run the eleven checks in `references/finish.md` (crops, dead space, repeated sections, unfinished copy, decorative devices, type, alignment, calls to action, payoff, completeness and data that agrees) at 1440 × 900, full page and 390 × 844. Fix every one that fails.

## Companion skills

These public skills do one job in this genre better than this playbook can. Use one if it is installed. If it is not, tell the person what it would do here, what it brings along, and its install command, and install it only once they agree.

- `stageshow` by Benji Taylor: A hero demo, a feature-card still, a cursor walkthrough or a bento of product tiles, in a React project. Install: `npx skills add benjitaylor/skills --skill stageshow` Brings along: A playground and filming scripts that need npm install inside the skill folder (Node 20.19 or later).
- `filming-software` by Julien Thibeaut: A launch video or feature film for a marketing page. Install: `npx skills add ibelick/skills --skill filming-software`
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

## Rules cited

Each rule’s file holds its Do and Don’t examples, why it works and how to check it.

- `typo-7` Line up amounts in a column (`references/rules/typo-7.md`)
- `layout-2` Limit the width of long paragraphs (`references/rules/layout-2.md`)
- `layout-7` Group related details before adding borders (`references/rules/layout-7.md`)
- `color-4` Use status colors consistently (`references/rules/color-4.md`)
- `comp-2` Confirm irreversible deletion (`references/rules/comp-2.md`)
- `comp-5` Choose a dialog, side panel or full page (`references/rules/comp-5.md`)
- `comp-13` State the chart’s main finding in words (`references/rules/comp-13.md`)
- `form-2` Keep field labels visible (`references/rules/form-2.md`)
- `sys-1` Choose a loading state that explains the wait (`references/rules/sys-1.md`)
- `sys-2` Explain why a view is empty (`references/rules/sys-2.md`)
- `sys-5` Reference colors by role, not by value (`references/rules/sys-5.md`)
- `sys-8` Use the keys people expect for each control (`references/rules/sys-8.md`)
- `sys-9` Show changes before the server confirms them (`references/rules/sys-9.md`)
- `sys-10` Contain a failure to the part that failed (`references/rules/sys-10.md`)
- `sys-15` Return people to the result they opened (`references/rules/sys-15.md`)
- `sys-16` Keep errors and the only recovery action on screen (`references/rules/sys-16.md`)
- `motion-1` Shorten entrances for frequent actions (`references/rules/motion-1.md`)
- `motion-17` Preserve feedback with reduced motion (`references/rules/motion-17.md`)
- `a11y-1` Keep keyboard focus visible (`references/rules/a11y-1.md`)
- `a11y-2` Pair color with another cue (`references/rules/a11y-2.md`)
