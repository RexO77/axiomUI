# Direction skill: blind A/B rounds

The direction skills are judged by what they make, not by how they read. Each round gives the same brief to two fresh agents. One follows `skills/axiomui-direction/SKILL.md`; the other gets no design skill and is told to use its own judgment. Each builds one self-contained HTML page and shoots it at 1440 × 900, full page and 390 × 844 with `output/direction-ab/shoot.mjs`. A third agent judges the screenshots blind: it is not told how either page was made, and which side is X alternates by brief. It scores each page 1–10 on fit to the market, distinctiveness (the swap test), craft, restraint and the phone first screen, picks a winner and lists defects. After each round the skill is revised from the defects in the skill's builds, and the next round reruns the weakest briefs alongside new ones.

Builds and screenshots live in `output/direction-ab/round-<n>/` (ignored by git).

## Round 1 (9 December 2026)

| Brief | Genre | Winner | With skill | Without |
|---|---|---|---|---|
| Tracewell: make a generic dev-tool landing page less generic | Marketing | Without, by 1 | 38 (fit 8, distinct 7, craft 7, restraint 8, phone 8) | 37 |
| Tally: triage screen for support leads | SaaS | With | 36 (8, 7, 6, 8, 7) | 33 |
| Ledgerline: homepage for freelancer bookkeeping, no customers yet | Marketing | With | 33 (7, 6, 6, 7, 7) | 30 |
| Kiln & Co: product page for a handmade mug | Commerce | With | 33 (7, 8, 6, 6, 6) | 31 |
| Total | | With 3 of 4 | 140 | 131 |

What the judges saw:

- The skill raised distinctiveness and fit. The Tally build plotted every ticket against now on a time-to-breach strip. The Ledgerline build showed real tax line codes in a product ledger instead of the editorial-fintech template the other agent produced. The Kiln build let buyers choose a numbered piece with its measured height and weight, which turned the brief's "each one varies" into the whole buying flow.
- The skill's builds lost about a point of craft on every brief. The same defects recurred: crops that looked like overflow bugs (a half-panel cut by the viewport, a mockup faded out with a gradient), stock structures below the fold (a three-step row, a gutter label in every section, two pricing cards for one price), a placeholder shipped in the footer (the playbook's own advice to mark missing proof with a bracket backfired), meta copy about the page, half-empty rows, misaligned column headers, a decorative device repeated everywhere, default type with no point of view, and an invented product name that belongs to a coffee chain.
- The agent without a skill drifted to the warm-serif-on-cream editorial template on two of four briefs, with an italic accent word in every heading. The judges called it the 2025 fintech default.

Changes after round 1:

- A shared finish pass (`src/lib/skills/templates/finish.md`) with eight checks drawn directly from those defects. The router runs it inline at step 7; each genre skill points to it in `references/finish.md`.
- Marketing: missing proof is left out, never marked with a placeholder. Hero crops run off by at least a third, are cut between elements, and are contained on phones. A single price is one line plus a worked example.

## Round 2 (9 December 2026)

Reran the loss and the weakest craft score, and added the two genres round 1 did not test.

| Brief | Genre | Winner | With skill | Without |
|---|---|---|---|---|
| Tracewell (rerun) | Marketing | Without, by 1 | 37 (8, 7, 7, 8, 7) | 38 |
| Tally (rerun) | SaaS | With | 37 (8, 7, 7, 8, 7) | 31 |
| Hookline: docs page, verify webhook signatures | Docs | With | 37 (8, 7, 7, 8, 7) | 32 |
| Mara Okafor: product designer moving to design engineering | Portfolio | Without, on a 35–35 tie | 35 (7, 7, 6, 8, 7) | 35 |
| Total | | 2 of 4 | 146 | 136 |

- The finish pass closed the craft gap on SaaS and docs: craft 7 against 7 on both, where round 1 had the skill a point behind. The judge recomputed both docs pages' HMAC test vectors; both were correct, and the skill's page won on teaching (what arrives, what you sign, what you compute).
- Tracewell lost narrowly again. The skill's page had the best single idea (the recorded trace beside the local replay) but the replay never reached the failure, a terminal pane sat half empty, and the error row was faded. The other page told the whole story and ended with an action.
- The portfolio built with the skill chose the quiet index and took restraint too far: no navigation, no about or résumé, three of four case studies hidden in accordions. The judge preferred the complete site despite its template tells.

Changes after round 2:

- Finish pass, two more checks: the proof reaches its payoff and the most important element has the strongest contrast; every page has the parts its genre needs, visible, because restraint removes decoration, never content. One section rhythm across the page.
- Portfolio: a section on what every portfolio contains, and leading with the proof for the role the person wants.
- Marketing: the page tells the whole story in order and closes by repeating the primary action. Pricing folded into the build order to keep the playbook under the activation size limit.

## Round 3 (9 December 2026)

| Brief | Genre | Winner | With skill | Without |
|---|---|---|---|---|
| Tracewell (third run) | Marketing | With | 36 (8, 6, 7, 8, 7) | 32 |
| Mara Okafor (rerun) | Portfolio | Without, on a 34–34 tie | 34 (7, 6, 6, 8, 7) | 34 |
| Pennant: payments awaiting approval at a business bank | SaaS | With | 36 (8, 6, 7, 8, 7) | 32 |
| Orbit: product page for a $349 analog synthesizer | Commerce | Without, on a 34–34 tie | 34 (6, 5, 7, 8, 8) | 34 |
| Total | | 2 of 4 | 140 | 132 |

Across three rounds and twelve comparisons the skill won seven, 426 points to 399.

- Tracewell finally won: the trace reached the failure, the replay stopped on the reproduced 500, and the page avoided every template structure. The judge called it the page a backend engineer would recognize as built for them.
- Pennant won by thinking like a bank: ACH and wire cutoffs, a new-recipient warning, the balance after each payment, and red kept for the one returned payment. The judge checked both pages' arithmetic.
- Both losses had the same cause: the skill read restraint as plainness. The Orbit page drew the synth with blank controls and no sequencer in an even gray Inter page that would fit any gadget; the Mara page set every heading near 15px and hid all employer names. The other agents sold the product harder, with more template tells.

Changes after round 3:

- Finish pass: quiet still has a point of view, meaning one clear scale contrast and one move that belongs to the product.
- Commerce: draw the product in full, every control labelled and the lead feature visible in the hero.
- Portfolio: name what can be named, and give public case studies a visual of the work.

## Round 4 (9 December 2026)

| Brief | Genre | Winner | With skill | Without |
|---|---|---|---|---|
| Orbit (rerun) | Commerce | With | 38 (8, 8, 7, 8, 7) | 34 |
| Mara Okafor (third run) | Portfolio | With | 36 (8, 6, 7, 8, 7) | 34 |
| Kestrel: incident view for an on-call engineer | SaaS | With | 37 (8, 7, 7, 8, 7) | 34 |
| Undercurrent: a 4,000-word magazine essay | Docs and editorial | Without | 36 (7, 7, 6, 8, 8) | 39 |
| Total | | 3 of 4 | 147 | 141 |

Across four rounds and sixteen comparisons the skill won ten, 573 points to 540.

- Both round 3 losses turned. Orbit was drawn in full and playable, with an on-device display and a 16-step grid; the judge said the small-synth crowd would recognize it as its own. The Mara site led with working prototypes and their timing, and wrote the NDA work as problem, part, hard call and what shipped.
- Kestrel won on triage: a plain-words hypothesis of what changed and a deploy lane sharing the chart's time axis. The judge caught a ratio computed wrongly and a status that contradicted its own threshold.
- The magazine page lost on typesetting: runs of four hyphenated line endings, a small-caps lead-in hyphenated mid-word, and four type families.

Changes after round 4:

- Finish pass: the data agrees with itself (recompute derived numbers, even axis ticks, series match their legend).
- Magazine: at most three families, no automatic hyphenation on ragged-right text, and small caps limited to the first few words.

## Round 5 (9 December 2026)

| Brief | Genre | Winner | With skill | Without |
|---|---|---|---|---|
| Undercurrent (rerun) | Docs and editorial | Without | 35 (7, 7, 7, 8, 6) | 37 |
| Kestrel (rerun) | SaaS | With | 37 (8, 8, 7, 8, 6) | 33 |
| Relay: search results in a used-camera marketplace | Commerce | Without | 33 (7, 5, 7, 8, 6) | 36 |
| Sprout: homepage for a houseplant app with ratings but no press | Marketing | With | 36 (6, 8, 7, 8, 7) | 32 |
| Total | | 2 of 4 | 141 | 138 |

Across five rounds and twenty comparisons the skill won twelve, 714 points to 678. Distinctiveness and restraint were where it gained most; fit and craft finished level.

- Kestrel held its win, with the data-consistency check in place. Sprout won by building the page around what the product does differently (a forecast strip with hot days marked and per-plant watering days), but dropped the one proof the brief offered (its ratings) and had no store badges.
- Relay lost on vocabulary. The other page had inspected badges, listing age, ship-from cities, reduced prices, a mount filter and a price histogram; the skill's cards could have belonged to any marketplace.
- Undercurrent lost again, now on apparatus rather than typesetting: no numbered sections, no credited figures, no sidenotes, one undifferentiated byline row.

Changes after round 5:

- Router, market step: list the attributes buyers in the category compare and the trust signals they look for, and use them.
- Finish pass: use every proof the brief gives and the real way to act.
- Commerce marketplace: the category's own facets and trust signals on cards and filters.
- Magazine: the publication's apparatus (byline grid, numbered sections, credited figures, margin notes, recirculation).

## Where it stands

The loop stopped after round 5. Repeat briefs show the revisions working: Tracewell went from two narrow losses to a win, Orbit and Mara from losses to wins, Kestrel held. The open weakness is genre depth outside SaaS and marketing: each round's losses came from the category's own conventions (magazine apparatus, marketplace facets) rather than from generic taste. The next round should start with Undercurrent and Relay, then try genres with no brief yet (a studio showreel, an expressive consumer fintech page, a governed enterprise screen).
