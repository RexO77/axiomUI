import { MetadataRoute } from "next";
import { rules } from "@/data/ui-logic";
import { vaultEntries, vaultShelves } from "@/data/vault";
import { absoluteUrl } from "@/lib/site";
import { VAULT_BASE, entryHref, lastModified as newest, pageEntries, pagedEntries, shelfEntries, shelfHref } from "@/lib/vault";

// Bump this manually when rule content meaningfully changes. A fresh
// Date() here would re-stamp every URL on every deploy, which tells
// crawlers everything changed weekly when nothing did.
const lastModified = new Date("2026-10-19");

export default function sitemap(): MetadataRoute.Sitemap {
    const mainPage = {
        url: absoluteUrl("/"),
        lastModified: new Date("2026-10-20"),
        changeFrequency: "weekly" as const,
        priority: 1,
    };

    const rulePages = rules.map((rule) => ({
        url: absoluteUrl(`/rules/${rule.id}`),
        lastModified,
        changeFrequency: "monthly" as const,
        priority: 0.8,
    }));

    // Vault pages carry the newest date among the entries they show, from
    // the data, so a page changes date only when what it lists changes.
    const vaultIndex = {
        url: absoluteUrl(VAULT_BASE),
        lastModified: new Date(newest(vaultEntries)),
        changeFrequency: "weekly" as const,
        priority: 0.7,
    };

    const shelfPages = vaultShelves.map((shelf) => ({
        url: absoluteUrl(shelfHref(shelf)),
        lastModified: new Date(newest(shelfEntries(shelf))),
        changeFrequency: "weekly" as const,
        priority: 0.6,
    }));

    const entryPages = pagedEntries.map((entry) => ({
        url: absoluteUrl(entryHref(entry)),
        lastModified: new Date(newest(pageEntries(entry))),
        changeFrequency: "monthly" as const,
        priority: 0.5,
    }));

    return [mainPage, ...rulePages, vaultIndex, ...shelfPages, ...entryPages];
}
