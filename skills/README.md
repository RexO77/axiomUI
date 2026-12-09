# Axiom UI agent skills

Axiom UI's 138 UI design rules, packaged as agent skills for Claude Code, Codex, Cursor, OpenCode, Gemini CLI, GitHub Copilot and Windsurf.

**These files are generated. Do not edit them by hand.** Change rules in `src/data/`, skill prose in `src/lib/skills/templates/`, then run `npm run skills:build`. CI fails when this folder is out of sync.

## Install

```sh
npx skills add RexO77/axiomUI
```

## Skills

Each listed skill is complete and self-contained. Core skills carry every rule; domain skills carry focused rules with sharper triggers; direction skills pick a design language for the product’s genre and market, and carry the rules their playbooks cite. The npm installer has not been published; install these files from GitHub.

| Skill | Group | Rules | What it covers | Install on its own |
|---|---|---|---|---|
| `axiomui` | Core | 138 | Every Axiom UI rule, indexed by domain, with full reasoning one file away. | `npx skills add RexO77/axiomUI --skill axiomui` |
| `axiomui-website-upgrade` | Core | 138 | A step-by-step guide to improving an existing interface in code using Axiom UI rules. | `npx skills add RexO77/axiomUI --skill axiomui-website-upgrade` |
| `axiomui-audit` | Core | 138 | A read-only design review where every finding cites a rule, a location and a fix. | `npx skills add RexO77/axiomUI --skill axiomui-audit` |
| `axiomui-typography` | Domain | 17 | Interface text, from labels and display headings to long passages and mixed-direction names. | `npx skills add RexO77/axiomUI --skill axiomui-typography` |
| `axiomui-layout` | Domain | 15 | Grouping, measure, padding, alignment, sticky headers, media space, crops and reflow. | `npx skills add RexO77/axiomUI --skill axiomui-layout` |
| `axiomui-color` | Domain | 9 | Accent and status roles, text and control contrast, hover feedback, dark themes and elevation. | `npx skills add RexO77/axiomUI --skill axiomui-color` |
| `axiomui-components` | Domain | 15 | Action hierarchy, links and buttons, product evidence, overlays, button states and charts. | `npx skills add RexO77/axiomUI --skill axiomui-components` |
| `axiomui-forms` | Domain | 15 | Field labels, input purpose, choices, validation, retaining answers after errors and sign-in codes. | `npx skills add RexO77/axiomUI --skill axiomui-forms` |
| `axiomui-system` | Domain | 14 | Loading, empty states, error recovery, return to results, hit areas, keyboard, reflow and motion. | `npx skills add RexO77/axiomUI --skill axiomui-system` |
| `axiomui-motion` | Domain | 26 | Timing, easing, interruption, gestures, reduced motion and browser animation performance. | `npx skills add RexO77/axiomUI --skill axiomui-motion` |
| `axiomui-accessibility` | Domain | 23 | Keyboard focus, targets, contrast, links, headings, drag alternatives, pause controls and reflow. | `npx skills add RexO77/axiomUI --skill axiomui-accessibility` |
| `axiomui-mobile` | Domain | 30 | Phone layouts, touch input, navigation, sheets, text size and feedback. | `npx skills add RexO77/axiomUI --skill axiomui-mobile` |
| `axiomui-direction` | Direction | 54 | Reads the product and its market, picks a design language that fits, then routes the build. | `npx skills add RexO77/axiomUI --skill axiomui-direction` |
| `axiomui-saas` | Direction | 20 | Design languages for apps, dashboards and tools, chosen by who uses them and how often. | `npx skills add RexO77/axiomUI --skill axiomui-saas` |
| `axiomui-marketing` | Direction | 13 | Design languages for landing pages, homepages and launches, matched to the market they sell into. | `npx skills add RexO77/axiomUI --skill axiomui-marketing` |
| `axiomui-commerce` | Direction | 17 | Design languages for storefronts, product pages and checkout, from single-product shops to catalogs. | `npx skills add RexO77/axiomUI --skill axiomui-commerce` |
| `axiomui-content` | Direction | 12 | Design languages for documentation, publications, blogs and changelogs, built for reading. | `npx skills add RexO77/axiomUI --skill axiomui-content` |
| `axiomui-portfolio` | Direction | 9 | Design languages for personal sites, studios and case studies with a point of view. | `npx skills add RexO77/axiomUI --skill axiomui-portfolio` |

Rules and reasoning: https://axiomui.nischal.fyi
