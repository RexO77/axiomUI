import { vaultEntries, vaultShelves, type VaultEntry } from "@/data/vault";
import { siteConfig } from "@/lib/site";
import { entryHref, entryShelfId, names, shelfEntries, shelfHref, vaultCount } from "@/lib/vault";

export const dynamic = "force-static";

/** One entry as data: what the card and the page show, with its one canonical URL. */
function entryPayload(entry: VaultEntry) {
    const base = {
        id: entry.id,
        kind: entry.kind,
        shelf: entryShelfId(entry),
        title: entry.title,
        why: entry.why,
        take: entry.take,
        links: entry.links,
        ruleIds: entry.ruleIds ?? [],
        ...(entry.access ? { access: entry.access } : {}),
        added: entry.added,
        ...(entry.updated ? { updated: entry.updated } : {}),
        url: `${siteConfig.origin}${entryHref(entry)}`,
    };
    switch (entry.kind) {
        case "person":
            return { ...base, role: entry.role, workIds: entry.workIds };
        case "work":
            return { ...base, by: names(entry.by), medium: entry.medium, ...(entry.year ? { year: entry.year } : {}) };
        case "book":
            return { ...base, authors: names(entry.authors), year: entry.year, ...(entry.isbn13 ? { isbn13: entry.isbn13 } : {}) };
        case "media":
            return { ...base, format: entry.format, host: names(entry.host), episodes: entry.episodes };
    }
}

/** The Vault as data, as rules.json serves the rules. */
export async function GET() {
    const payload = {
        name: `${siteConfig.name} Vault`,
        origin: siteConfig.origin,
        count: vaultCount,
        shelves: vaultShelves.map((shelf) => ({
            id: shelf.id,
            title: shelf.title,
            blurb: shelf.blurb,
            url: `${siteConfig.origin}${shelfHref(shelf)}`,
            entryIds: shelfEntries(shelf).map((entry) => entry.id),
        })),
        entries: vaultEntries.map(entryPayload),
    };

    return new Response(JSON.stringify(payload, null, 2), {
        headers: { "Content-Type": "application/json; charset=utf-8" },
    });
}
