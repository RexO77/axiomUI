# Companion skills

Public skills by other people that each do one job better than a general playbook. Each was checked against its repository on the date given. Install one only after the person agrees, only with the command listed here, and tell them first what it brings along. When a companion makes visual choices, give it `DESIGN.md` as its brief so it follows the chosen direction instead of its own defaults.

### Stageshow (`stageshow`)

Builds faux product UI that reads as a real product, then films every frame and checks the result before handing it over. By Benji Taylor. https://benji.org/stageshow

- Use for: A hero demo, a feature-card still, a cursor walkthrough or a bento of product tiles, in a React project.
- Not for: The product has real screenshots or an embeddable component that tells the story at that size, or the project is not React.
- Install: `npx skills add benjitaylor/skills --skill stageshow`
- Brings along: A playground and filming scripts that need npm install inside the skill folder (Node 20.19 or later).
- License: MIT (stageshow/LICENSE). Checked 2026-12-09.

### Extract taste (`extract-taste`)

Turns one reference into a measured canvas of its palette, type scale and signature moment, rebuilt in real code. By Julien Thibeaut. https://github.com/ibelick/skills

- Use for: The person says to make it feel like a named reference, and the direction needs that reference measured instead of guessed.
- Not for: The reference is a competitor whose identity would be copied rather than studied.
- Install: `npx skills add ibelick/skills --skill extract-taste`
- License: MIT. Checked 2026-12-09.

### Filming software (`filming-software`)

Shoots a product film of a site or app as moving camera shots with hard cuts, rendered frame by frame to MP4. By Julien Thibeaut. https://github.com/ibelick/skills

- Use for: A launch video or feature film for a marketing page.
- Not for: An in-page hero demo, which is the job of a faux UI component, not a video.
- Install: `npx skills add ibelick/skills --skill filming-software`
- License: MIT. Checked 2026-12-09.

### Link previews (`link-previews`)

Drafts an Open Graph image for every public page from its own title and imagery, in the site's type and color. By Josh Puckett. https://github.com/joshpuckett/skills

- Use for: Launching or redesigning a public site that has no per-page share images.
- Not for: The site already generates share images with a working pipeline, or the pages are private.
- Install: `npx skills add joshpuckett/skills --skill link-previews`
- License: MIT. Checked 2026-12-09.

### Interrupt UI (`interrupt-ui`)

Interrupts every animation halfway in the running app and fixes each one that jumps instead of redirecting. By Emil Kowalski. https://github.com/emilkowalski/skills

- Use for: The motion pass after a build, for menus, sheets, toasts and toggles. Ask it with the target and the job in one message.
- Not for: There is no running local or test environment to click through.
- Install: `npx skills add emilkowalski/skills --skill interrupt-ui`
- License: MIT. Checked 2026-12-09.

### Gestures (`gestures`)

Builds drag, swipe and sheet interactions that track the finger, carry release velocity and can be caught mid-flight. By Emil Kowalski. https://github.com/emilkowalski/skills

- Use for: A drawer, swipe to dismiss, a reorderable list or a carousel with momentum.
- Not for: The surface needs no gesture. Every drag still needs a click or tap path.
- Install: `npx skills add emilkowalski/skills --skill gestures`
- License: MIT. Checked 2026-12-09.

### Fix layout shift (`fix-layout-shift`)

Loads each page on a slow connection, records every shift on load and after interaction, and fixes the cause. By Emil Kowalski. https://github.com/emilkowalski/skills

- Use for: Font swaps, images without dimensions, numbers that change width, or any visible jump while a page loads.
- Not for: The problem is field data across many pages, where Core Web Vitals measurement comes first.
- Install: `npx skills add emilkowalski/skills --skill fix-layout-shift`
- License: MIT. Checked 2026-12-09.

### Break UI (`break-ui`)

Puts worst-case data behind a demo or worst-case toggle and reports what broke: long names, huge counts, non-Latin text. By Emil Kowalski. https://github.com/emilkowalski/skills

- Use for: Lists, tables, cards and profiles before they ship.
- Not for: Static marketing copy whose content is fixed.
- Install: `npx skills add emilkowalski/skills --skill break-ui`
- License: MIT. Checked 2026-12-09.

### Prototype (`prototype`)

Builds several genuinely different versions of one component behind a live picker, with real data. By Emil Kowalski. https://github.com/emilkowalski/skills

- Use for: The person wants to compare treatments of one component before committing to it.
- Not for: DESIGN.md already fixes the treatment.
- Install: `npx skills add emilkowalski/skills --skill prototype`
- License: MIT. Checked 2026-12-09.

### Learn taste (`learn-taste`)

Collects a session's design corrections, including the person's own edits, and writes each as a rule with its reason in DESIGN.md. By Emil Kowalski. https://github.com/emilkowalski/skills

- Use for: The end of a direction session, so the corrections the person made become part of DESIGN.md.
- Not for: The project keeps its direction somewhere else and the person wants no new file.
- Install: `npx skills add emilkowalski/skills --skill learn-taste`
- License: MIT. Checked 2026-12-09.

### Better writing (`better-writing`)

Writes and reviews interface copy (labels, errors, empty states, confirmations) in the product's voice. By Jakub Krehel. https://github.com/jakubkrehel/skills

- Use for: Copy is the weakest part of the surface.
- Not for: Long marketing copy, which is outside its scope.
- Install: `npx skills add jakubkrehel/skills --skill better-writing`
- License: MIT. Checked 2026-12-09.

### Viewport audit (`viewport-audit`)

Sweeps every width from phone to desktop, fixes what breaks and saves annotated before and after screenshots. By Jakub Krehel. https://github.com/jakubkrehel/skills

- Use for: A responsive pass across many breakpoints on a running app.
- Not for: The person does not want files written outside the project.
- Install: `npx skills add jakubkrehel/skills --skill viewport-audit`
- Brings along: Screenshots saved to the desktop.
- License: MIT. Checked 2026-12-09.

### React view transitions (`vercel-react-view-transitions`)

Supplies the React and Next.js API for route and shared-element transitions with ViewTransition. By Vercel. https://github.com/vercel-labs/agent-skills

- Use for: Route changes, shared elements or directional navigation in React 19.3 or later, or Next.js.
- Not for: Component micro-interactions, or projects not on React.
- Install: `npx skills add vercel-labs/agent-skills --skill vercel-react-view-transitions`
- License: MIT (README). Checked 2026-12-09.

### shadcn/ui (`shadcn`)

Runs the official workflow for adding, composing and theming shadcn/ui components, including applying a DESIGN.md. By the shadcn/ui project. https://github.com/shadcn-ui/ui

- Use for: The project has a components.json.
- Not for: The project uses another component library.
- Install: `npx skills add shadcn-ui/ui --skill shadcn`
- License: MIT. Checked 2026-12-09.

### Web performance (`core-web-vitals`)

Works LCP, INP and CLS from field and lab evidence. By Addy Osmani. https://github.com/addyosmani/web-quality-skills

- Use for: A page fails Core Web Vitals, or a heavy hero or motion layer needs a performance check before launch.
- Not for: The job is visual.
- Install: `npx skills add addyosmani/web-quality-skills --skill core-web-vitals`
- License: MIT. Checked 2026-12-09.
