# SaaS product UI: six design languages

Research date: 9 December 2026. This covers product interfaces people work inside: apps, dashboards, admin tools and internal tools. Marketing sites are a separate genre.

Each claim carries one of two tags. **Observed** means the value was read from a live product, a public demo, published source code or the vendor's own documentation on the research date. Computed styles were read in a browser from these pages: the Grafana Play demo, the Mercury public demo, public Notion pages, the Carbon React Storybook and Linear's changelog page. **Recommended** means the value is a judgment call for anyone building in that language. Recommended values have been chosen to sit alongside the observed ones, but nobody measured them.

Some values could not be observed because the app sits behind a login (Linear, Superhuman, Datadog, monday.com, Asana). For those, the sections cite the vendor's own writing and mark the numbers as recommended.

## Why one SaaS look is wrong

These products differ on five axes:

- **Session shape:** all day in one tool, or a weekly visit
- **Density:** the number of records that must be visible at once
- **Trust stakes:** what happens if someone misreads a value
- **Input mode:** keyboard or pointer
- **Brand personality:** whether the tool should feel invisible or present

An issue tracker used eight hours a day by engineers fails if it greets them with confetti. A payroll console fails if it borrows the issue tracker's 13px gray-on-gray text. The six languages below cover the combinations that come up in practice.

| Language | One-line idea | Session | Density | Stakes |
| --- | --- | --- | --- | --- |
| 1. Command surface | The keyboard drives everything, and the chrome stays dim so the work stays bright | All day | High | Medium |
| 2. Quiet page | The document is the interface, and the tools appear only when called | Daily, long reads | Low | Low to medium |
| 3. Instrument panel | Every pixel carries data, and color is reserved for signal | Shift-based, under pressure | Very high | High |
| 4. Warm workboard | Color, plain words and small rewards make shared work feel easy | Daily, short visits | Medium | Low |
| 5. Governed system | A documented, tokenized standard that is accessible, predictable and auditable | Daily, mandated | Medium to high, user-selectable | Very high |
| 6. Ledger | Calm, exact numbers set like a statement, with nothing that looks like a game | Weekly, deliberate | Medium | Very high (money) |

## Late-2026 direction across the genre

These shifts apply to most of the six languages.

- **Neutrals are getting warmer and chrome is receding (observed).** Linear's March 2026 refresh moved its default palette from a "cool, blue-leaning" gray to a warmer, less saturated one. It also dimmed the sidebar "a few notches", cut separators and icons, and removed colored team-icon backgrounds. [Linear: behind the latest design refresh](https://linear.app/now/behind-the-latest-design-refresh) · [Changelog 2026-03-12](https://linear.app/changelog/2026-03-12-ui-refresh). Notion's light-mode text is `rgb(44,44,43)` and its secondary grays are warm: `rgb(125,122,117)` and `rgb(142,139,134)` (observed on notion.notion.site).
- **Containers are softer, and borders have replaced shadows (observed).** Grafana 13.4 panels use a 12px radius, a 1px `#202429` border and no shadow. Mercury's dashboard cards use a 12px radius, a 1px `rgba(112,115,147,0.1)` border and no shadow. Vercel's Geist sets radius by material: 6px for base surfaces and tooltips, 12px for menus and modals, 16px for fullscreen sheets. [Geist materials](https://vercel.com/geist/materials)
- **Themes are generated, not hand-picked (observed).** Linear builds each theme from three inputs (base color, accent and contrast) in LCH. It used to define 98 variables per theme. [How we redesigned the Linear UI](https://linear.app/now/how-we-redesigned-the-linear-ui)
- **Variable-font weights between the named stops (observed).** Linear's site sets headings at weights 510 and 590. Mercury sets body text at 360 and its balance at 380. A product UI that only uses 400, 600 and 700 looks like a template next to these.

---

## 1. Command surface

**Idea:** Every action can be reached from the keyboard in under 100ms. The chrome sits a few steps darker than the content, so the list of work is the brightest thing on screen.

### Fit signals

- **Audience:** engineers, designers, PMs, support agents and other professionals who triage queues.
- **Frequency:** all day, often the primary tool of a job.
- **Density:** high. List views show 20 to 40 rows on a laptop.
- **Trust stakes:** medium. Mistakes can be undone and the work is collaborative.
- **Personality:** precise, quiet, opinionated. The tool should disappear.
- **What reveals it:** the brief says "power users", "triage", "inbox zero", "keyboard shortcuts", "fast" or "for engineers". In code, look for `cmdk`, `kbar`, `tinykeys` or `react-hotkeys-hook`, a `Cmd+K` handler, list or split views over cards, an Electron or Tauri shell, and optimistic mutations with local caching (a sync engine, IndexedDB).

### Exemplars

- **Linear** ([linear.app](https://linear.app)). Study the "inverted L" of sidebar and header around the main view. Study the March 2026 dimmed sidebar and reduced separators, and the theme built from three inputs. [Redesign write-up](https://linear.app/now/how-we-redesigned-the-linear-ui)
- **Superhuman** ([superhuman.com](https://superhuman.com)). Study the latency budget: "every interaction should be faster than 100ms", with an internal target under 50ms, "minimal animations" and shortcut hints in the UI. Superhuman's command-palette essay covers the palette rules: one shortcut everywhere, the same shortcut to dismiss, every command reachable, fuzzy matching with aliases. [Built for speed](https://blog.superhuman.com/superhuman-is-built-for-speed/) · [Command palette](https://blog.superhuman.com/how-to-build-a-remarkable-command-palette/)
- **Raycast** ([raycast.com](https://www.raycast.com)). Study the root search list and the action panel on `Cmd+K`. That panel lists each action with its shortcut beside it, which teaches the shortcut by repetition.
- **Vercel dashboard and Geist** ([vercel.com/geist](https://vercel.com/geist)). Study the 10-step gray scale with a fixed role for each step: 100–300 for backgrounds, 400–600 for borders, 700–800 for high-contrast fills, 900–1000 for text. Study the label versus copy split in the type tokens: labels are single lines with generous line height, and copy is multi-line. [Colors](https://vercel.com/geist/colors) · [Typography](https://vercel.com/geist/typography)

### Concrete values

- **Type (observed on linear.app):** `"Inter Variable"` with `font-feature-settings: "cv01", "ss03"`. Linear uses `"Berkeley Mono"` for monospace, a paid face. Free alternatives are Geist Mono, JetBrains Mono or IBM Plex Mono. Geist Sans and Geist Mono are free (OFL) and work equally well.
- **Base size (recommended):** 13px for list rows and metadata and 14px for body and editor text. Geist names Label 14 its "most common" menu size and Label 13 the secondary line (observed in Geist docs).
- **Scale (recommended):** a tight 1.125 ratio: 12, 13, 14, 16, 20, 24. Page titles rarely exceed 24px inside the app. On the marketing changelog, Linear tracks headings at about −0.022em: 48px gets −1.056px and 32px gets −0.704px (observed).
- **Line height (recommended):** 1.4–1.5 for labels and 1.5 for prose.
- **Density (recommended):** list rows 32–36px, sidebar items 28–30px, header bar 44–48px. Horizontal padding is 12px in rows and 8px inside controls.
- **Radius (observed on linear.app tokens):** `--radius-6: 6px` and `--radius-8: 8px`. Use 6px on controls and 8–12px on popovers and modals.
- **Borders and shadows (recommended):** surfaces separate by a lightness step, not by lines. Keep 1px hairlines for the edge of a popover or dialog, and put a shadow on floating layers only.
- **Color (observed on linear.app):** background `#08090a`, primary text `#f7f8f8`, secondary text `#d0d6e0`, border `#23252a`, brand `#5e6ad2`, accent `#7170ff`. Accent covers under 2% of pixels: the focused row, the primary button and the unread dot. Status colors live on small icons only (recommended).
- **Imagery:** none in the working views. Avatars are the only photos.
- **Motion (observed on linear.app tokens):** `--speed-quickTransition: .1s`, `--speed-regularTransition: .25s`, `--ease-out-quad: cubic-bezier(.25,.46,.45,.94)`. What moves (recommended): hover and selection backgrounds at 0–100ms, popovers and the palette at 120–160ms with ease-out, and side panels at 200–250ms. What never moves: list rows when you press J or K, and the selection highlight. Selection jumps instantly.

### Signature moves

1. **A command palette that holds every action** and shows each action's shortcut on its right edge, with fuzzy matching on aliases.
2. **The sidebar is dimmer than the content.** Navigation recedes and the work advances (observed in Linear, March 2026).
3. **Keyboard focus and mouse hover share one highlight**, and J/K, X (select) and E or Enter work on lists.
4. **Optimistic everything.** The row changes state on keypress, before the server answers.

### How it fails when faked

- **Dark mode with no keyboard.** A near-black theme with a `Cmd+K` box that searches only page names. To detect it in code, check whether the palette's command registry is shorter than the action list, or whether lists have no `onKeyDown` handling for arrows, J or K.
- **A purple accent everywhere.** Indigo buttons, indigo links, indigo badges and an indigo gradient logo tile. In a screenshot, the accent hue covers far more than 2% of pixels. In code, look for `bg-indigo-*`/`bg-violet-*` on more than the primary action.
- **Linear-looking density with marketing type.** The rows are 48–56px tall and the page title is 32px bold. Measure the row height in DevTools: over 40px is not this language.
- **Spinners on every mutation.** In code, look for an `isLoading` state on a row action instead of an optimistic update.

---

## 2. Quiet page

**Idea:** The document is the interface. Text sits at a readable measure on a warm white page, and controls appear only on hover, on selection or after typing `/`.

### Fit signals

- **Audience:** writers, researchers, product teams, students and anyone whose output is prose, notes or lightweight structured docs.
- **Frequency:** daily, with long reading and writing sessions.
- **Density:** low per screen and high in depth, through nesting, toggles and linked pages.
- **Trust stakes:** low to medium.
- **Personality:** calm, literate, unhurried.
- **What reveals it:** the brief says "docs", "notes", "wiki", "editor", "knowledge base" or "write". In code, look for a rich-text engine (ProseMirror, Tiptap, Lexical, Slate, BlockNote), a block model, a `/` menu, `contenteditable`, and a single centered content column.

### Exemplars

- **Notion** ([notion.so](https://www.notion.so); public pages at [notion.notion.site](https://notion.notion.site)). Study the system font stack, the 708px text column, the toggle between Default, Serif and Mono, and the "Full width" and "Small text" per-page options. [Notion: customize and style](https://www.notion.com/help/customize-and-style-your-content)
- **Craft** ([craft.do](https://www.craft.do)). Study how pages become cards in the parent, and the native-app feel on the web.
- **Coda** ([coda.io](https://coda.io)). Study how tables and buttons live inline in a document without turning it into a dashboard.

### Concrete values

- **Type (observed in Notion):** `ui-sans-serif, -apple-system, system-ui, "Segoe UI Variable Display", "Segoe UI", Helvetica, ...` at 16px with a 24px line height. Notion offers Serif and Mono as page options. If a serif is wanted, free choices are Source Serif 4, Newsreader or Literata (recommended).
- **Base size (observed):** 16px body. Page title 40px/48px at weight 700 (observed in Notion).
- **Scale (recommended):** about 1.25 for headings in the document: 16, 20, 24, 30, 40. Chrome text stays at 14px.
- **Line height (observed):** 1.5 for body (24/16). Headings 1.2.
- **Measure (observed):** a 720px block column with 708px of text in Notion, about 70–80 characters at 16px. Recommended range: 60–75ch.
- **Density (observed in Notion):** blocks have 2px of inner padding and a 28px minimum height for one line. Callouts get 8px of padding.
- **Radius (recommended):** 4–6px on blocks, callouts, code and menus. Never round the page itself.
- **Borders and shadows (recommended):** no borders on text blocks. Use one soft shadow on floating menus. Dividers are 1px in a warm gray.
- **Color (observed in Notion):** light text `rgb(44,44,43)` on white. Dark background `rgb(25,25,25)` with text `rgb(240,239,237)`. Warm secondary grays are `rgb(125,122,117)` and `rgb(142,139,134)`. The accent is the link and selection color only. Highlight colors are user content, not chrome.
- **Imagery:** user-chosen covers and emoji or icon page markers. Chrome carries no stock illustration.
- **Motion (recommended):** the hover handle (⋮⋮) fades in at 100–150ms, and the `/` menu opens at 120ms with ease-out. What never moves: the text while you type, and the page column when a sidebar opens. Overlay the sidebar or push it, but never reflow the measure mid-sentence.

### Signature moves

1. **One readable column** with chrome that fades out while typing.
2. **Slash-to-insert and drag handles** that appear only on hover.
3. **Warm neutrals and a system font**, so it feels native rather than branded.

### How it fails when faked

- **A dashboard skin over a document.** A left nav of colored icons, a top bar of buttons and a card around the editor. In a screenshot, look for the editor sitting inside a bordered, shadowed card.
- **A full-width measure.** Text runs 1200px wide. In code, look for no `max-width` on the content column. In a screenshot, a line holds more than 100 characters.
- **Every block always shows its chrome.** Handles, plus buttons and menus are visible at rest, which means `opacity` is never toggled on `:hover` or `:focus-within`.
- **14px body text.** The app-chrome size gets used for prose.

---

## 3. Instrument panel

**Idea:** A console for reading many signals at once under time pressure. Neutral surfaces, a monospace face for machine values and color used only for series and status.

### Fit signals

- **Audience:** SREs, data engineers, analysts, security and trading operators.
- **Frequency:** shift-based or incident-driven, often on a large monitor and often in a dark room.
- **Density:** very high. Dozens of panels and thousands of log rows.
- **Trust stakes:** high. Misreading a graph prolongs an outage.
- **Personality:** technical, neutral, sober.
- **What reveals it:** the brief says "observability", "metrics", "logs", "traces", "monitoring", "alerts", "query" or "time range". In code, look for uPlot, ECharts, Recharts or visx with many series, virtualized tables (TanStack Virtual, react-window), a time-range picker, query editors (Monaco, CodeMirror) and websocket or polling refresh.

### Exemplars

- **Grafana** ([play.grafana.org](https://play.grafana.org), a public demo). Study the panel grid, the time picker plus variables bar, and the borders-only panels. All values below were observed on version 13.4.0. [Saga design system](https://grafana.com/developers/saga/about/overview/)
- **Datadog** ([datadoghq.com](https://www.datadoghq.com)). Study how one design system keeps dozens of products dense and consistent, with tables treated as complex components that live in code. [DRUIDS](https://www.datadoghq.com/blog/engineering/druids-the-design-system-that-powers-datadog/)
- **Honeycomb** ([honeycomb.io](https://www.honeycomb.io)). Study how a query result becomes a heatmap and how BubbleUp compares a selected region against the baseline.
- **Supabase Studio** ([supabase.com/dashboard](https://supabase.com/dashboard)). Study the table editor as a spreadsheet-density grid inside a developer console.

### Concrete values

- **Type (observed in Grafana):** `Inter, Helvetica, Arial, sans-serif`, body 14px/22px, panel titles 14px/22px at weight 500, page H1 24px/34px at 600. Recommended monospace for queries, IDs, hashes and log lines: JetBrains Mono, IBM Plex Mono or Roboto Mono (all free).
- **Base size:** 14px for UI (observed). Recommended 12px for axis ticks and legends and 12–13px monospace for log rows.
- **Scale (recommended):** flat, at about 1.143: 12, 14, 16, 20, 24. Headings barely grow because panels are the hierarchy.
- **Numerals (recommended):** `font-variant-numeric: tabular-nums` on every number that updates or lines up in a column.
- **Density (observed in Grafana):** buttons and inputs are 28px tall and list rows are 36px. Recommended log or trace rows are 22–26px.
- **Radius (observed in Grafana):** controls 8px, panels 12px.
- **Borders and shadows (observed):** panels are `rgb(17,20,25)` on a `rgb(4,6,8)` page with a 1px `rgb(32,36,41)` border and `box-shadow: none`. Inputs use a 1px `rgb(40,45,51)` border.
- **Color (recommended):** the accent appears only on the primary action and the current selection. The series palette is categorical, distinguishable for color-blind viewers, and applied in a fixed order. Red, amber and green mean alert states only and never decorate. Thresholds are drawn as lines or bands, not by recoloring the whole panel.
- **Imagery:** none.
- **Motion (observed in Grafana):** buttons transition `background-color, border-color, color` over 0.25s with `cubic-bezier(0.4,0,0.2,1)`. Recommended: data refresh redraws in place with no tween and no layout shift. Hover crosshairs follow the pointer with no delay. Panels never animate their entrance. Use motion only to open drawers and menus, at 150–200ms.

### Signature moves

1. **A global time range and variables bar** that every panel obeys, with a synced crosshair across panels.
2. **Panels that are bordered and never shadowed**, packed on a grid with small even gaps.
3. **Monospace and tabular figures** for every machine value, and units printed on axes and legends.
4. **Color as signal.** A screen with no incidents is mostly gray.

### How it fails when faked

- **The KPI-card dashboard.** Four big-number cards with green "+12.5%" trend pills sit above one gradient-filled area chart. shadcn/ui's `dashboard-01` block ships exactly this as starter content ("Total Revenue", "+12.5%", "Trending up this month", and an area chart whose fill fades from opacity 1.0 to 0.1), so agents reproduce it by default (observed in the shadcn/ui source). To detect it in code, look for `linearGradient` fills on area charts, trend badges with no time window, and fewer than six data views on a "monitoring" screen.
- **Charts without units or ranges.** Axis ticks have no units and no time-range control is visible. In a screenshot, see whether you can tell the time window.
- **Animated refresh.** Lines tween or bars grow on every poll. In code, look for chart `animation`/`isAnimationActive` left at its default.
- **Proportional numerals jitter.** Live counters change width as they tick. In code, look for no `tabular-nums` on value elements.

---

## 4. Warm workboard

**Idea:** Shared work for people who do not live in software. Color-coded statuses, plain words, generous targets and an occasional reward make the tool feel easy and a little fun.

### Fit signals

- **Audience:** marketing, ops, HR, agencies, nonprofits, small-business owners. Mixed technical comfort.
- **Frequency:** daily but short visits: update a status, check a board.
- **Density:** medium. Boards and tables of 10–50 items.
- **Trust stakes:** low. Everything is editable and nothing is regulated.
- **Personality:** friendly, encouraging, colorful, human.
- **What reveals it:** the brief says "teams", "projects", "no-code", "templates", "onboarding", "collaborate" or "non-technical". In code, look for kanban drag-and-drop (dnd-kit, react-beautiful-dnd), status and label colors as user data, template galleries, onboarding checklists and a rounded geometric display face.

### Exemplars

- **monday.com and its Vibe design system** ([vibe.monday.com](https://vibe.monday.com); tokens in `monday-ui-style`). Study the colored status columns, the pairing of Poppins titles with Figtree body text, and the overshoot "emphasize" easing. Values below were observed in the published package. [Vibe for developers](https://developer.monday.com/apps/docs/vibe-design-system)
- **Asana** ([asana.com](https://asana.com)). Study the completion celebrations, an occasional creature that crosses the screen after a task is completed and that users can turn off, and color used at moments of progress on a clean white canvas. [Asana's new look](https://asana.com/inside-asana/teamwork-is-beautiful-introducing-asanas-new-look) · [Celebrations revamped](https://asana.com/inside-asana/new-celebrations)
- **Airtable** ([airtable.com](https://www.airtable.com)). Study select-field chips drawn from a fixed palette of hues and shades. Airtable revised the palette in May 2023 for contrast and color-vision deficiency. A community member counted 10 colors in 4 shades in the standard palette, but Airtable did not publish that count. [Color update](https://community.airtable.com/announcements-6/update-to-colors-in-airtable-1498)

### Concrete values (observed in monday-ui-style unless marked)

- **Type:** body `Figtree, Roboto, ...` and titles `Poppins, Roboto, ...`. Both are free on Google Fonts.
- **Base size:** `--font-text1-normal: 400 16px/22px` and `--font-text2-normal: 400 14px/20px`. The 14px size is the UI default. `--font-text3-normal: 400 12px/16px`.
- **Scale:** `--font-h1-normal: 500 32px/40px`, `--font-h2-normal: 500 24px/30px`, `--font-h3-normal: 500 18px/24px`. The steps run 14, 16, 18, 24, 30, 32, about 1.25. Titles are weight 500, not bold.
- **Spacing:** 4, 8, 16, 24, 32, 48, 64 (`--spacing-xs` through `--spacing-xxxl`).
- **Density (recommended):** table rows 36–40px, controls 32–40px, touch targets at least 40px.
- **Radius:** `--border-radius-small: 4px`, `--border-radius-medium: 8px`, `--border-radius-big: 16px`.
- **Borders and shadows:** both are used. Layout border `#d0d4e4`. Shadows: `--box-shadow-small: 0 4px 8px rgba(0,0,0,.2)`, `medium: 0 6px 20px rgba(0,0,0,.2)`, `large: 0 15px 50px rgba(0,0,0,.3)`.
- **Color:** primary `#0073ea`, text `#323338`, secondary text `#676879`, gray surface `#f6f7fb`. Status colors are saturated, full-cell fills: done green `#00c875`, working orange `#fdab3d`, stuck red `#df2f4a`. Here color is content, so the accent budget is spent on user data, not on chrome.
- **Imagery (recommended):** spot illustrations in empty states and onboarding, people's avatars everywhere. Keep illustration out of working tables.
- **Motion:** `--motion-productive-short: 70ms`, `medium: 100ms`, `long: 150ms`, `--motion-expressive-short: 250ms`, `long: 400ms`. Easing: enter `cubic-bezier(0, 0, 0.35, 1)`, exit `cubic-bezier(0.4, 0, 1, 1)`, transition `cubic-bezier(0.4, 0, 0.2, 1)`, emphasize `cubic-bezier(0, 0, 0.2, 1.4)`. The last one overshoots by design. What moves (recommended): status changes, a completion reward and drag lift. What never moves: the table while someone edits a cell. Rewards respect `prefers-reduced-motion` and have a user off-switch, as Asana's do.

### Signature moves

1. **Status as a full-color cell or chip** that a non-technical person can read across a room.
2. **A rounded geometric display face for titles** over a friendly humanist body face, with titles at weight 500.
3. **A rare, earned celebration on completion** that can be turned off.
4. **A template gallery and checklist onboarding**, so no one starts from a blank board.

### How it fails when faked

- **Rainbow chrome.** Color sits on nav icons, card headers and buttons instead of on status data. In a screenshot, saturated color appears outside the data cells. In code, look for color utility classes on layout components rather than on status components.
- **Confetti on everything.** A reward fires on every save, with no reduced-motion check. In code, look for `canvas-confetti` called from generic success handlers and no `prefers-reduced-motion` guard.
- **Emoji as icons.** 🚀 and ✨ appear in nav and headings in place of a consistent icon set.
- **Cute copy on errors.** "Oopsie!" stands in for what went wrong and how to fix it.

---

## 5. Governed system

**Idea:** A published, tokenized standard that many teams and vendors build against. Accessible by default, predictable across thousands of screens, with density the user can choose and change.

### Fit signals

- **Audience:** enterprise employees, government staff, healthcare and finance back offices, and admins configuring other people's access.
- **Frequency:** daily and often mandated. Users did not choose the tool.
- **Density:** medium to high, with a user or admin density setting.
- **Trust stakes:** very high: compliance, audit trails, legal records, patient data.
- **Personality:** neutral, institutional, dependable. Brand expression is deliberately limited.
- **What reveals it:** the brief says "enterprise", "compliance", "WCAG 2.2 AA", "Section 508", "SOC 2", "HIPAA", "roles and permissions", "audit log", "procurement" or "white-label". In code, look for `@carbon/react`, `@ui5/webcomponents`, `@fluentui/react-components` or SLDS styling hooks, theming tokens, i18n with RTL, and density classes such as `sapUiSizeCompact`.

### Exemplars

- **IBM Carbon** ([carbondesignsystem.com](https://carbondesignsystem.com)). Study the productive versus expressive type sets and motion, the data table sizes and the square corners. [Type sets](https://carbondesignsystem.com/elements/typography/type-sets/) · [Motion](https://carbondesignsystem.com/elements/motion/overview/) · [Data table style](https://carbondesignsystem.com/components/data-table/style/)
- **SAP Fiori, Horizon theme** ([sap.com/design-system](https://www.sap.com/design-system/fiori-design-web/)). Study cozy versus compact density and the rule against mixing them. [Cozy and compact](https://www.sap.com/design-system/fiori-design-web/v1-139/foundations/visual/cozy-compact) · [Horizon typography](https://www.sap.com/design-system/fiori-design-web/v1-139/foundations/visual/typography/typography-horizon)
- **Microsoft Fluent 2** ([fluent2.microsoft.design](https://fluent2.microsoft.design)). Study corner radius scaled by component size. [Shapes](https://fluent2.microsoft.design/shapes) · [Motion](https://fluent2.microsoft.design/motion)
- **Salesforce Lightning Design System 2, Cosmos theme** ([lightningdesignsystem.com](https://www.lightningdesignsystem.com)). Study semantic global styling hooks such as `--slds-g-radius-border-4` that customers can retheme, and density as a per-user preference. [What is SLDS 2](https://www.salesforce.com/blog/what-is-slds-2/)

### Concrete values

- **Type (observed):**
  - Carbon uses IBM Plex Sans and IBM Plex Mono, both free under the OFL.
  - Fiori Horizon's stack is `"72", "72full", Arial, Helvetica, sans-serif`. SAP's download page says the 72 package is offered under Apache 2.0.
  - Fluent uses Segoe UI Variable, a Windows system font. Selawik is Microsoft's open-source fallback (recommended).
- **Base size (observed in Carbon):** the productive set is built on 14px. `body-compact-01` is 14/18 and `body-01` is 14/20, both with +0.16px tracking. `label-01` and `helper-text-01` are 12/16 with +0.32px. `heading-compact-01` is 14/18 at weight 600. Headings are `heading-03` 20/28, `heading-04` 28/36 and `heading-05` 32/40, all at weight 400. Productive headings are fixed and do not scale with the viewport.
- **Scale:** Carbon's productive steps are 12, 14, 16, 20, 28, 32, 42, 54 (observed).
- **Density (observed in Carbon):** table rows come in xs 24, sm 32, md 40, lg 48 and xl 64px. The Storybook default renders 48px rows with 16px cell padding, a `#e0e0e0` header at weight 600 and `#525252` body text. Fiori: cozy gives a 44px touch area (about 3rem controls) and compact gives 2rem (32px) rows and toolbars. Never mix cozy and compact in one page or hierarchy (observed in the SAP docs).
- **Radius (observed):** Carbon renders 0px on table cells and controls. Fluent 2 uses 4px by default, 2px under 32px, and 8px and 12px for large components.
- **Borders and shadows (observed in Carbon):** rows are separated by a 1px `#c6c6c6` bottom border with no shadow. Layering in Carbon comes from stepped `$layer` backgrounds, not from elevation.
- **Color (recommended):** one brand accent for primary actions and focus. Semantic colors (error, warning, success, info) are always paired with an icon and text. The focus ring is high-contrast and never removed. All text meets WCAG 2.2 AA, and admins can raise contrast.
- **Imagery:** functional pictograms only. Illustration appears only in empty states and is centrally governed.
- **Motion (observed in Carbon):** `fast-01` 70ms, `fast-02` 110ms, `moderate-01` 150ms, `moderate-02` 240ms, `slow-01` 400ms, `slow-02` 700ms (background dimming). Productive standard easing is `cubic-bezier(0.2,0,0.38,0.9)`, entrance `(0,0,0.38,0.9)` and exit `(0.2,0,1,0.9)`. Use productive motion for task work and expressive motion sparingly, for significant moments. Recommended: nothing in a form or table moves unless the user caused it. Every animated element honors `prefers-reduced-motion`.

### Signature moves

1. **A user-selectable density mode** that switches all row and control heights together.
2. **Tokens with semantic names** (`$layer`, `$text-secondary`, `--slds-g-*`) so customers and vendors can retheme without forking.
3. **Visible and explicit states.** Labels always sit above fields, never as placeholders only, and required, error, disabled and read-only are all distinct and announced.
4. **Breadcrumbs, record headers and audit metadata** (created by, modified at) on every object page.

### How it fails when faked

- **Startup chrome on an enterprise brief.** A dark theme, a gradient hero card and a 16px radius on a compliance console. In code, look for no density setting and no theming tokens, only hard-coded hex values.
- **Placeholder-as-label forms.** Fields lose their label once filled. In code, look for `<input placeholder>` with no associated `<label>`.
- **Mixed densities on one page.** A compact table sits inside a cozy form, which SAP explicitly forbids. In a screenshot, rows of different heights appear in sibling components.
- **Accessibility claimed but not built.** Focus outlines are removed (`outline: none` with no replacement), color is the only error cue, and icon buttons have no `aria-label`.

---

## 6. Ledger

**Idea:** Money shown with the calm of a printed statement. Exact tabular figures, quiet surfaces, one confident accent, and nothing that feels like a game.

### Fit signals

- **Audience:** founders, finance teams, accountants, merchants, anyone moving or reconciling money.
- **Frequency:** weekly or around specific moments: payroll, approvals, month-end.
- **Density:** medium. Transaction tables and a few headline balances.
- **Trust stakes:** very high. A misread digit is a real loss, and the visual tone signals whether the institution is safe.
- **Personality:** composed, premium, precise, restrained.
- **What reveals it:** the brief says "banking", "payments", "invoices", "spend", "payroll", "treasury", "accounting" or "approvals". In code, look for currency formatting (`Intl.NumberFormat` with `style: 'currency'`), decimal libraries (decimal.js, dinero.js), statuses like pending, failed or settled, approval flows, two-person rules and CSV export.

### Exemplars

- **Mercury** ([demo.mercury.com](https://demo.mercury.com/home), a fully public demo). Study the balance with smaller cents, the true minus signs, the pill actions and the borders-only cards. Values below were observed in the demo. [Designing in the open](https://mercury.com/blog/designing-in-the-open)
- **Stripe Dashboard** ([dashboard.stripe.com](https://dashboard.stripe.com)). Study how Stripe Apps cannot choose fonts and must use a fixed token set. The spacing scale is 2, 4, 8, 16, 24, 32 and 48px, and the system uses keylines for borders. That restriction is how one brand holds across third-party extensions. [Style your app](https://docs.stripe.com/stripe-apps/style)
- **Ramp** ([ramp.com](https://ramp.com)). Study approval queues and receipt matching, where every row shows what is missing and what to do next.

### Concrete values

- **Type (observed in Mercury):** body `"Arcadia Text"` and display `"Arcadia Display"`, both proprietary. A free alternative is Inter Variable or Geist at the same in-between weights (recommended).
- **Base size and weight (observed):** body 16px at weight 360. Amounts in tables are 15px with `font-variant-numeric: tabular-nums` (`font-feature-settings: "tnum"`) and −0.45px (−0.03em) tracking. The page H1 is 28px/36px at weight 380.
- **Headline balance (observed):** 28px Arcadia Display at weight 380 with tabular figures and −0.84px tracking. The cents render at 20.44px, 0.73 of the integer size.
- **Scale (recommended):** about 1.2: 13, 15, 16, 20, 28, 40. Use larger steps only for balances.
- **Density (observed):** transaction rows about 51px and the table header 37px. These rows are roomier than in a command surface because each row is a decision.
- **Radius (observed):** cards 12px. Action buttons are 32px pills (`border-radius: 9999px`).
- **Borders and shadows (observed):** light-mode cards are white with a 1px `rgba(112,115,147,0.1)` border and `box-shadow: none`.
- **Color (observed):** primary action `rgb(82,102,235)` and body text `rgb(30,30,42)`. Recommended: keep the accent on the primary action and the current selection. Red is for failed or overdrawn states, never for ordinary outflows. Show debits with a true minus sign, not red text.
- **Numerals (observed):** amounts use U+2212 MINUS SIGN (`−$750.00`), not a hyphen.
- **Imagery:** card art and account logos only.
- **Motion (recommended):** 150–250ms ease-out for drawers and confirmations. What never moves: amounts. A balance does not count up and a number does not tween. Any movement of money gets a static confirmation screen with the amount, recipient and date in text.

### Signature moves

1. **Tabular figures, a true minus sign and right-aligned amount columns**, with cents reduced but never dropped in headline balances.
2. **Quiet surfaces.** Borders without shadows, one accent, and no gradients behind numbers.
3. **Explicit, reversible-looking flows.** Review screens restate amount, fee, recipient and arrival date before the final action.
4. **Statuses in words** ("Pending", "Failed", "Settled") with a small color cue, not color alone.

### How it fails when faked

- **Count-up numbers.** Balances animate from 0 on load. In code, look for `react-countup`, `useSpring` or `animate` on currency values.
- **Hyphen minus and proportional digits.** In code, look for template strings like `` `-$${n}` `` and no `tabular-nums`. In a screenshot, decimal points do not line up down a column.
- **Fintech neon.** Gradient balance cards, glassmorphism credit cards and a green-and-red trading look on an operating account. In code, look for `bg-gradient-*` or `backdrop-blur` on surfaces that contain amounts.
- **Floating-point money.** Amounts are stored or summed as JS numbers and rendered with `toFixed(2)`. In code, look for arithmetic on currency values without integer minor units or a decimal library.

---

## Failures common to agent-built SaaS UI

Each entry gives the failure and how to detect it.

1. **The starter dashboard.** KPI cards with trend pills, one gradient area chart, a "Recent sales" list and an Acme team switcher. It traces back to starter blocks such as shadcn/ui `dashboard-01` (observed). Detect it: a first screen of four equal cards with `+12.5%`-style badges and no time window.
2. **Cards around everything.** The default shadcn/ui card is `rounded-xl border ... shadow-sm` with `py-6 gap-6`, a border and a shadow at once (observed in the shadcn/ui source). Wrapping every section in it gives uniform 24px padding, double edges and no hierarchy. Detect it: count `<Card` per screen. More than six on a working view, or any card nested in a card, is the smell.
3. **One density everywhere.** Settings, tables and forms all share `p-6` and 48–56px rows. Detect it: check whether table row height equals form-field spacing equals card padding.
4. **An icon for every nav item and button.** An icon next to every label adds noise without helping anyone scan. Linear's 2026 refresh removed icons for this reason (observed). Detect it: count `lucide-react` imports in navigation against the number of items.
5. **No real states.** Only the happy path is built: no empty, loading, error, partial or permission-denied state, and no long-name truncation. Detect it: render with zero rows, a 200-character name and a failed request.
6. **Undefined numerals.** Proportional digits, mixed number formats ("1.2k" next to "1,204"), no units and hyphens for minus. Detect it: grep for `tabular-nums` and `Intl.NumberFormat`.
7. **Color without a budget.** Six badge colors with no legend, an accent on every link and status shown by color alone. Detect it: sample a screenshot's saturated pixels and check that each hue maps to one meaning.
8. **Motion as decoration.** Fade-in-on-mount for every panel, staggered card entrances and spring-bounced modals in a work tool. Detect it: look for `initial={{ opacity: 0 }}` on route-level layout and `transition` on table rows.
9. **Modal for everything.** Editing a single field opens a centered dialog. Inline edit, side panels or popovers are almost always better. Detect it: count `Dialog` components per feature.
10. **Fake data that hides layout bugs.** Round numbers, short names and five rows. Detect it: swap in 500 rows, names in German and Japanese, and amounts in the millions.
11. **Dark mode as personality.** A black UI chosen for looks, not for the audience. It is right for an instrument panel and wrong for a warm workboard. Detect it: check whether the brief mentions a dark environment or long night sessions.
12. **Keyboard and focus ignored.** No visible focus ring, icon buttons with no names, popovers that trap or lose focus. Detect it: tab through the page with the mouse unplugged.

## Picking a language from a brief

Work through these in order and stop at the first decisive answer.

1. **Is the product regulated, procured or white-labelled?** This includes enterprise procurement, government, healthcare, a stated compliance standard, or customers who must retheme it. If so, choose the **governed system**. If the company already uses Carbon, Fiori, Fluent or SLDS, adopt it rather than imitate it.
2. **Is money the primary object?** If balances, payments or approvals are the main thing on screen, choose the **ledger**, even for a startup.
3. **Is the primary object a stream of machine data read under time pressure?** For metrics, logs, traces, queries or alerts, choose the **instrument panel**.
4. **Is the primary object long-form text or nested documents?** If so, choose the **quiet page**.
5. **Who uses it, and for how long?**
   - Specialists using it most of the day, with keyboard-heavy queues: **command surface**.
   - Mixed or non-technical teams with short visits and shared status: **warm workboard**.
6. **Tiebreakers:**
   - If density and frequency disagree (a daily tool with sparse data), let frequency decide.
   - If the brand is loud but the stakes are high, let the stakes win. Express the brand in the logo, the empty states and one accent, not in the working views.
7. **Mixed products.** Pick one primary language for the shell and allow at most one secondary language for a distinct surface. For example, a command-surface tracker can host quiet-page documents, as Linear does. Never mix the motion rules: the shell's timing applies everywhere.
8. **Confirm before building.** Write down the chosen language and its five numbers: base size, row height, radius, accent budget and the longest allowed duration. Check them against the exemplars above. If a reviewer cannot name the language from a screenshot, the build is still generic.

## Uncertain or not verified

- Row heights for Linear, Superhuman and Raycast were not measured because the apps need a login. The command-surface density values are recommendations, informed by Linear's public tokens and Geist's documentation.
- Linear's tokens were read on its marketing changelog page. The app may use different values, including a different base size.
- Vibe values come from the `monday-ui-style` package served by jsdelivr on the research date. monday.com's live app may have moved ahead of the package.
- The Fluent 2 duration tokens found in search came only from a third-party page, so they are left out. Fluent's radii are from Microsoft's Shapes page.
- SAP's 72 font: SAP calls it proprietary, while its download page states Apache 2.0 for the package. Check the license text before bundling it.
- Datadog's DRUIDS documentation is not public beyond the engineering blog, so no Datadog values are given.
