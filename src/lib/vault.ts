// The Vault's derived data: shelves, canonical URLs, counts, the names an
// entry shows and the rules it informs. Pure and client-safe. It never
// reaches the deep-dive corpus or rule sources (client-graph.test.ts), and
// every number the UI shows comes from here, never from a literal.

import { rules, type Rule } from "@/data/ui-logic";
import {
  vaultEntries,
  vaultShelves,
  type IsoDate,
  type MediaFormat,
  type VaultEntry,
  type VaultKind,
  type VaultMedia,
  type VaultName,
  type VaultPerson,
  type VaultShelf,
  type VaultWork,
} from "@/data/vault";

export const VAULT_BASE = "/vault";

const byId = new Map(vaultEntries.map((entry) => [entry.id, entry]));
const ruleById = new Map(rules.map((rule) => [rule.id, rule]));

export function entryById(id: string): VaultEntry | undefined {
  return byId.get(id);
}

export function shelfById(id: string): VaultShelf | undefined {
  return vaultShelves.find((shelf) => shelf.id === id);
}

/** Newest first; data order breaks ties, so a batch added on one day keeps its curated order. */
const newestFirst = (a: VaultEntry, b: VaultEntry) => (a.added < b.added ? 1 : a.added > b.added ? -1 : 0);

const shelfCache = new Map<string, readonly VaultEntry[]>();

/** A shelf's entries: every entry of its kind (and format), newest first, or its curated ids in order. */
export function shelfEntries(shelf: VaultShelf): readonly VaultEntry[] {
  const cached = shelfCache.get(shelf.id);
  if (cached) return cached;
  const source = shelf.source;
  let list: readonly VaultEntry[];
  if ("ids" in source) {
    list = source.ids.map((id) => byId.get(id)).filter((entry): entry is VaultEntry => Boolean(entry));
  } else {
    list = vaultEntries
      .filter((entry) => entry.kind === source.kind && (!("format" in source) || (entry as VaultMedia).format === source.format))
      .slice()
      .sort(newestFirst);
  }
  shelfCache.set(shelf.id, list);
  return list;
}

/** A shelf holds one kind (or one media format) when it is a kind shelf. Curated shelves mix. */
export const isKindShelf = (shelf: VaultShelf) => "kind" in shelf.source;

const formatShelf: Record<MediaFormat, string> = { video: "channels", podcast: "podcasts", newsletter: "newsletters" };
const kindShelfId: Record<Exclude<VaultKind, "media">, string> = { person: "people", work: "work", book: "books" };

/** The kind shelf an entry belongs to. A work's shelf is "work", but its URL is its maker's page. */
export function entryShelfId(entry: VaultEntry): string {
  return entry.kind === "media" ? formatShelf[entry.format] : kindShelfId[entry.kind];
}

export const shelfHref = (shelf: VaultShelf | string) => `${VAULT_BASE}/${typeof shelf === "string" ? shelf : shelf.id}`;

const slug = (name: VaultName) => (typeof name === "string" ? name : null);

/** One canonical URL per entry. A work opens its first curated maker's page at its own row. */
export function entryHref(entry: VaultEntry): string {
  if (entry.kind === "work") {
    const maker = entry.by.map(slug).find((id): id is string => Boolean(id && byId.get(id)?.kind === "person"));
    return maker ? `${VAULT_BASE}/people/${maker}#${entry.id}` : shelfHref("work");
  }
  return `${VAULT_BASE}/${entryShelfId(entry)}/${entry.id}`;
}

/** Entries with a page of their own: every kind but work. */
export const pagedEntries: readonly VaultEntry[] = vaultEntries.filter((entry) => entry.kind !== "work");

export function nameOf(name: VaultName): string {
  if (typeof name !== "string") return name.name;
  return byId.get(name)?.title ?? name;
}

/** A person's page, when the name is a curated person. */
export function personHref(name: VaultName): string | null {
  const id = slug(name);
  return id && byId.get(id)?.kind === "person" ? `${VAULT_BASE}/people/${id}` : null;
}

export const names = (list: readonly VaultName[]) => list.map(nameOf).join(", ");

const formatLabel: Record<MediaFormat, string> = { video: "Channel", podcast: "Podcast", newsletter: "Newsletter" };
const kindLabel: Record<Exclude<VaultKind, "media">, string> = { person: "Person", work: "Work", book: "Book" };

/** The chip on a mixed shelf and the social card's eyebrow. */
export function entryKindLabel(entry: VaultEntry): string {
  return entry.kind === "media" ? formatLabel[entry.format] : kindLabel[entry.kind];
}

const mediumLabel: Record<VaultWork["medium"], string> = {
  writing: "Writing",
  library: "Library",
  tool: "Tool",
  product: "Product",
  site: "Site",
  course: "Course",
  talk: "Talk",
  typeface: "Typeface",
  book: "Book",
};
export const workMedium = (work: VaultWork) => mediumLabel[work.medium];

/** The one meta line under a card's title: role, or maker · year, or author · year, or host. */
export function entryMeta(entry: VaultEntry): { text: string; year?: number } {
  switch (entry.kind) {
    case "person":
      return { text: entry.role };
    case "work":
      return { text: names(entry.by), year: entry.year };
    case "book":
      return { text: names(entry.authors), year: entry.year };
    case "media":
      return { text: names(entry.host) };
  }
}

export function worksOf(person: VaultPerson): readonly VaultWork[] {
  return person.workIds.map((id) => byId.get(id)).filter((entry): entry is VaultWork => entry?.kind === "work");
}

/** Books, and shows, that name this person among their authors or hosts. */
export function booksBy(personId: string) {
  return vaultEntries.filter((entry) => entry.kind === "book" && entry.authors.includes(personId));
}
export function mediaBy(personId: string) {
  return vaultEntries.filter((entry): entry is VaultMedia => entry.kind === "media" && entry.host.includes(personId));
}

/** Every entry an entry's page shows: itself and, for a person, their work, books and shows. */
export function pageEntries(entry: VaultEntry): readonly VaultEntry[] {
  if (entry.kind !== "person") return [entry];
  return [entry, ...worksOf(entry), ...booksBy(entry.id), ...mediaBy(entry.id)];
}

/** Rules an entry informs. A person's page gathers their own and their works'. Each once, in catalog order. */
export function rulesInformedBy(entry: VaultEntry): readonly Rule[] {
  const ids = new Set(entry.ruleIds ?? []);
  if (entry.kind === "person") for (const work of worksOf(entry)) for (const id of work.ruleIds ?? []) ids.add(id);
  return rules.filter((rule) => ids.has(rule.id));
}

/** Entries that inform a rule: the reverse of `ruleIds`, written once. */
export function vaultForRule(ruleId: string): readonly VaultEntry[] {
  return vaultEntries.filter((entry) => entry.ruleIds?.includes(ruleId));
}

export const ruleTitle = (id: string) => ruleById.get(id)?.title ?? id;

/** Every entry once. Works count: each is its own card on the Work shelf. */
export const vaultCount = vaultEntries.length;

/** The newest `added` or `updated` date among some entries, for the sitemap. Never today's date. */
export function lastModified(entries: readonly VaultEntry[]): IsoDate {
  let newest = "0000-00-00";
  for (const entry of entries) {
    for (const date of [entry.added, entry.updated]) if (date && date > newest) newest = date;
  }
  return newest as IsoDate;
}

/** The index shows a shelf in full up to this many entries (all of Start here), then its first `INDEX_PREVIEW` and a link. */
export const INDEX_LIMIT = 9;
export const INDEX_PREVIEW = 6;
