/**
 * Companion skills: excellent public skills by other people that the direction
 * skills hand a job to when it is their speciality (a looping hero demo, a
 * motion pass). Every entry was checked against its repository on `verified`.
 *
 * The router never installs on its own: it names the companion, says why, and
 * runs the install command only after the person agrees. Installing a skill
 * puts someone else's instructions in front of the agent, so that is the
 * person's call.
 *
 * Client-safe: no node APIs.
 */

export type Companion = {
  /** The skill’s frontmatter `name`, which the skills CLI matches with `--skill` (not always the folder name). */
  skill: string;
  title: string;
  maintainer: string;
  /** `owner/repo` on GitHub. */
  repo: string;
  /** Where a person can read about it first. */
  url: string;
  license: string;
  /** ISO date the repository and skill folder were last checked. */
  verified: string;
  /** What it does better than anything in Axiom UI. One sentence. */
  strength: string;
  /** When to hand off. Starts with a verb phrase ("A looping hero demo..."). */
  handoff: string;
  /** When not to. */
  avoid: string;
  /** What installing it brings beyond instructions, said before the person agrees. */
  bringsAlong?: string;
  /** Genres whose playbooks mention it. */
  genres: string[];
};

export const companions: Companion[] = [
  {
    skill: "stageshow",
    title: "Stageshow",
    maintainer: "Benji Taylor",
    repo: "benjitaylor/skills",
    url: "https://benji.org/stageshow",
    license: "MIT (stageshow/LICENSE)",
    verified: "2026-12-09",
    strength: "Builds faux product UI that reads as a real product, then films every frame and checks the result before handing it over.",
    handoff: "A hero demo, a feature-card still, a cursor walkthrough or a bento of product tiles, in a React project.",
    avoid: "The product has real screenshots or an embeddable component that tells the story at that size, or the project is not React.",
    bringsAlong: "A playground and filming scripts that need npm install inside the skill folder (Node 20.19 or later).",
    genres: ["marketing", "saas", "portfolio"],
  },
  {
    skill: "extract-taste",
    title: "Extract taste",
    maintainer: "Julien Thibeaut",
    repo: "ibelick/skills",
    url: "https://github.com/ibelick/skills",
    license: "MIT",
    verified: "2026-12-09",
    strength: "Turns one reference into a measured canvas of its palette, type scale and signature moment, rebuilt in real code.",
    handoff: "The person says to make it feel like a named reference, and the direction needs that reference measured instead of guessed.",
    avoid: "The reference is a competitor whose identity would be copied rather than studied.",
    genres: ["marketing", "portfolio", "content"],
  },
  {
    skill: "filming-software",
    title: "Filming software",
    maintainer: "Julien Thibeaut",
    repo: "ibelick/skills",
    url: "https://github.com/ibelick/skills",
    license: "MIT",
    verified: "2026-12-09",
    strength: "Shoots a product film of a site or app as moving camera shots with hard cuts, rendered frame by frame to MP4.",
    handoff: "A launch video or feature film for a marketing page.",
    avoid: "An in-page hero demo, which is the job of a faux UI component, not a video.",
    genres: ["marketing", "saas"],
  },
  {
    skill: "link-previews",
    title: "Link previews",
    maintainer: "Josh Puckett",
    repo: "joshpuckett/skills",
    url: "https://github.com/joshpuckett/skills",
    license: "MIT",
    verified: "2026-12-09",
    strength: "Drafts an Open Graph image for every public page from its own title and imagery, in the site's type and color.",
    handoff: "Launching or redesigning a public site that has no per-page share images.",
    avoid: "The site already generates share images with a working pipeline, or the pages are private.",
    genres: ["marketing", "content", "portfolio", "commerce"],
  },
  {
    skill: "interrupt-ui",
    title: "Interrupt UI",
    maintainer: "Emil Kowalski",
    repo: "emilkowalski/skills",
    url: "https://github.com/emilkowalski/skills",
    license: "MIT",
    verified: "2026-12-09",
    strength: "Interrupts every animation halfway in the running app and fixes each one that jumps instead of redirecting.",
    handoff: "The motion pass after a build, for menus, sheets, toasts and toggles. Ask it with the target and the job in one message.",
    avoid: "There is no running local or test environment to click through.",
    genres: ["saas", "marketing", "commerce"],
  },
  {
    skill: "gestures",
    title: "Gestures",
    maintainer: "Emil Kowalski",
    repo: "emilkowalski/skills",
    url: "https://github.com/emilkowalski/skills",
    license: "MIT",
    verified: "2026-12-09",
    strength: "Builds drag, swipe and sheet interactions that track the finger, carry release velocity and can be caught mid-flight.",
    handoff: "A drawer, swipe to dismiss, a reorderable list or a carousel with momentum.",
    avoid: "The surface needs no gesture. Every drag still needs a click or tap path.",
    genres: ["saas", "commerce"],
  },
  {
    skill: "fix-layout-shift",
    title: "Fix layout shift",
    maintainer: "Emil Kowalski",
    repo: "emilkowalski/skills",
    url: "https://github.com/emilkowalski/skills",
    license: "MIT",
    verified: "2026-12-09",
    strength: "Loads each page on a slow connection, records every shift on load and after interaction, and fixes the cause.",
    handoff: "Font swaps, images without dimensions, numbers that change width, or any visible jump while a page loads.",
    avoid: "The problem is field data across many pages, where Core Web Vitals measurement comes first.",
    genres: ["saas", "marketing", "commerce", "content", "portfolio"],
  },
  {
    skill: "break-ui",
    title: "Break UI",
    maintainer: "Emil Kowalski",
    repo: "emilkowalski/skills",
    url: "https://github.com/emilkowalski/skills",
    license: "MIT",
    verified: "2026-12-09",
    strength: "Puts worst-case data behind a demo or worst-case toggle and reports what broke: long names, huge counts, non-Latin text.",
    handoff: "Lists, tables, cards and profiles before they ship.",
    avoid: "Static marketing copy whose content is fixed.",
    genres: ["saas", "commerce"],
  },
  {
    skill: "prototype",
    title: "Prototype",
    maintainer: "Emil Kowalski",
    repo: "emilkowalski/skills",
    url: "https://github.com/emilkowalski/skills",
    license: "MIT",
    verified: "2026-12-09",
    strength: "Builds several genuinely different versions of one component behind a live picker, with real data.",
    handoff: "The person wants to compare treatments of one component before committing to it.",
    avoid: "DESIGN.md already fixes the treatment.",
    genres: ["saas", "marketing", "commerce", "content", "portfolio"],
  },
  {
    skill: "learn-taste",
    title: "Learn taste",
    maintainer: "Emil Kowalski",
    repo: "emilkowalski/skills",
    url: "https://github.com/emilkowalski/skills",
    license: "MIT",
    verified: "2026-12-09",
    strength: "Collects a session's design corrections, including the person's own edits, and writes each as a rule with its reason in DESIGN.md.",
    handoff: "The end of a direction session, so the corrections the person made become part of DESIGN.md.",
    avoid: "The project keeps its direction somewhere else and the person wants no new file.",
    genres: ["saas", "marketing", "commerce", "content", "portfolio"],
  },
  {
    skill: "better-writing",
    title: "Better writing",
    maintainer: "Jakub Krehel",
    repo: "jakubkrehel/skills",
    url: "https://github.com/jakubkrehel/skills",
    license: "MIT",
    verified: "2026-12-09",
    strength: "Writes and reviews interface copy (labels, errors, empty states, confirmations) in the product's voice.",
    handoff: "Copy is the weakest part of the surface.",
    avoid: "Long marketing copy, which is outside its scope.",
    genres: ["saas", "commerce"],
  },
  {
    skill: "viewport-audit",
    title: "Viewport audit",
    maintainer: "Jakub Krehel",
    repo: "jakubkrehel/skills",
    url: "https://github.com/jakubkrehel/skills",
    license: "MIT",
    verified: "2026-12-09",
    strength: "Sweeps every width from phone to desktop, fixes what breaks and saves annotated before and after screenshots.",
    handoff: "A responsive pass across many breakpoints on a running app.",
    avoid: "The person does not want files written outside the project.",
    bringsAlong: "Screenshots saved to the desktop.",
    genres: ["saas", "marketing", "commerce", "content", "portfolio"],
  },
  {
    skill: "vercel-react-view-transitions",
    title: "React view transitions",
    maintainer: "Vercel",
    repo: "vercel-labs/agent-skills",
    url: "https://github.com/vercel-labs/agent-skills",
    license: "MIT (README)",
    verified: "2026-12-09",
    strength: "Supplies the React and Next.js API for route and shared-element transitions with ViewTransition.",
    handoff: "Route changes, shared elements or directional navigation in React 19.3 or later, or Next.js.",
    avoid: "Component micro-interactions, or projects not on React.",
    genres: ["saas", "content", "commerce"],
  },
  {
    skill: "shadcn",
    title: "shadcn/ui",
    maintainer: "the shadcn/ui project",
    repo: "shadcn-ui/ui",
    url: "https://github.com/shadcn-ui/ui",
    license: "MIT",
    verified: "2026-12-09",
    strength: "Runs the official workflow for adding, composing and theming shadcn/ui components, including applying a DESIGN.md.",
    handoff: "The project has a components.json.",
    avoid: "The project uses another component library.",
    genres: ["saas", "commerce"],
  },
  {
    skill: "core-web-vitals",
    title: "Web performance",
    maintainer: "Addy Osmani",
    repo: "addyosmani/web-quality-skills",
    url: "https://github.com/addyosmani/web-quality-skills",
    license: "MIT",
    verified: "2026-12-09",
    strength: "Works LCP, INP and CLS from field and lab evidence.",
    handoff: "A page fails Core Web Vitals, or a heavy hero or motion layer needs a performance check before launch.",
    avoid: "The job is visual.",
    genres: ["marketing", "commerce", "content"],
  },
];

export function companionInstallCommand(companion: Companion): string {
  return `npx skills add ${companion.repo} --skill ${companion.skill}`;
}
