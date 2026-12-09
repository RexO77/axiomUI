# Companion skills registry

The direction router hands a job to an outside skill only when that skill does the job better than Axiom UI and the person agrees to install it. This file lists the candidates checked on 2026-12-09, with the evidence for each one. It also lists the candidates that were rejected and the reasons.

Two labels mark the claims. **Observed** means I saw it in the repository through the GitHub API, in the skill file itself or on the maintainer's live page. **Recommended** is my judgment about routing. Nothing was installed. Dates are the last commit that touched the skill folder, not the last push to the repository.

## How each entry was checked

- The repository exists, is not archived, and the skill folder contains a `SKILL.md` (observed, `gh api repos/<owner>/<repo>/git/trees/HEAD?recursive=1`).
- The license comes from the repository's license field, a `LICENSE` file inside the skill folder, or the skill's `license:` frontmatter, whichever exists (observed).
- The last-change date comes from `gh api "repos/<owner>/<repo>/commits?per_page=1&path=<skill folder>"` (observed).
- The `--skill` value is the `name:` in the skill's frontmatter, not the folder name. In `vercel-labs/skills` 1.10.1, `filterSkills` matches `skill.name || basename(skill.path)`, so the frontmatter name wins whenever it exists (observed, `src/skills/discovery.ts`). The two differ for Vercel's React skills: the folder `react-view-transitions` installs as `vercel-react-view-transitions`.
- The skills CLI 1.10.1 declares `node >=22.20.0` (observed, `package.json`). A person on Node 20 cannot run any install command below.

## Rules for the router (recommended)

1. **Name the job, the skill and the command.** Run the command only after the person says yes. Add nothing to the command beyond what this file gives, except `-g` or `-a <agent>` if the person asks for them.
2. **Check before offering.** Run `npx skills list` or look in the agent's skills folder. Several of these skills are already common. A person may also have a re-hosted copy with the same name (see Interface Craft below). Read the installed copy's `source` in `~/.agents/.skill-lock.json` before treating it as the real one.
3. **Pass the direction record as the brief.** Every companion that makes visual choices (Stageshow, frontend-design, Impeccable) follows the brief it is given. Hand over the chosen design language, its tokens and the surface. Otherwise the companion applies its own defaults, which can contradict the chosen direction.
4. **Ask the companion a concrete question.** Emil Kowalski's skills open with a fixed one-line reply when invoked without a question, for example "respond only with: I'm ready to review your animations…" (observed in `review-animations` and `interrupt-ui`). Invoke them with the target and the job in the same message.
5. **Say what the install brings along.** Stageshow ships a Vite playground and filming scripts that need `npm install` inside the skill folder. Impeccable runs an engine binary that it downloads to `~/.impeccable/bin/` on first use. Jakub Krehel's `viewport-audit` saves screenshots to the desktop. Each is observed in the README or skill file, and the person should hear it before agreeing.
6. **Never route to a rejected entry,** even if it is already installed. Say why if asked.

## Quick reference

Genres follow `src/lib/skills/templates/genres/`: marketing, saas, commerce, content, portfolio.

| Skill (`--skill` value) | Maintainer | Hand off for | Genres | License | Skill last changed |
| --- | --- | --- | --- | --- | --- |
| `stageshow` | Benji Taylor | Faux product UI: a hero demo, feature-card still or cursor walkthrough | marketing, saas, portfolio | MIT | 2026-11-05 |
| `interrupt-ui` | Emil Kowalski | Clicking through every animation halfway and fixing the ones that jump | saas, marketing, commerce | MIT | 2026-12-08 |
| `fix-layout-shift` | Emil Kowalski | Recording and fixing every layout shift on a throttled load | all | MIT | 2026-12-02 |
| `gestures` | Emil Kowalski | Building drag, swipe, fling and sheet physics | saas, commerce | MIT | 2026-11-29 |
| `prototype` | Emil Kowalski | Several real variants of one component behind a live picker | all | MIT | 2026-11-13 |
| `break-ui` | Emil Kowalski | Worst-case data behind a demo/worst-case toggle | saas, commerce | MIT | 2026-11-13 |
| `pick-ui-library` | Emil Kowalski | Choosing a toast, drawer, command menu or chart library | saas, commerce | MIT | 2026-11-29 |
| `learn-taste` | Emil Kowalski | Turning a session's corrections into rules in `DESIGN.md` | all | MIT | 2026-11-13 |
| `impeccable` | Paul Bakaus | Live in-browser variant iteration, and a slop detector in CI | marketing, saas, content | Apache-2.0 | 2026-12-02 |
| `frontend-design` | Anthropic | A greenfield page with no brand and no fitting genre language | marketing, portfolio | Apache-2.0 | 2026-09-03 |
| `web-design-guidelines` | Vercel | A terse `file:line` pass against Vercel's guidelines, when asked by name | saas | MIT (README) | 2026-11-09 |
| `vercel-react-view-transitions` | Vercel | Route and shared-element transitions with React's `<ViewTransition>` | saas, content, commerce | MIT | 2026-10-27 |
| `viewport-audit` | Jakub Krehel | Sweeping every width, fixing breaks, before/after screenshots | all | MIT | 2026-12-08 |
| `explain-interface` | Jakub Krehel | Explaining how a reference site or effect was built | all | MIT | 2026-11-17 |
| `better-writing` | Jakub Krehel | Interface copy: labels, errors, empty states, confirmations | saas, commerce | MIT | 2026-11-17 |
| `extract-taste` | Julien Thibeaut | Turning a reference ("make it feel like X") into a measured taste canvas | marketing, portfolio, content | MIT | 2026-12-04 |
| `filming-software` | Julien Thibeaut | A launch film of the product rendered to MP4 | marketing, saas | MIT | 2026-11-30 |
| `link-previews` | Josh Puckett | Per-page Open Graph images in the site's own type and color | content, marketing, portfolio, commerce | MIT | 2026-11-20 |
| `design-system-boss` | Arlan Marat | A whole-app design-system cleanup on an app that already ships | saas | MIT | 2026-11-16 |
| `shadcn` | shadcn/ui | Adding, styling or composing shadcn/ui components in a `components.json` project | saas, commerce | MIT | 2026-12-07 |
| `core-web-vitals` | Addy Osmani | LCP, INP and CLS work from field and lab evidence | all | MIT | 2026-08-24 |
| `gsap-scrolltrigger` | GreenSock | Scroll-linked, pinned or scrubbed motion in a project that already uses GSAP | marketing | MIT | 2026-04-21 |

## Accepted entries

### Stageshow

- **Maintainer:** Benji Taylor ([benji.org/stageshow](https://benji.org/stageshow)).
- **Repo:** [github.com/benjitaylor/skills](https://github.com/benjitaylor/skills), 4,526 stars (observed).
- **Install:** `npx skills add benjitaylor/skills --skill stageshow` (observed on benji.org/stageshow; folder and frontmatter name match).
- **Folder:** `stageshow/` at the repository root. It holds `SKILL.md`, `kit/`, `examples/`, `teaching/`, `references/`, `scripts/` and `playground/` (observed).
- **License:** MIT, in `stageshow/LICENSE`. The repository itself has no license field, so a repo-level check reports none (observed). Bundled brand icons carry their own licenses in `stageshow/kit/brands/` (observed).
- **Last change:** 2026-11-05, "Stageshow 1.1.1: fix playground shake with always-on scroll bars" (observed). Frontmatter version 1.1.1.
- **Excellent at:** Faux product UI that reads as a real product. It has a named failure taxonomy ("too much", "wireframe", "boxed", "flat", "bland"), sizes per placement (about 720 × 340 for a hero beside copy, 358 wide for the compact phone design), a word budget of 3 to 7 real strings, 16 gold examples to copy from, and a filming script whose `--gate` must end with `rehearsal passed` before handover (all observed in `SKILL.md`). Nothing in Axiom builds marketing illustrations of a product.
- **Hand off when (recommended):** a hero or feature card needs a demo of the product, a still product shot, a cursor walkthrough, a bento of product tiles, or a docs hero. That covers the marketing and SaaS playbooks wherever they call for "show the product".
- **Do not hand off when (recommended):** the product has real screenshots or a real embeddable component that tells the story. A real product beats a faux one when it exists and is legible at the size. Also skip it for anything that is not React, since its kit and examples are React and plain CSS (observed).
- **Overlap with Axiom:** low. Axiom's motion and layout rules still apply to the page around the demo. Stageshow's own framing rules govern the demo itself.
- **Brings along:** a playground that needs `npm install` and `npm run dev`; dev dependencies include Vite 6 and `playwright-core` 1.48, and it requires Node 20.19 or later (observed, `stageshow/package.json`).

### Emil Kowalski's skills

- **Maintainer:** Emil Kowalski ([emilkowal.ski](https://emilkowal.ski)). The README says the skills draw on his work at Vercel and Linear (observed).
- **Repo:** [github.com/emilkowalski/skills](https://github.com/emilkowalski/skills), MIT, 63,896 stars, last push 2026-12-08 (observed). 22 skills under `skills/<name>/` (observed).
- **Install one skill:** `npx skills add emilkowalski/skills --skill <name>`. The README's own command, `npx skills@latest add emilkowalski/skills`, installs all 22 (observed). Recommended: install one at a time, because several of them overlap with Axiom's motion rules.
- **Overlap with Axiom:** high for the skills that teach motion rules (`emil-design-eng`, `animate`, `review-animations`, `improve-animations`, `choreograph`, `apple-design`, `animation-performance`, `mobile-native`). Axiom's motion, mobile and accessibility skills already carry rules for easing, duration, origin, tooltip delay and reduced motion. Recommended: do not route to those eight. Route only to the skills below, which *do* a job that Axiom only describes.

| Skill | Excellent at (observed in its `SKILL.md`) | Hand off when (recommended) | Do not when (recommended) |
| --- | --- | --- | --- |
| `interrupt-ui` | It lists everything that opens, closes or moves, interrupts each one halfway in a running app and fixes the ones that jump. Hard rules include "Always animate from where the element is right now" and "State changes on the click, not when the animation ends". It clicks only through demo data. | The motion pass after a build, especially for menus, sheets, toasts and toggles. | There is no running local or test environment to click through. |
| `fix-layout-shift` | It loads every page on a slow connection at mobile and desktop widths, records every shift on load and after interaction, fixes the cause and produces before/after video (README). | CLS complaints, font swaps, images without dimensions, number widths that change. | The problem is field CLS across many pages. Then `core-web-vitals` covers the measurement side better. |
| `gestures` | Drag, swipe and sheet interactions that track the finger 1:1, carry release velocity and can be caught mid-animation. Since 2026-11-29 it recommends Base UI's Drawer for drawers and sheets (commit message). | Building a drawer, swipe-to-dismiss, a reorderable list or a carousel with momentum. | The surface needs no gesture. Axiom's rule that every drag has a click path still applies on top. |
| `prototype` | Several genuinely different versions of one piece behind a live picker, each meeting his craft bar. | The direction is undecided at the component level and the person wants to compare options with real data. | The direction record already fixes the treatment. |
| `break-ui` | Worst-case data (long names, unbreakable emails, zero and huge counts, non-Latin text) behind a "Demo data / Worst case" toggle, with a report of what broke. | Lists, tables, cards and profile UI before shipping in SaaS and commerce. | Static marketing copy with fixed content. |
| `pick-ui-library` | A curated list of libraries he uses for primitives, toasts, drawers, command menus, OTP, numbers, charts, virtualization, drag and drop, state and styling. | The build is about to hand-roll a toast, drawer or command menu. | The project already has a component library that covers it. |
| `learn-taste` | Collects the session's design corrections, including the person's own edits, and writes each as a rule with its reason in `DESIGN.md`, a project skill or a lint check. | End of a direction session, to keep the chosen language from drifting. | The project keeps its direction somewhere other than `DESIGN.md` and the person does not want a new file. |

`animate-expo` (React Native and Expo) is excellent but outside Axiom's web scope. Recommended: mention it only when the target is a React Native app.

### Impeccable

- **Maintainer:** Paul Bakaus (creator of jQuery UI, per his GitHub profile, observed).
- **Repo:** [github.com/pbakaus/impeccable](https://github.com/pbakaus/impeccable), Apache-2.0, 124,205 stars, last push 2026-12-09 (observed).
- **Install:** the maintainer's documented path is `npx impeccable install`, which detects the coding tools, asks about scope and offers a design hook (observed, README). The generic path, `npx skills add pbakaus/impeccable --skill impeccable`, matches how this machine's copy was installed (observed in `~/.agents/.skill-lock.json`: source `pbakaus/impeccable`, path `.agents/skills/impeccable/SKILL.md`). The repository has copies of the skill in about 20 agent folders. The CLI drops later copies with the same name (observed in `discovery.ts`), so only one is installed. The generic path does not set up the hook. Recommended: offer the skills CLI command for consistency, and tell the person that `npx impeccable install` adds the hook.
- **Folder:** `.agents/skills/impeccable/` (also `.claude/skills/impeccable/` and others). Last change 2026-12-02, release 4.13.1 (observed).
- **Excellent at:** two things nothing else in this list does. `/impeccable live` opens the running dev server with an overlay, hot-swaps variants of a selected element and writes the accepted one back to source. `npx impeccable detect` scans source or a rendered URL and emits SARIF or GitHub annotations, with exit code 2 meaning findings (both observed, README).
- **Hand off when (recommended):** the person wants to iterate on an existing element in the browser, or wants a slop check in CI that will fail a pull request.
- **Do not hand off when (recommended):** the job is a critique or audit. Its `critique` and `audit` commands, along with `typeset`, `layout`, `colorize` and `polish`, overlap with `axiomui-audit` and `axiomui-website-upgrade`, and two auditors give conflicting reports. Do not use it to pick the direction either. `init` writes `PRODUCT.md` and `document` writes `DESIGN.md` (observed), which would compete with the direction record.
- **Overlap with Axiom:** high on review and polish, none on live iteration and the CI detector.
- **Brings along:** a self-contained engine binary that ships next to the skill or downloads once into `~/.impeccable/bin/` (observed, README).

### Anthropic's frontend-design

- **Maintainer:** Anthropic.
- **Repo:** [github.com/anthropics/skills](https://github.com/anthropics/skills), folder `skills/frontend-design/` (observed).
- **Install:** `npx skills add anthropics/skills --skill frontend-design`.
- **License:** Apache-2.0, in `skills/frontend-design/LICENSE.txt`. The repository has no license field, and its README says many skills are Apache 2.0 (observed). Recommended: cite the folder's license file, not the repository.
- **Last change:** 2026-09-03, "Update frontend-design skill to avoid generic design defaults (#1713)" (observed).
- **Excellent at:** grounding a new design in the subject matter and refusing defaults. It names five clusters that generated design falls into, with values: a cream background near `#F4F1EA` with a terracotta accent near `#D97757`; near-black with one acid accent; broadsheet hairlines; the SaaS card kit with `rgba(0,0,0,.1)` shadows; and template chrome such as tracked all-caps eyebrows and a `→` on every link. It plans in two passes with 4 to 6 named hex values (observed).
- **Hand off when (recommended):** a single greenfield page with no brand, no existing tokens and no genre language in Axiom that fits, such as an event, art or one-off campaign page where a distinctive look is the brief.
- **Do not hand off when (recommended):** the direction router has already chosen a language. Choosing a direction is the router's own job, and frontend-design would choose a second one. Its blanket bans (all-caps labels, mono data labels, numbered markers that are not a sequence) may also contradict a chosen language. It says "the brief's own words always win" (observed), so if it must run, pass the direction record as the brief.
- **Overlap with Axiom:** high with the direction skill itself, low with the rules.

### Vercel: web-design-guidelines and vercel-react-view-transitions

- **Maintainer:** Vercel.
- **Repo:** [github.com/vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills), 35,688 stars, last push 2026-11-20 (observed). There is no `LICENSE` file. The README's License section says "MIT" (observed), and `vercel-react-view-transitions` also declares `license: MIT` in frontmatter (observed). Recommended: acceptable, but record the license as stated in the README.
- **`web-design-guidelines`:** `npx skills add vercel-labs/agent-skills --skill web-design-guidelines`. Folder `skills/web-design-guidelines/`, last changed 2026-11-09. It bundles a snapshot of [vercel-labs/web-interface-guidelines](https://github.com/vercel-labs/web-interface-guidelines) (MIT) pinned to commit `434b7f9` with a SHA-256, tells the agent not to fetch rules from the network, and reports findings as `file:line` (all observed). Hand off (recommended) only when the person asks for Vercel's guidelines by name, or wants a fast lint-style pass over React or Next.js files. Do not hand off for a general audit: it overlaps heavily with `axiomui-audit`, and Axiom's findings carry rule IDs and fixes.
- **`vercel-react-view-transitions`:** `npx skills add vercel-labs/agent-skills --skill vercel-react-view-transitions`. Folder `skills/react-view-transitions/`, last changed 2026-10-27, "recommend stable React 19.3 for view transitions" (observed). It covers `<ViewTransition>`, `addTransitionType`, the view-transition pseudo-elements and Next.js integration (observed). Hand off (recommended) for route changes, shared-element transitions and directional navigation in React 19.3+ or Next.js. Do not hand off for component micro-interactions, or for projects not on React. Overlap with Axiom: Axiom decides whether and how long things move. This skill supplies the React API that does it.
- `vercel-react-best-practices` (performance) and `vercel-composition-patterns` are solid engineering skills, but they do not belong to a design router. Recommended: leave them out.

### Jakub Krehel's skills

- **Maintainer:** Jakub Krehel ([jakub.kr](https://jakub.kr), who publishes the design engineering magazine [Interfaces](https://interfaces.dev), per the README).
- **Repo:** [github.com/jakubkrehel/skills](https://github.com/jakubkrehel/skills), MIT, 13,830 stars, last push 2026-12-08, 17 skills (observed).
- **Install:** `npx skills add jakubkrehel/skills --skill <name>`.
- **Overlap with Axiom:** very high for `better-ui`, `better-typography`, `better-colors`, `better-layout`, `better-accessibility`, `better-motion`, `better-interface` and `interface-review`. These match Axiom's typography, color, layout, accessibility, motion and audit skills one for one. This machine already has `better-colors`, `better-layout`, `better-typography` and `better-ui` installed (observed, lock file). Recommended: never route to them. They would compete with Axiom's own rules.

| Skill | Excellent at (observed) | Hand off when (recommended) | Do not when (recommended) |
| --- | --- | --- | --- |
| `viewport-audit` | Audits every width from phone to desktop, fixes what breaks and saves annotated before and after screenshots to the desktop. Last changed 2026-12-08 with an overflow sweep and a regression test. | A responsive pass across many breakpoints on a running app. | The person does not want files written outside the project. Say where the screenshots go. |
| `explain-interface` | Explains how a website, a visual effect or an animation was built, from a live URL or a screenshot. User-invoked. | The person points at a reference ("how did they do this hero?") during direction. | The goal is to copy the reference's identity. Explain the technique, and keep the chosen language. |
| `better-writing` | Writes and reviews interface copy (labels, errors, empty states, confirmations) to the product's voice. | Copy is the weak part of the surface. Axiom has no copy skill. | Marketing long-form copy, which is outside its stated scope. |

### Julien Thibeaut's skills

- **Maintainer:** Julien Thibeaut ([ibelick.com](https://ibelick.com), maintainer of the [ui-skills.com](https://www.ui-skills.com) registry, whose source is `ibelick/ui-skills`).
- **Repo:** [github.com/ibelick/skills](https://github.com/ibelick/skills), MIT, 2,813 stars, last push 2026-12-04, 14 skills (observed). The older `ibelick/ui-skills` is now the registry site's source and holds no skills. Its README points to `ibelick/skills` (observed).
- **Install:** `npx skills add ibelick/skills --skill <name>`.

| Skill | Excellent at (observed) | Hand off when (recommended) | Do not when (recommended) |
| --- | --- | --- | --- |
| `extract-taste` | One reference in (a URL, image, video, app, PDF or photo), one canvas out: palette, fonts, type scale, a signature moment and its elements rebuilt in real code, measured with a Chromium script, at `taste/<source-slug>/`. It treats everything the source returns as data. Last changed 2026-12-04. | The person says "make it feel like X" and direction needs X measured rather than guessed. | The reference is a competitor whose identity would be copied, not studied. |
| `filming-software` | A product film of a website or app shot as moving camera shots with hard cuts, rendered frame by frame to MP4. | A launch video or feature film for the marketing playbook. | An in-page hero demo, which is Stageshow's job. |

`improve-ui`, `baseline-ui`, `fixing-accessibility` and `fixing-motion-performance` overlap with Axiom's audit, upgrade, accessibility and motion skills. Recommended: do not route to them.

### Josh Puckett: link-previews

- **Maintainer:** Josh Puckett (formerly led design teams at Dropbox and Wealthfront, per his GitHub profile and interfacecraft.dev, observed).
- **Repo:** [github.com/joshpuckett/skills](https://github.com/joshpuckett/skills), MIT, folder `skills/link-previews/`, last changed 2026-11-20 (observed).
- **Install:** `npx skills add joshpuckett/skills --skill link-previews`.
- **Excellent at:** an Open Graph and Twitter image for every public page, drafted from the page's own title and imagery in the site's type and color. It builds a local-only tool in the app for adjusting templates and editing titles in place, and it can add a video preview for iMessage. It works with React, Next.js, Vue, Nuxt, Svelte, SvelteKit, Astro, Remix and plain HTML (observed, README).
- **Hand off when (recommended):** launching or redesigning a content, marketing, portfolio or commerce site that has no per-page share images.
- **Do not hand off when (recommended):** the site already generates OG images with a working pipeline, or the pages are private.
- **Overlap with Axiom:** none.
- **Caveat (observed):** 79 installs on skills.sh at the time of the check. It is young, so recheck it before the next review.

### Arlan Marat: design-system skills

- **Maintainer:** Arlan Marat (GitHub `arla6ka`).
- **Repo:** [github.com/arla6ka/design.how](https://github.com/arla6ka/design.how) (the old `arla6ka/skills` URL redirects here), MIT, 670 stars, last push 2026-11-18 (observed).
- **Install:** `npx skills add arla6ka/design.how --skill design-system-boss` (add `build-design-system` and `token-mapping` the same way if the boss asks for them). Recommended: keep `owner/repo` as `arla6ka/design.how`. The redirect works today, but the lock file on this machine still records `arla6ka/skills`.
- **Folder:** `skills/design-system-boss/`, last changed 2026-11-16 (observed).
- **Excellent at:** routing a vague whole-app ask ("our UI is a mess", "we hardcode colors everywhere") into phases: token extraction, component states and specs, migration and a token-mapping report. Each skill names its neighbors and when to hand off (observed in frontmatter descriptions).
- **Hand off when (recommended):** a shipping SaaS app needs tokens extracted or hardcoded values mapped onto an existing system after direction is set.
- **Do not hand off when (recommended):** a new site with no existing UI. Direction plus Axiom's rules come first.
- **Overlap with Axiom:** low. `axiomui-system` covers system *states* (loading, errors, undo), not design-system construction.
- **Confidence:** lower on reputation than the others. The work is rigorous, but I found no independent standing for the author beyond the repository.

### shadcn/ui: shadcn

- **Maintainer:** the shadcn/ui project.
- **Repo:** [github.com/shadcn-ui/ui](https://github.com/shadcn-ui/ui), MIT, folder `skills/shadcn/`, last changed 2026-12-07 (observed).
- **Install:** `npx skills add shadcn-ui/ui --skill shadcn`.
- **Excellent at:** the official CLI workflow for adding, searching, fixing and composing components, registries, presets, and applying a `DESIGN.md` or brand spec to shadcn/ui. It restricts its Bash use to `npx shadcn@latest`, `pnpm dlx shadcn@latest` and `bunx --bun shadcn@latest`, and it is not user-invocable (observed, frontmatter).
- **Hand off when (recommended):** the project has a `components.json`.
- **Do not hand off when (recommended):** the project uses another component library.
- **Overlap with Axiom:** none on API. Axiom's component rules still decide treatment.

### Addy Osmani: core-web-vitals

- **Maintainer:** Addy Osmani.
- **Repo:** [github.com/addyosmani/web-quality-skills](https://github.com/addyosmani/web-quality-skills), MIT, folder `skills/core-web-vitals/`, last changed 2026-08-24 (observed).
- **Install:** `npx skills add addyosmani/web-quality-skills --skill core-web-vitals`.
- **Excellent at:** LCP, INP and CLS work using field and lab evidence (observed, description).
- **Hand off when (recommended):** a page fails Core Web Vitals, or a heavy hero or motion layer needs a performance check before launch.
- **Do not hand off when (recommended):** the job is visual. The repo also has `accessibility` and `web-quality-audit`, which overlap with Axiom's accessibility and audit skills.
- **Staleness:** three and a half months without a change. Recheck it at the next review.

### GreenSock: gsap-scrolltrigger and gsap-core

- **Maintainer:** GreenSock, the GSAP team ("Official AI skills for GSAP", observed).
- **Repo:** [github.com/greensock/gsap-skills](https://github.com/greensock/gsap-skills), MIT, 19,710 stars (observed).
- **Install:** `npx skills add greensock/gsap-skills --skill gsap-scrolltrigger` (or `gsap-core`, `gsap-react`).
- **Last change:** skill folders 2026-04-21, repository push 2026-07-29 (observed). This is the stalest accepted entry. It is kept because it is the library's own documentation of a stable API.
- **Hand off when (recommended):** the project already uses GSAP and needs pinned, scrubbed or scroll-linked sections.
- **Do not hand off when (recommended):** the project does not use GSAP. Never add GSAP to get scroll effects, since Axiom's motion rules and the marketing playbook's restraint come first.

## Held back or rejected

| Candidate | Status | Reason (observed unless marked) |
| --- | --- | --- |
| Josh Puckett, Interface Craft | Not installable | The author's GitHub has no Interface Craft skill. `joshpuckett/skills` holds only `link-previews`, and `joshpuckett/claude` holds only `rumi`. [interfacecraft.dev](https://interfacecraft.dev) is a membership library that is closed until January 2027 and mentions skill files for members. Public copies are third-party re-hosts: `hunterbastian/hunters-skills` has no license and 0 stars (this machine's `interface-craft`, `dialkit`, `design-critique` and `storyboard-animation` trace to it, frontmatter `source: adapted:josh-puckett`); `jscraik/websites` and `onmax/skills` also turn up in search. Recommended: never route to a re-host. Recheck after the library reopens. |
| Josh Puckett, DialKit | Not a skill | `joshpuckett/dialkit` is an MIT library and contains no `SKILL.md`. |
| Rauno Freiberg | No skill | No skills repository exists. [`raunofreiberg/interfaces`](https://github.com/raunofreiberg/interfaces) was last pushed 2023-09-07 and has no license. It is worth reading but not installable. |
| `raphaelsalaja/userinterface-wiki` | Rejected: stale | MIT, but the skill folder last changed 2026-03-17, nine months ago. |
| `jakubkrehel/make-interfaces-feel-better` | Rejected: duplicate | Maintained (2026-12-02) and MIT, but it covers polish that Axiom and the author's own `better-ui` already cover. |
| `remotion-dev/skills` | Held back: license unclear | Official and active (2026-12-07), but the repository has no license file or license field, and Remotion has its own commercial license terms. Recommended: revisit if a license file appears. For product films, `filming-software` covers the need. |
| `LottieFiles/motion-design-skill` | Rejected: average | MIT and active, but it is generic motion advice (Disney principles, "motion personality" archetypes) and includes a prompt to suggest the vendor's Creator MCP. |
| `Leonxlnx/taste-skill` (`design-taste-frontend`) | Rejected | Popular (127k stars) and MIT, but its frontmatter installs a `Stop` hook that runs a 600-second gate script. Its nine house rules "win over everything else", including forced hover lifts and "one section per screen". It would override the chosen direction, and a router should not install a hook through a skill without saying so. |
| `nextlevelbuilder/ui-ux-pro-max-skill` | Rejected: average | Popular (161k stars) and MIT, but it is a catalog of 194 palettes and 74 font pairings. That is the generic advice Axiom exists to replace. |
| `AgentsORG/design-engineering` | Rejected | 61 stars and an unknown maintainer. It bundles 13 agents and a "design council", which is more surface than a companion should bring. |
| `mattpocock/skills` | Out of scope | Excellent and MIT (343k stars, active), but its skills cover engineering process (TDD, diagnosis, codebase design). Recommended: a dev-side router, not the design direction router. |
| `vercel-labs/web-interface-guidelines` | Use the skill instead | The guidelines repository is a document plus `install.sh`, not a skill folder. The installable form is `web-design-guidelines` above. |

## Notes for `src/lib/skills/companions.ts`

- The `skill` field's comment says "The skill's folder name, as the skills CLI installs it". The CLI selects by frontmatter `name` (observed), so the field should hold the frontmatter name. For every accepted entry except `vercel-react-view-transitions`, the two are identical.
- `companionInstallCommand` builds `npx skills add ${repo} --skill ${skill}`. That matches every accepted entry. Impeccable's maintainer prefers `npx impeccable install`, so the router text should mention it next to the generated command.
- `verified` should be `2026-12-09` for all entries above.
- The license column should say where the license was found when the repository has no license field: Stageshow (`stageshow/LICENSE`), frontend-design (`skills/frontend-design/LICENSE.txt`), Vercel (README).

## Verified install commands

```
npx skills add benjitaylor/skills --skill stageshow
npx skills add emilkowalski/skills --skill interrupt-ui
npx skills add emilkowalski/skills --skill fix-layout-shift
npx skills add emilkowalski/skills --skill gestures
npx skills add emilkowalski/skills --skill prototype
npx skills add emilkowalski/skills --skill break-ui
npx skills add emilkowalski/skills --skill pick-ui-library
npx skills add emilkowalski/skills --skill learn-taste
npx skills add pbakaus/impeccable --skill impeccable
npx skills add anthropics/skills --skill frontend-design
npx skills add vercel-labs/agent-skills --skill web-design-guidelines
npx skills add vercel-labs/agent-skills --skill vercel-react-view-transitions
npx skills add jakubkrehel/skills --skill viewport-audit
npx skills add jakubkrehel/skills --skill explain-interface
npx skills add jakubkrehel/skills --skill better-writing
npx skills add ibelick/skills --skill extract-taste
npx skills add ibelick/skills --skill filming-software
npx skills add joshpuckett/skills --skill link-previews
npx skills add arla6ka/design.how --skill design-system-boss
npx skills add shadcn-ui/ui --skill shadcn
npx skills add addyosmani/web-quality-skills --skill core-web-vitals
npx skills add greensock/gsap-skills --skill gsap-scrolltrigger
```

"Verified" means the repository, the folder and the frontmatter name were confirmed through the GitHub API, and the name matches the CLI's selection logic. Only Stageshow's command was also confirmed on the maintainer's own page. None of these commands was run.
