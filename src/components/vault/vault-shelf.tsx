// design-system: strict

/*
 * The index and shelf pages' parts: the page head, a shelf's entries and,
 * on the index, one section per shelf. Every page sits in the entry page's
 * column, so the Vault reads as one quiet column of type.
 *
 * On the index every shelf is a section whose id is the shelf id, so
 * `/vault#books` lands, as `/#forms` does on the wall. A shelf past
 * INDEX_LIMIT entries shows its first INDEX_PREVIEW there and links to the
 * rest. Every count is computed.
 *
 * Server components: real links, no handlers, the whole Vault without script.
 */

import Link from "next/link";
import type { ReactNode } from "react";

import { ChevronRight } from "@/components/ui/icons";
import type { VaultEntry, VaultShelf } from "@/data/vault";
import { INDEX_LIMIT, INDEX_PREVIEW, isKindShelf, shelfHref, VAULT_BASE } from "@/lib/vault";

import { VaultCard } from "./vault-card";
import { VaultItem } from "./vault-item";

export const entriesLabel = (count: number) => `${count} ${count === 1 ? "entry" : "entries"}`;

/**
 * A shelf's entries. Lines of type while none has an image; the wall's card
 * grid once one does, so a picture always has its frame. A mixed shelf names
 * each entry's kind.
 */
export function VaultEntries({ shelf, entries }: { shelf: VaultShelf; entries: readonly VaultEntry[] }) {
  const mixed = !isKindShelf(shelf);
  if (entries.some((entry) => entry.image)) {
    const kind = "kind" in shelf.source ? shelf.source.kind : undefined;
    return (
      <ul className="vt-grid" data-kind={kind}>
        {entries.map((entry) => (
          <li key={entry.id}>
            <VaultCard entry={entry} chip={mixed} />
          </li>
        ))}
      </ul>
    );
  }
  return (
    <ul className="vt-rows" data-list="">
      {entries.map((entry) => (
        <li key={entry.id}>
          <VaultItem entry={entry} kind={mixed} />
        </li>
      ))}
    </ul>
  );
}

/** The top of the index and of a shelf: the entry page's header, with the count as its line. */
export function VaultHead({ title, count, intro }: { title: string; count: number; intro: string }) {
  return (
    <header className="vt-head">
      <h1 className="vt-name">{title}</h1>
      <p className="vt-role" data-count="">{entriesLabel(count)}</p>
      <p className="vt-why vt-intro">{intro}</p>
    </header>
  );
}

/** One shelf on the index. */
export function VaultShelfSection({ shelf, entries }: { shelf: VaultShelf; entries: readonly VaultEntry[] }) {
  const heading = `${shelf.id}-heading`;
  const total = entries.length;
  const shown = total > INDEX_LIMIT ? entries.slice(0, INDEX_PREVIEW) : entries;
  return (
    <section id={shelf.id} className="vt-block vt-shelf" aria-labelledby={heading} data-shelf={shelf.id}>
      <div className="vt-shelf-head">
        <h2 id={heading}>
          <Link href={shelfHref(shelf)}>{shelf.title}</Link>
        </h2>
        <span className="vt-row-meta vt-num" data-count="">{total}</span>
      </div>
      <VaultEntries shelf={shelf} entries={shown} />
      {shown.length < total ? (
        <Link className="vt-more" href={shelfHref(shelf)}>
          <span>See all {total}</span>
          <ChevronRight aria-hidden="true" />
        </Link>
      ) : null}
    </section>
  );
}

/**
 * The sticky bar: the trail back up, ending at this page. The client frame
 * adds `data-scrolled` once the sheet scrolls, for the hairline.
 */
export function VaultBar({ trail = [], current }: {
  /** Links above this page, after the Vault itself. */
  trail?: readonly { label: string; href: string }[];
  /** This page's name, last in the trail. On the index it is the Vault alone. */
  current: string;
}) {
  const links = current === "Vault" && !trail.length ? [] : [{ label: "Vault", href: VAULT_BASE }, ...trail];
  const crumbs: ReactNode[] = links.flatMap((link) => [
    <Link key={link.href} href={link.href}>{link.label}</Link>,
    <span key={`${link.href}/`} className="vt-crumb-sep" aria-hidden="true">/</span>,
  ]);
  crumbs.push(<span key="current" aria-current="page">{current}</span>);
  return (
    <header className="vt-bar" data-vault-bar="">
      <nav aria-label="Breadcrumb" className="vt-crumbs">{crumbs}</nav>
    </header>
  );
}
