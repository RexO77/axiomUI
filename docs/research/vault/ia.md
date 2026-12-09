# Vault: information architecture and build plan

Vault is a new section of Axiom UI. It holds curated people and their work, and books. Tools, essays and skills come later. Every entry is a card. The larger aim is for Axiom to be the one place people go for design, information and dev, so Vault has to sit beside the rules as an equal, not as a links page bolted onto the side.

This document proposes where Vault enters the shell, its routes and data model, its card design, and a file-by-file plan with the tests that guard it. It is based on a read of the code on `main` at `1620e66d`.

Each claim is tagged. **Observed** means I read it in the source or the bundled Next.js docs; the file is named. **Recommended** means it is my judgement.

---

## 0. What the current code decides for us

These facts constrain every choice below.

1. **The catalog is one client app with a two-state view.** Observed: `src/components/catalog-app.tsx` owns the location, and `src/lib/navigation/routes.ts` types the view as `ShellView = "gallery" | "rule"`. `parseLocation()` treats any path that is not `/` or `/rules/<id>` as the gallery. A `/vault` page placed inside `src/app/(catalog)/` would therefore show the wall unless CatalogApp learned a third view.
2. **The catalog's history model depends on Next's router commits.** Observed: `catalog-app.tsx` writes history natively, waits for Next to commit its own URL (`COMMIT_WAIT_MS`), guards late commits after Back (`popGuard`, `POP_GUARD_MS`), and fills the `@wall` slot on the first exit after a direct load with one `router.replace`. In 48 places across 12 files the code branches on `"gallery"` or `"rule"`. Adding a view means touching all of them.
3. **One root layout.** Observed: `src/app/layout.tsx` is the only root layout. Per `node_modules/next/dist/docs/01-app/03-api-reference/03-file-conventions/route-groups.md`, a full page reload happens only when you move between *different root layouts*. Two route groups under one root layout get a soft navigation.
4. **The root layout makes claims about rules on every page.** Observed in `src/app/layout.tsx`:
   - `metadata.alternates.canonical` is `"/"`. A child segment inherits it unless it sets its own, so a Vault page that forgets to set it would tell crawlers it is the homepage.
   - The JSON-LD graph includes a `CollectionPage` named "UI design rules" with `numberOfItems: ruleCount`. It renders on every route, so it would be false on Vault pages.
   - The default title is "All rules · Axiom UI", and the description counts rules.
5. **The boot script runs on every route.** Observed: `src/components/shell/boot-script.ts` runs from the root layout and sets `data-filter-pending` on `<html>` whenever the URL has `?q=` or `?collection=`. `shell.css` hides `.shell-rail .rail-list` for up to 4s while that attribute is set. Vault must not use those two parameter names, or the boot script must be scoped to catalog paths.
6. **The rail has a fixed budget for its bottom rows.** Observed: `src/components/shell/geometry.ts` sets `STRIP_TOP = 60` and `STRIP_BOTTOM = 128`. `shell.css` places `.rail-region` and `.rail-list` at `top: 60px; bottom: 128px`. `.rail-bottom` stacks three 36px rows with 4px gaps, 8px from the bottom: 8 + 3×36 + 2×4 = 124, plus a 4px gap above. `src/lib/__tests__/geometry.test.ts` pins `[60, 128]` and checks the CSS against it.
7. **The shell's parts vary in how tightly they are coupled.** Observed:
   - Free of shell context: `ThemeRow` (`theme-row.tsx`) takes `expanded` and `keyboard` props. `InstallRow` takes `expanded` and a `fallback` ref. `Palette` (`palette.tsx`) takes `session`, `currentId`, `onClose`, `onOpen` and `onSearch` props. `useModalSession` and `trapTab` live in `modal.ts`.
   - Tied to the catalog: `Rail`, `Overlays`, `SidebarList` and `PhoneBar` read `useShell()`. `PhoneMenu` reads `useWall()` and `railCategories`.
8. **Stylesheet rules are enforced by tests, by directory.** Observed: `src/lib/__tests__/feature-css.test.ts` covers `components/{shell,rule,gallery}`. It allows only `var(--ax-*)` colours, `var(--radius-*)` radii, font sizes of 12px and up, and the one phone query. It allows no `scale` except `.gw-frame:active`, and it requires the `// design-system: strict` marker. `client-graph.test.ts` keeps client roots away from `@/data/rule-sources` and the deep-dive corpus. `token-usage.test.ts` fails on unused classes and tokens.
9. **No remote images are configured.** Observed: `next.config.ts` has no `images.remotePatterns`, and `public/` holds icons and `skills/` only. Vault images must be local files under `public/`, or the config must change.

---

## 1. Where Vault enters the shell

### The principle (recommended)

The shell gets one new idea: **the rail's middle region belongs to the current section. The brand row and the bottom rows are global.**

- On the catalog the middle region keeps the magnify strip, or the sidebar list when the rail is expanded, exactly as today.
- On Vault the same region lists Vault's shelves.
- The logo always goes to all rules. The bottom rows are always there.

This adds one control to the catalog and leaves the strip and wall unchanged. When Tools, Essays and Skills arrive, they become shelves, not new rail rows.

### Rail (desktop)

Recommended: add one row, **Vault**, as the first of the bottom rows: Vault, Collapse, Install, Theme.

- It uses `.rail-row` from `overlays.css` unchanged: 36px high, an 18px icon at `left: 11px`, a 13/20 500 label, `--ax-ink-muted` turning `--ax-ink` on hover. Collapsed, the label is hidden in the row's name and a `Tooltip` shows "Vault". This is the `ThemeRow` recipe.
- Icon: `LibraryIcon` from `@hugeicons-pro/core-stroke-rounded`. Observed: the file exists in `node_modules`. Add it to `src/components/ui/icons.tsx` as `Library`.
- Placement: Vault sits next to the strip because it is content navigation, like the strip. The three rows under it are tools and settings. Existing rows keep their order, so `e2e/rail-motion.spec.ts` and muscle memory hold.
- On Vault the row has `aria-current="page"` and the active-item treatment (`--ax-shadow-item` on `--ax-surface`), as the current rule has in the sidebar list.
- Cost: `STRIP_BOTTOM` goes from 128 to 168 (8 + 4×36 + 3×4 + 4). The strip loses 40px. On a 700px-tall viewport its region shrinks from 512px to 472px. `magnify-strip.tsx` switches to a steady, scrolling column below a rest pitch of 2.2px (`MIN_PITCH`). With 138 rules the rest pitch stays well above that, about 3.4px raw before the category icons take their space. Verify at 1280×700 before merging.

Rejected (recommended):
- **Vault in the brand row.** It would split the logo's single meaning, "home, all rules".
- **A tab bar across the top of the sheet.** It costs a 52px header on every rule, and the sheet header is already aligned to `HEADER_CENTRE_Y = 34`.
- **A Vault section on the wall.** See "Home" below.

### Phone menu

Recommended: in `src/components/shell/phone-menu.tsx`, add a divider after the category rows, then one `.phone-jump` row: the Library icon, "Vault", and a `.phone-jump-count` with the number of entries. It comes before "Browse rules and filters".

On Vault, the phone bar's title link (`.phone-loc`) reads "Vault" or the shelf's name, with its count. It opens a Vault menu with the same anatomy:
- "All rules" (138), which goes to `/`
- a divider
- one row per shelf
- the same foot, `InstallMenuRow` and `ThemeRow`

No bottom strip appears on Vault. `BottomStrip` is a rule paging control.

### Command palette

Recommended for phase 2: when the query is not empty, add at most five Vault matches as a final group labelled "Vault". Enter or a click navigates to the entry's page.

- A Vault entry is never "Best match". Rules stay the catalog's spine, and the palette's job (`palette.tsx` header comment) is "search every rule".
- The empty palette stays as it is: Recent, then the eight rail categories.
- The preview beside the list shows the card's frame and its "why" line for a Vault row.
- "Show all matches" and Shift+Enter still filter the wall by rules only.
- In the Vault frame, ⌘K opens the same `Palette` (its props-only API allows that). Choosing a rule is a router navigation to `/rules/<id>`.

### Home (the wall)

Recommended: no Vault section on the wall. Mixing kinds would break claims the wall makes on screen:
- the toolbar count, "138 rules"
- the Do/Don't side switch, which re-rings every frame
- J/K paging decks (`deck.ts`)
- the `GallerySide` boot attribute

Instead, add one quiet line at the end of the wall, using the `.gw-collection` pattern that `gallery-wall.tsx` already uses for Accessibility: "The people and books behind these rules are in the Vault." followed by an underlined "Open the Vault" link. Observed: `.gw[data-filtered] .gw-collection { display: none; }` in `gallery.css` already hides it on a filtered wall.

### Rule pages (phase 2)

A rule whose ideas come from a Vault entry gets a "From the Vault" list in the deep dive. It reuses the `.rv-related` row pattern (`src/components/rule/related.tsx`, `rule.css`), with the entry's kind in place of the category icon.

This is where Vault changes how people think: a reader sees the rule, then the person or book it came from. The link runs both ways, so the Vault page lists "Rules this informs".

### Keys (recommended)

- Phase 1 adds no single-letter shortcut. The table in `src/lib/navigation/keyboard.ts` already binds J, K, D, F, Z, M, I, `[`, `/` and `?`, and WCAG 2.1.4 handling (`singleKeys`) applies to each new one.
- In the Vault frame, ⌘K, `/` (opens the palette), `[` (sidebar) and `?` work.
- To support this, add an optional `vault` key to `Shortcut.action` instead of widening `ShellView`. The shortcuts sheet then lists only the Vault column while in Vault.

---

## 2. Routes and data model

### Route architecture (recommended)

Vault lives in its **own route group**, `src/app/(vault)/`, with its own layout. It does not live inside `(catalog)`.

Why:
- CatalogApp's history machinery is the most delicate code in the repo, and it took a PR stack to get right (facts 1 and 2). A third view would touch 12 files and the Back/Forward matrix.
- Under one root layout, moving between `(catalog)` and `(vault)` is a soft navigation (fact 3). The page does not reload, and fonts, theme and the boot attributes persist.
- Coming back to the catalog remounts CatalogApp. That follows the same path as a direct load, which the code already handles: `onReady` reads `window.location`, and the first exit fills `@wall` with one `router.replace`.

Costs to accept and test:
- **The wall's scroll position.** The wall scrolls inside `.shell-wall`, not the document, so the browser does not restore it. Before leaving, the Vault link should store the wall's `scrollTop` and focused tile id in the current history entry's `axiom` state, through `writeHistory("replace", …)`. CatalogApp restores them on mount.
- **The Back/Forward matrix across the boundary** (see tests). If any case fails, the fallback that is certain to be correct is a plain `<a href="/vault">` with a full document load. Ship that rather than a broken Back.

### URLs

| URL | What it is | File |
| --- | --- | --- |
| `/vault` | Every shelf, each a section with its cards | `src/app/(vault)/vault/page.tsx` |
| `/vault/[shelf]` | One shelf, every card | `src/app/(vault)/vault/[shelf]/page.tsx` |
| `/vault/[shelf]/[id]` | One entry, at its kind shelf only (`/vault/people/<id>`, `/vault/books/<id>`) | `src/app/(vault)/vault/[shelf]/[id]/page.tsx` |
| `/vault/[shelf]/[id]/opengraph-image` | Its social card | `…/[id]/opengraph-image.tsx` |
| `/vault.json` (phase 3) | The data, as `rules.json` serves rules | `src/app/vault.json/route.ts` |

Rules (recommended):
- **One canonical URL per entry.** An entry can sit on several curated shelves, such as "Start here". Its page lives only under its kind shelf, and curated shelves link to that URL.
- **Pages are static.** `generateStaticParams` returns shelves and `(kindShelf, id)` pairs from data, with `export const dynamicParams = false`, as `src/app/(catalog)/rules/[id]/page.tsx` already does. Observed: `dynamicParams.md` says this option is unavailable when Cache Components is on. `next.config.ts` does not enable it today; if it ever does, the 404 for unknown ids moves into the page as `notFound()`.
- **Typed params.** `params` is a `Promise` (observed in the rules page). Type pages with the global `PageProps<'/vault/[shelf]/[id]'>` helper and the layout with `LayoutProps<'/vault'>`. Observed: `page.md` and `layout.md` say both are global after type generation.
- **Each page sets its own metadata.** That includes `alternates.canonical` (fact 4), its own title template, and a description. Move the rules `CollectionPage` JSON-LD out of the root layout into `src/app/(catalog)/layout.tsx` or the gallery page. Vault pages emit `CollectionPage` + `ItemList` for shelves, and `Person` or `Book` for entries, following `node_modules/next/dist/docs/01-app/02-guides/json-ld.md`.
- **No `q` or `collection` parameters** (fact 5). A shelf filter, if one is ever needed, is `?tag=`.
- **The sitemap includes Vault pages.** In `src/app/sitemap.ts`, `lastModified` is the newest `added` or `updated` date among a page's entries, never `new Date()`. The file's own comment gives the reason.

### Data model: `src/data/vault.ts` (recommended)

The boundary is stated plainly. **A new shelf of existing kinds is data only. A new kind needs one type variant and one frame renderer.** Tools, essays and skills are new kinds. Each is about 40 lines of code, then data from then on.

```ts
// design-system: strict
// The Vault: curated entries and the shelves that show them. Pure data,
// safe for client and server. Every id is a lowercase slug and every
// cross-reference is checked by src/data/__tests__/vault.test.ts.

export const vaultKinds = ["person", "work", "book"] as const; // later: "tool", "essay", "skill"
export type VaultKind = (typeof vaultKinds)[number];

/** The kind shelf an entry's canonical page lives under. */
export const kindShelf = { person: "people", work: "work", book: "books" } as const satisfies Record<VaultKind, string>;

type Slug = string; // /^[a-z0-9]+(?:-[a-z0-9]+)*$/, checked by test
type IsoDate = `${number}-${number}-${number}`;

export type VaultLink = Readonly<{ label: string; href: `https://${string}` }>;

/** A local image only: next.config.ts allows no remote hosts. */
export type VaultImage = Readonly<{
  src: `/vault/${string}.webp` | `/vault/${string}.png`;
  width: number;   // the file's real pixel size: the test reads the header
  height: number;
  alt: string;     // what the image shows, never the entry's title again
  credit: string;  // who made it, as shown under the image on the entry page
}>;

type Base = Readonly<{
  id: Slug;
  kind: VaultKind;
  title: string;
  /** Why it is here, in the owner's voice: one sentence, 60–160 characters. Required. */
  why: string;
  /** The idea to take away, shown in the frame when there is no image. 3–12 words. */
  take: string;
  /** Rules this entry informs. Exact ids, never aliases. */
  ruleIds?: readonly string[];
  links: readonly VaultLink[]; // the first is the primary destination
  image?: VaultImage;
  added: IsoDate;
  updated?: IsoDate;
}>;

export type VaultPerson = Base & Readonly<{ kind: "person"; role: string; workIds: readonly Slug[] }>;
export type VaultWork = Base & Readonly<{ kind: "work"; by: readonly Slug[]; year: number; medium: "product" | "site" | "talk" | "typeface" | "system" | "writing" }>;
export type VaultBook = Base & Readonly<{ kind: "book"; authors: readonly (Slug | { name: string })[]; year: number; isbn13?: string }>;
export type VaultEntry = VaultPerson | VaultWork | VaultBook;

export type VaultShelfIcon = "people" | "books" | "work" | "start"; // closed: a VaultIcon component maps each to an icon
export type VaultShelf = Readonly<{
  id: Slug;
  title: string;   // the section h2 and page h1
  short: string;   // rail, phone menu, palette group
  icon: VaultShelfIcon;
  blurb: string;   // one sentence under the heading
  /** A kind shelf holds every entry of its kind, newest first. A curated shelf lists ids, in order. */
  source: { kind: VaultKind } | { ids: readonly Slug[] };
}>;

export const vaultEntries: readonly VaultEntry[] = [/* … */];
export const vaultShelves: readonly VaultShelf[] = [/* people, books, work, then curated shelves */];

// Derived, never hand-written: shelfEntries(shelf), entryById, entryHref(entry),
// rulesInformedBy(entry), vaultForRule(ruleId), vaultCount.
```

Field decisions (recommended):

- **`why` and `take` are required.** They make Vault more than a bookmark list, and they play the role a rule's `do`/`dont` plays. An entry with nothing to say does not ship.
- **`ruleIds` connects Vault to the catalog.** It drives "Rules this informs" on the entry page and "From the Vault" on the rule page. Both are derived, so the link is written once.
- **People and works stay separate.** A person's page lists their works, and a work card on the Work shelf opens the person's page at `#<work-id>`. A work has no page of its own: the curation note belongs with the person.
- **Book authors can be names.** An author does not need a person entry, so a book can ship before its author is curated.
- **Images are optional, local and credited.** Covers and screenshots are other people's work. Keep them small and credited, use them for commentary, and let the owner decide entry by entry. Without an image the frame shows `take`, which is the owner's own words.

---

## 3. Card design

### Reuse map (observed sources, recommended use)

| Need | Reuse | Where |
| --- | --- | --- |
| Card grid | `.gw-grid`: `repeat(auto-fill, minmax(min(256px, 100%), 1fr))`, gaps `--gw-gap` 20 / `--gw-row-gap` 28, stepping to 24 / 32 at `@container sheet (min-width: 1280px)` | `src/components/gallery/gallery.css` |
| Card frame | `.gw-frame`: 224px (`--gw-frame-h`), `--radius-frame` 10, `--ax-stage` fill, 1px inset ring on `::after` (`--ax-line`, `--ax-line-strong` on hover), `.gw-frame:active { scale: 0.985 }`, `content-visibility: auto` | same |
| Card title | `.gw-title`: 14/20 500 `--ax-ink`, balanced, 2-line clamp, `min-height: 40px` so frames sit on one pitch; 15px on phones | same |
| Section head | `.gw-section-head h2` 16/24 600 `--ax-ink-secondary`, 16px icon at `vertical-align: -2px`; `.gw-section-count` 13/20 muted, tabular | same |
| Page bar | `.gw-bar`: sticky, 52px, h1 20/28 600, count 13/20 muted; hairline only once scrolled (`data-scrolled`) | same |
| Kind chip on mixed shelves | `.gw-verdict`: 22px chip on `--ax-overlay`, `--radius-tip`, `0 0 0 1px var(--ax-line)` | same |
| Entry page cards | `.bezel` / `.bezel-head` / `.bezel-meta` / `.bezel-panel`: shell 20 = panel 14 + `--bezel-pad` 6 | `src/app/globals.css` (`@layer components`) |
| Entry rows (works, links) | `.rv-nextcard`: 64px min row, 14/20 600 title, 12/16 muted tabular meta, arrow nudging 2px on hover | `src/components/rule/rule.css`, `next-row.tsx` |
| "Rules this informs" | `.rv-related` rows with `CategoryIcon` | `related.tsx`, `rule.css` |
| Entry title and lede | `.rv-title` 28/34 600, `.rv-summary` 16/26 muted; reading column `max-width: 1040px` | `rule.css` |
| Rail rows | `.rail-row`, `.rail-row-label` | `src/components/shell/overlays.css` |
| Phone menu rows | `.phone-scrim`, `.phone-menu`, `.phone-jump`, `.phone-jump-count`, `.phone-menu-divider` | `phone-menu.tsx`, `shell.css` |
| External link affordance | `ArrowUpRight` icon, `target="_blank" rel="noreferrer"` | `skills-browser.tsx` |

The bar for this design is "same product, new shelf": someone who knows the wall should know how to read a Vault card without being taught.

### The card (recommended)

`VaultCard` is a server component. It renders as one `<a class="vt-card">` linking to the entry's canonical URL. The `.vt-*` classes are scoped copies of the wall's tile classes, not shared ones, because the wall's selectors are bound to `.gw` and its Do/Don't attributes.

- **Frame** (`.vt-frame`): 224px high, `--radius-frame`, `--ax-stage`, inset ring on `::after`, hover ring `--ax-line-strong` under `(hover: hover) and (pointer: fine)`, the same 0.985 press, and `outline: 2px solid var(--ax-ring); outline-offset: 2px` on `.vt-card:focus-visible .vt-frame`. The frame is `aria-hidden`, so the link's name is the title and meta, as on a rule tile.
- **What the frame holds, by kind:**
  - *Person or work, with an image:* a screenshot of the work, `object-fit: cover; object-position: top`, through `next/image` with `sizes` matching the grid track: `(max-width: 640px) 100vw, 360px`. Their work, never a portrait. Vault is about the work, and portraits raise likeness and permission questions.
  - *Book, with an image:* the cover at 168px tall (21 × 8), centred, its own `--radius-kbd` 4 corners and an inset `--ax-line` ring. The stage shows around it, like a book on a table.
  - *Without an image, any kind:* the `take` line set in the frame at 15/22 600 `--ax-ink-secondary`, balanced, at most three lines, with 24px padding. The idea fills the frame, and the frame never shows a fake placeholder.
- **Under the frame:** the title (`.vt-title`, the `.gw-title` spec), then one meta line, 13/20 `--ax-ink-muted`, one line with an ellipsis:
  - person: role
  - book: author · year
  - work: maker · year
  - years in `tabular-nums`
- **Kind chip:** only on curated shelves that mix kinds. It sits top left in the frame with the `.gw-verdict` recipe: "Book", "Person" or "Work". On kind shelves it would repeat the heading.
- **Motion:** none beyond the wall's ring and press timings (140ms `--ease-out-strong`, 220ms ring fade). No entrance or scroll animation. Under `prefers-reduced-motion` the press is removed, as on the wall.

### Desktop

- **`/vault`:** the `.gw-bar` pattern with h1 "Vault" and "N entries". Under it, one section per shelf: icon, h2, count, one sentence of blurb at 13/20 muted, then the grid.
  - The index shows every card until a shelf passes 24 entries. After that, it shows the first 12 and a "See all N" link in the section head.
  - Section ids are the shelf ids, so `/vault#books` lands, as `/#forms` does on the wall.
- **`/vault/[shelf]`:** the same bar with the shelf's name and count, and a "Vault" crumb linking back. One grid.
- **`/vault/people/[id]`:** a 1040px reading column, as on the rule view.
  1. `.rv-title` name, the role at 13/20 muted, then `why` as an `.rv-summary` lede.
  2. A bezel card "Work" (`.bezel-head` label left, count in `.bezel-meta`) holding `.rv-nextcard`-style rows. Each row has its own id for `#<work-id>` and shows title, medium · year, and an external arrow.
  3. "Books" as a card grid.
  4. "Rules this informs" as `.rv-related` rows.
  5. A bezel "Links" card.
  6. Image credits in 12/16 muted under the image they belong to.
- **Rail on Vault:** the middle region lists the shelves.
  - Collapsed, each shelf is a 40×36 `.rail-row` icon with a tooltip.
  - Expanded, each row shows its label and a tabular count.
  - The Vault bottom row is current.

### Phone (PHONE_QUERY: `(max-width: 640px), (pointer: coarse) and (max-height: 500px)`)

- The 52px phone bar holds a title menu ("Vault ⌄ 24", or the shelf name) and the search button, which opens the palette full screen, as it already does.
- Gutters are 16px and the row gap is 24px, the wall's phone values.
- **Person and work shelves:** one column. At 390px wide the track is 358px.
- **Book shelves:** two columns, via `.vt-grid[data-kind="book"] { grid-template-columns: repeat(auto-fill, minmax(min(160px, 100%), 1fr)); }`.
  - At 390px the tracks are (390 − 32 − 16) / 2 = 171px, and the 112×168 cover fits with room.
  - At 360px the tracks are 156px.
  - Under about 352px it falls to one column, because two 160px tracks no longer fit.
- Titles go to 15px, as on the wall. The whole card is the target, so nothing is under 44px.
- On the entry page, rows go to 16/24, and `.rv-nextcard` meta goes to 13/20 (the rule view's phone values in `rule.css`). External links stay inside the bezel rows, not in a floating bar.

---

## 4. Implementation plan

Write files bottom-up: leaves first, `page.tsx` last. A missing import 500s every route on a shared dev server.

### Phase 1: data, routes, cards, entry points

**Data and logic**
1. `src/data/vault.ts`: types, `vaultShelves`, and a first set of entries the owner writes. Seed shelves: People, Books, Work, and one curated shelf, Start here.
2. `src/lib/vault.ts`: derived helpers, pure and client-safe: `shelfEntries`, `entryById`, `entryHref`, `shelfHref`, `rulesInformedBy`, `vaultForRule`, `vaultCount`. It must not import `@/data/rule-sources` (the client-graph test enforces this).
3. `src/components/ui/icons.tsx`: add `Library`, `UserGroup`, `Book` (`Book01Icon`) and `Image` (`Image01Icon`). Observed: all four exist in the installed Hugeicons package.
4. `src/components/ui/vault-icon.tsx`: maps `VaultShelfIcon` to an icon, the counterpart of `category-icon.tsx`.

**Components** (`src/components/vault/`, every file marked `// design-system: strict`)

5. `vault.css`: `.vt-*` classes, scoped under `.vt`.
   - Declare `@property --vt-pad / --vt-gap / --vt-row-gap / --vt-section-gap` with the wall's initial values (24 / 20 / 28 / 48) and the same 1280px container step.
   - Use one phone block on PHONE_QUERY, plus forced-colours and reduced-motion blocks modelled on `gallery.css`.
6. `vault-card.tsx`: the card. A server component with no handlers.
7. `vault-frame-content.tsx`: one renderer per kind (image, cover, take). This is the only file a new kind must extend.
8. `vault-shelf.tsx`: section head plus grid. It takes a `VaultShelf` and its entries.
9. `vault-entry.tsx`: the entry page body (title, lede, bezel cards, related rows).
10. `vault-rail.tsx`: the Vault middle region (shelf rows).
11. `vault-menu.tsx`: the phone menu for Vault.
12. `vault-app.tsx` (client): the frame. Root `.shell` with `shellVars()`, the rail with `VaultRail` in its middle region, `PhoneBar`-style title menu, `<main id="main-content" class="shell-sheet">`, modal session, `Palette`.

**Shared shell extractions.** Behaviour must not change; the existing e2e suites must pass untouched.

13. `src/components/shell/rail.tsx`: split into `RailFrame` (brand row, a `middle` slot, bottom rows, collapse logic) and the catalog `Rail`. Move `setRail` and the `[` key into `rail-toggle.ts` so both frames share one move.
14. `src/components/shell/rail-vault-row.tsx`: the Vault bottom row, a `.rail-row` link with `aria-current` when on Vault.
15. `src/components/shell/geometry.ts` and `shell.css`: `STRIP_BOTTOM` 128 → 168, with the two `bottom: 128px` declarations updated together.
16. `src/components/shell/phone-menu.tsx`: extract `PhoneSheet` (scrim, dialog, Esc, arrow keys over `.phone-jump`, `trapTab`) so `PhoneMenu` and `VaultMenu` compose it. Add the Vault row to `PhoneMenu`.
17. `src/components/gallery/gallery-wall.tsx`: the end-of-wall Vault line.
18. `src/components/catalog-app.tsx`: before a router navigation to Vault, save the wall's `scrollTop` and focused tile into the entry's `axiom` state. Restore both in `onReady`. `src/lib/navigation/history.ts` gains the field.

**Routes**
19. `src/app/layout.tsx`: move the rules `CollectionPage` node and the rules-specific default description into `src/app/(catalog)/layout.tsx` or `page.tsx`. Keep `WebSite`, `Organization` and `Person` at the root.
20. `src/app/(vault)/layout.tsx`: mounts `VaultApp` and imports `vault.css`. Name no helper file `layout.ts`, `page.ts` or `route.ts` inside `src/app`.
21. `src/app/(vault)/vault/page.tsx`, `[shelf]/page.tsx`, `[shelf]/[id]/page.tsx`: static params, `dynamicParams = false`, `generateMetadata` with canonical, JSON-LD.
22. `src/app/(vault)/vault/[shelf]/[id]/opengraph-image.tsx`: the entry's card, in the style of `src/app/rules/[id]/opengraph-image.tsx`.
23. `src/app/sitemap.ts`: Vault URLs, with data-derived `lastModified`.
24. `src/components/shell/boot-script.ts`: either leave it alone and never use `q` or `collection` on Vault, or scope the filter check to catalog paths. Recommended: leave it, and add a test that Vault URLs carry neither.

### Phase 2: cross-links and search
25. `src/lib/vault-search.ts`: a small ranked search over title, people's names, authors, `take` and `why`, with the same normalisation as `rule-search.ts`.
26. `src/components/shell/palette.tsx`: the Vault group, after the rule groups, at most five rows, never "Best match".
27. `src/components/rule/from-vault.tsx`: "From the Vault" in the deep dive. `src/components/rule/inspector.tsx` mounts it under Related.
28. `src/lib/navigation/keyboard.ts` and `shortcuts-sheet.tsx`: the optional `vault` action column.

### Phase 3: new kinds and machine access
29. Tools, essays and skills: one `Vault*` type each and one frame renderer each. The skills shelf can read `src/lib/skills/catalog.ts` instead of duplicating it, so the shelf and the installer never disagree.
30. `src/app/vault.json/route.ts`, and a Vault section in `src/app/llms.txt/route.ts`.

### Delivery gate

Run the gate in `AGENTS.md`: `npm run lint`, `npm run typecheck`, `npm run check`, `npm run skills:check`, `npm test`, `npm run build`. Then run `npm run dev` and exercise the flows below at 1440×900, 1280×700, 390×844, 360×780 and 430×932, in both themes.

---

## 5. Tests that guard it

The repo's tests check claims, not just syntax (`src/data/__tests__/consistency.test.ts`). Vault makes new kinds of claim, and each gets a guard.

### `src/data/__tests__/vault.test.ts` (new)

**Identity and references**
- Every id is a unique slug.
- Every `workIds`, `by`, author slug and curated shelf id resolves to an entry of the right kind.
- Every kind shelf exists and holds every entry of its kind.
- No shelf is empty, and no shelf id matches an entry id under it.

**Rules**
- Every `ruleIds` entry is an existing rule id and not an alias. Check against `ruleAliases` in `@/data/ui-logic`, which `next.config.ts` redirects.

**Links**
- Every `href` is `https://`, carries no `utm_` or other tracking parameter, and is unique within an entry.

**Images**
- Every `src` exists under `public/`.
- Its real pixel size, read from the PNG or WebP header (no new dependency), equals the stated `width` and `height`.
- `alt` is not empty and not equal to the title.
- `credit` is not empty.

**Prose (house style, as `consistency.test.ts` enforces)**
- `why` is 60–160 characters and ends in one terminator. `take` is 3–12 words.
- Both use ’ rather than a straight apostrophe, and "gray" rather than "grey".

**Dates and books**
- `added` and `updated` are real dates, not in the future, and `updated ≥ added`.
- `year` lies between 1450 and the current year.
- `isbn13`, when present, passes its checksum.

**Cross-check with rule sources.** For every Vault link whose URL (origin + path) appears in `ruleSources` in `src/data/rule-sources.ts`, the entry's `ruleIds` must include every rule that cites it. Observed example: typo-2 cites "Butterick’s Practical Typography · Letterspacing". If that book is in the Vault without typo-2 in `ruleIds`, the test names both. The test runs on the server side of the graph, so the client-graph rule still holds.

**Counts on screen.** Every count the UI shows is computed, never written. Render the rail row, phone menu row, section heads and bar with `renderToStaticMarkup` and compare their numbers with `vaultCount` and `shelfEntries(…).length`.

### Extend existing guards
- `src/lib/__tests__/feature-css.test.ts`:
  - add `vault` to `FEATURE_DIRS` (colours, radii, 12px floor, phone query, strict marker)
  - add `.vt-frame:active` as the one other permitted `scale`, with a comment that it mirrors the wall's press
- `src/lib/__tests__/client-graph.test.ts`: add `src/components/vault` and `src/lib/vault.ts` to `ROOTS`.
- `src/lib/__tests__/shell-glyphs.test.ts`: scan `src/components/vault` for meaningful glyphs in `ink-faint`.
- `src/lib/__tests__/geometry.test.ts`: `[STRIP_TOP, STRIP_BOTTOM]` becomes `[60, 168]`, and the CSS still matches.
- New, beside `feature-css.test.ts`: assert that `vault.css`'s `@property` initial values, its 1280px step and its phone gutters equal `gallery.css`'s. "Vault cards sit on the wall's grid" is a claim, so it gets a test.
- `src/lib/__tests__/navigation.test.ts`: `createRoutes("").parseLocation("/vault")` is never read by the catalog, because Vault is outside the group. A route-tree test asserts that no `(catalog)` page exists under `vault/`. Another asserts that no Vault link uses `q` or `collection` (fact 5).
- A sitemap test: every static Vault param appears in `sitemap()`, and `lastModified` equals the newest date among the page's entries.
- A metadata test: every Vault page's `generateMetadata` returns its own canonical, never `"/"` (fact 4). The root layout no longer emits the rules `CollectionPage`.
- `src/components/shell/__tests__/`: the extracted `PhoneSheet` keeps Esc, arrow wrap and `trapTab` behaviour. Reuse the existing modal tests' fixtures.

### `e2e/vault.spec.ts` (new, Playwright)

**Back/Forward matrix across the group boundary.** This is the release blocker. Check each case:
1. wall → Vault row → Back: the wall, at the same scroll, with the tile focused that had focus.
2. wall → rule → Vault row → Back → Back: the rule, then the wall at that rule's tile.
3. a direct load of `/vault/books/<id>` → logo: the wall. Back returns to the entry.
4. Vault → palette → a rule → Back: Vault.

**Rail**
- On Vault, the Vault row has `aria-current="page"`.
- `[` collapses and expands the rail on Vault with the same 220ms / 140ms move.
- The strip still fits at 1280×700 with no steady column (`data-steady` absent).

**Phone at 390, 360 and 430**
- The menu has a Vault row with the right count.
- The Vault title menu opens and closes, and focus returns to its opener.
- The book shelf shows two columns at 390 and 360.
- No horizontal overflow.

**Keyboard**
- Tab reaches every card in reading order, and each card's focus ring is visible.
- ⌘K opens the palette on Vault. `?` lists only the actions that work there.

**Reduced motion and forced colours**
- With reduced motion, there is no press scale.
- With forced colours, frames keep a `CanvasText` outline.

**No-script**
- `/vault` renders every shelf's heading and real links. Each `#<shelf>` hash lands on its section.

---

## 6. Open questions for the owner

- **Images.** Covers and work screenshots belong to their makers. The model allows an entry with no image, which falls back to the `take` line. Decide per entry, and keep a credit on each image that ships. *Uncertain:* whether showing covers needs permission where this site is published. This needs a legal reading, not mine.
- **Soft navigation or a full load into Vault.** Soft is recommended, gated on the Back/Forward matrix. If one case fails, a plain `<a>` is the correct fallback.
- **"Start here."** One curated, mixed shelf is proposed for the index's first section. It is the one place the kind chip appears.
- **The name in the UI.** "Vault" is short and fits the 240px rail. If entries ever need a verb, "Open the Vault" reads well, so the label holds.
