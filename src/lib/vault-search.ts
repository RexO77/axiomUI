// design-system: strict
// A small ranked search over the Vault, for the palette. It reads the query
// the way the rules search does (the same terms, the same folding, a term
// matching where a word starts), and every term must match somewhere. Titles
// weigh most, then the people named, then the take, then the reason.

import { vaultEntries, type VaultEntry } from "@/data/vault";
import { queryTerms, searchWords } from "@/lib/rule-search";
import { entryKindLabel, names } from "@/lib/vault";

const WEIGHT = { title: 8, people: 6, take: 3, kind: 2, why: 1 } as const;
type Field = keyof typeof WEIGHT;

const peopleOf = (entry: VaultEntry) =>
  entry.kind === "work" ? names(entry.by) : entry.kind === "book" ? names(entry.authors) : entry.kind === "media" ? names(entry.host) : entry.role;

const index = vaultEntries.map((entry, order) => ({
  entry,
  order,
  fields: {
    title: ` ${searchWords(entry.title)}`,
    people: ` ${searchWords(peopleOf(entry))}`,
    take: ` ${searchWords(entry.take)}`,
    kind: ` ${searchWords(entryKindLabel(entry))}`,
    why: ` ${searchWords(entry.why)}`,
  } satisfies Record<Field, string>,
}));

/** At most `limit` entries, best first. An empty query finds nothing: the palette's empty state is the rules'. */
export function searchVault(query: string, limit = 5): VaultEntry[] {
  const terms = queryTerms(query).slice(0, 12);
  if (!terms.length) return [];
  const hits: { entry: VaultEntry; order: number; score: number }[] = [];
  for (const item of index) {
    let score = 0;
    let all = true;
    for (const term of terms) {
      let best = 0;
      for (const field of Object.keys(WEIGHT) as Field[]) {
        if (item.fields[field].includes(` ${term}`)) best = Math.max(best, WEIGHT[field]);
      }
      if (!best) {
        all = false;
        break;
      }
      score += best;
    }
    if (!all) continue;
    // A title that starts with the query reads as the thing asked for.
    if (item.fields.title.startsWith(` ${terms.join(" ")}`)) score += 4;
    hits.push({ entry: item.entry, order: item.order, score });
  }
  return hits
    .sort((a, b) => b.score - a.score || a.order - b.order)
    .slice(0, limit)
    .map((hit) => hit.entry);
}
