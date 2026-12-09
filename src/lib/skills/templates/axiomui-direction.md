# Design direction

A product should look like it belongs to its market, then differ from it in one deliberate way.

This skill is the point of contact. It reads the product and the market it sells into, sorts each surface into a genre, picks one design language per genre, writes the choice down and hands the build to the playbook and the companion skills that do that job best. It decides the direction; the playbooks and rules carry it out.

## How agent-built UI goes generic

1. Template. The same centered hero, indigo accent, three icon cards and soft gradient, whatever the product is.
2. Wrong genre. A marketing page’s large type and gradients inside a tool people work in all day, or an app’s density on a page meant to persuade.
3. Wrong language for the market. Playful illustration for a bank, gray enterprise chrome for a consumer app, a terminal aesthetic for a product its buyers never see code in.
4. Mixed languages. A calm editorial homepage, a neon pricing page and a dense dashboard that share nothing but a logo.
5. No signature. Correct and forgettable: swap in a competitor’s name and nothing on the page objects.

Every step below exists to prevent one of these.

## Workflow

### Step 1: Read what exists

- If the project has a `DESIGN.md`, read it first. It records an earlier direction: keep to it and update it rather than replacing it, unless the person asks for a new direction.
- Read the brand and the product: logo and brand files, tokens and theme, the component library, the copy on the main pages, the README and what the product does. Note the type, colors, radius and density already in use.
- Capture the current first screen at 1440 × 900 and 390 × 844 where you can run the project.

### Step 2: Sort the surfaces into genres

One repository often holds several genres: a marketing site at `/`, the app behind sign-in, docs at `/docs`. Give each its own genre and playbook, and bridge them with shared tokens (the same type family, accent and radius steps) rather than the same layout.

{{genreTable}}

When a surface fits two genres, choose by what the visitor came to do there: to decide (marketing), to buy (commerce), to work (SaaS), to read (docs and editorial) or to judge someone’s work (portfolio).

### Step 3: Read the market

Name the category in the words a buyer would use, then list three to five products people compare this one to and two from an adjacent market that solved a similar problem well.

If you can browse, open each, capture its first screen and write down:

- the conventions every one shares: these are what visitors expect, and breaking them costs trust;
- where they all look alike: this is where a deliberate difference will be noticed;
- one thing each does better than the project does now.
- the attributes buyers in this category compare and the trust signals they look for (for used cameras: mount, condition grade, inspection, where it ships from). Generic attributes make a generic page; the category’s own vocabulary is most of what makes it look like it belongs.

If you cannot browse, use the market notes in the genre playbook and say in your report that the market was not checked live.

### Step 4: Choose a language

Each genre playbook names the design languages its market actually uses, with the signals that fit each one. Score the product against those signals: who uses it, how often, how much information each screen holds, what is at stake if they mistrust it, and the personality the brand already shows.

Pick one language per genre and write three lines on why, then name the runner-up and why it lost. Ask the person to choose only when two languages fit equally and the choice is a brand decision, or when the direction would replace an established brand. Otherwise decide and proceed.

Pick the signature too: one thing only this product has (its real data, its vocabulary, its output, an interaction that is core to it) that will carry the first screen.

### Step 5: Write it down

Write `DESIGN.md` at the project root, so later work, and later agents, keep to the same direction:

```md
# Design direction

Market: <category>, compared with <products>
Surfaces: <path> is <genre>, ...
Language: <language from the playbook>, because <three lines>
Runner-up: <language>, rejected because <reason>
Signature: <the one thing only this product has>

## Tokens
Type: <families, base size, scale>
Color: <surface, text, accent and status roles, and how much accent>
Space and shape: <density, spacing steps, radius>
Motion: <durations, easing, what moves and what never does>

## Keep / avoid
Keep: <market conventions to honor>
Avoid: <the failure modes this language invites>
```

Fill tokens from the project where they exist and from the playbook where they do not.

### Step 6: Build

Follow the genre playbook’s build order, one surface at a time, starting with the one people see first.

- For correctness (contrast, focus, spacing, states, motion), apply Axiom UI’s rules: the playbooks cite the ones that matter most for each language, and each cited rule is in `references/rules/`. To fix a whole existing page against every rule, use `axiomui-website-upgrade` if it is installed.
- For a job a companion skill does better, hand it off (below).
- Reuse the project’s components and tokens. Change a token at its source rather than overriding it per page.

### Step 7: Rehearse

Capture both sizes again and hold them against `DESIGN.md` and the market captures.

1. Swap test. Put a competitor’s name and logo on the first screen. If it still works, the signature is missing or buried.
2. Genre test. Would someone who uses this kind of product every day recognize it as one within two seconds?
3. Consistency test. Put every surface side by side. They should share type, accent and radius while each follows its own genre.
4. The playbook’s own failure list for the chosen language.

Then run the finish pass below. Report the direction, the before and after captures, what each test found and anything you could not check.

{{finish}}

## Companion skills

Some jobs have a specialist. Building a looping product demo for a hero, for example, is better done by a skill made only for that. The playbooks name the companions that fit each genre, and `references/companions.md` lists every one with what it is best at, when to use it and its install command.

- Check whether the companion is already installed (the agent’s skills folder, or `npx skills list` for a project install). If it is, use it.
- If it is not, tell the person which skill, what it will do for this job, and the exact install command, then install it only once they agree. When the person has already said to install whatever the work needs, that counts as agreement; say what you installed and why.
- Give the companion `DESIGN.md` as its brief, with the surface and the job in the same message. A companion that makes visual choices follows the brief it is given; without one it applies its own defaults, which can contradict the direction.
- If they decline, carry on with the playbook. A companion improves one job; it is never required to finish.

Installing a skill adds someone else’s instructions to the agent, so install only from the list in `references/companions.md`, with the command it gives.

## Genre playbooks

Read only the playbook for each genre you found in step 2. Each holds the market notes, the languages with their fit signals and values, the build order, the failure list and the rules it cites.

{{genreIndex}}
