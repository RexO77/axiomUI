// design-system: strict
import Link from "next/link";

import type { VaultEntry, VaultShelf } from "@/data/vault";
import { isKindShelf, shelfHref } from "@/lib/vault";
import type { VaultArtwork } from "@/lib/vault-artwork";

import { ShelfControls } from "./shelf-controls";
import { VaultCard } from "./vault-card";

type ShelfProps = { shelf: VaultShelf; entries: readonly VaultEntry[]; artwork: VaultArtwork };

export function VaultEntries({ shelf, entries, artwork, horizontal = false }: ShelfProps & { horizontal?: boolean }) {
  return (
    <ul id={`track-${shelf.id}`} className={horizontal ? "vt-track" : "vt-grid"}
      data-shelf-track={horizontal ? shelf.id : undefined} aria-label={shelf.title}>
      {entries.map((entry) => (
        <li key={entry.id}>
          <VaultCard entry={entry} artwork={artwork.get(entry.id)} chip={!isKindShelf(shelf)} />
        </li>
      ))}
    </ul>
  );
}

export function VaultShelfSection({ shelf, entries, artwork, standalone = false }: ShelfProps & { standalone?: boolean }) {
  const heading = shelf.id + "-heading";
  return (
    <section id={shelf.id} className="vt-shelf" aria-labelledby={heading} data-shelf={shelf.id}>
      <header className="vt-shelf-head">
        {standalone ? <h1 id={heading}>{shelf.title}</h1> : <h2 id={heading}><Link href={shelfHref(shelf)}>{shelf.title}</Link></h2>}
        <ShelfControls title={shelf.title} trackId={`track-${shelf.id}`} />
      </header>
      <VaultEntries shelf={shelf} entries={entries} artwork={artwork} horizontal />
    </section>
  );
}
