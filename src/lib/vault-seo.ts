// The Vault's metadata and structured data. Every Vault page names its own
// canonical URL (the root layout's "/" would tell crawlers it is the
// homepage) and its own description, and makes claims only about itself.

import type { Metadata } from "next";

import type { VaultEntry, VaultShelf } from "@/data/vault";
import { absoluteUrl, siteConfig } from "@/lib/site";
import {
  VAULT_BASE,
  entryHref,
  entryKindLabel,
  entryShelfId,
  nameOf,
  personHref,
  shelfById,
  shelfEntries,
  shelfHref,
  vaultCount,
} from "@/lib/vault";
import { vaultShelves } from "@/data/vault";

export const VAULT_DESCRIPTION = "The people, books and shows behind Axiom UI’s rules, each with a line on why it’s here.";

/** The site's card, for pages without one of their own: an entry's card is the file beside its page. */
const siteCard = { url: "/opengraph-image", width: 1200, height: 630, type: "image/png", alt: "Axiom UI" };

function pageMetadata(title: string, description: string, path: string, type: "website" | "article" | "profile" = "website", card = true): Metadata {
  const url = absoluteUrl(path);
  const full = `${title} · Axiom UI`;
  const images = card ? { images: [siteCard] } : {};
  return {
    title: { absolute: full },
    description,
    alternates: { canonical: url },
    openGraph: { type, locale: "en_US", url, title: full, description, siteName: siteConfig.name, ...images },
    twitter: { card: "summary_large_image", title: full, description, ...images },
  };
}

export const vaultIndexMetadata = (): Metadata => pageMetadata("Vault", VAULT_DESCRIPTION, VAULT_BASE);

export const vaultShelfMetadata = (shelf: VaultShelf): Metadata =>
  pageMetadata(`${shelf.title} · Vault`, shelf.blurb, shelfHref(shelf));

export const vaultEntryMetadata = (entry: VaultEntry): Metadata =>
  pageMetadata(`${entry.title} · Vault`, entry.why, entryHref(entry), entry.kind === "person" ? "profile" : "article", false);

const website = { "@id": `${siteConfig.origin}/#website` };

const crumb = (position: number, name: string, path: string) => ({ "@type": "ListItem", position, name, item: absoluteUrl(path) });

/** The index: a collection of shelves. */
export function vaultIndexJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${absoluteUrl(VAULT_BASE)}#collection`,
    url: absoluteUrl(VAULT_BASE),
    name: "Vault",
    description: VAULT_DESCRIPTION,
    isPartOf: website,
    numberOfItems: vaultCount,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: vaultShelves.map((shelf, index) => ({ "@type": "ListItem", position: index + 1, name: shelf.title, url: absoluteUrl(shelfHref(shelf)) })),
    },
  };
}

/** A shelf: a collection whose list is its entries, in shelf order. */
export function vaultShelfJsonLd(shelf: VaultShelf) {
  const entries = shelfEntries(shelf);
  return [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      url: absoluteUrl(shelfHref(shelf)),
      name: shelf.title,
      description: shelf.blurb,
      isPartOf: website,
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: entries.length,
        itemListElement: entries.map((entry, index) => ({ "@type": "ListItem", position: index + 1, name: entry.title, url: absoluteUrl(entryHref(entry)) })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [crumb(1, "Vault", VAULT_BASE), crumb(2, shelf.title, shelfHref(shelf))],
    },
  ];
}

const personOrName = (name: Parameters<typeof nameOf>[0]) => {
  const href = personHref(name);
  return href ? { "@type": "Person", name: nameOf(name), url: absoluteUrl(href) } : { "@type": "Person", name: nameOf(name) };
};

/** An entry: a Person, a Book, or a series for a channel, podcast or newsletter. */
export function vaultEntryJsonLd(entry: VaultEntry) {
  const url = absoluteUrl(entryHref(entry));
  const sameAs = entry.links.map((link) => link.href);
  let node: Record<string, unknown>;
  switch (entry.kind) {
    case "person":
      node = { "@type": "Person", name: entry.title, jobTitle: entry.role, description: entry.why, url, sameAs };
      break;
    case "book":
      node = {
        "@type": "Book",
        name: entry.title,
        author: entry.authors.map(personOrName),
        datePublished: String(entry.year),
        ...(entry.isbn13 ? { isbn: entry.isbn13 } : {}),
        description: entry.why,
        url,
        sameAs,
      };
      break;
    case "media":
      node = {
        "@type": entry.format === "podcast" ? "PodcastSeries" : "CreativeWorkSeries",
        name: entry.title,
        creator: entry.host.map((host) => (personHref(host) ? personOrName(host) : { "@type": "Thing", name: nameOf(host) })),
        description: entry.why,
        url,
        sameAs,
      };
      break;
    case "work":
      node = { "@type": "CreativeWork", name: entry.title, description: entry.why, url, sameAs };
      break;
  }
  const shelf = shelfById(entryShelfId(entry));
  return [
    { "@context": "https://schema.org", ...node, isPartOf: website },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        crumb(1, "Vault", VAULT_BASE),
        crumb(2, shelf?.title ?? entryKindLabel(entry), shelfHref(entryShelfId(entry))),
        crumb(3, entry.title, entryHref(entry)),
      ],
    },
  ];
}
