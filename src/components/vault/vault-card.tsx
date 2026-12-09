// design-system: strict

/*
 * One Vault entry as a card: the wall's tile, read the same way. A server
 * component with no handlers; it links to the entry's one canonical URL (a
 * work opens its maker's page at its own row).
 *
 * The frame is aria-hidden, so the link's name is the title, then the meta
 * line. On a mixed shelf the frame carries the kind, and the name says it too.
 */

import Link from "next/link";
import type { StaticImageData } from "next/image";

import type { VaultEntry } from "@/data/vault";
import { entryHref, entryKindLabel, entryMeta } from "@/lib/vault";

import { VaultFrameContent } from "./vault-frame-content";

export function VaultCard({ entry, artwork, chip = false }: { entry: VaultEntry; artwork?: StaticImageData; chip?: boolean }) {
  const meta = entryMeta(entry);
  const kind = entryKindLabel(entry);
  return (
    <Link href={entryHref(entry)} className="vt-card" prefetch={false} data-entry={entry.id} data-format={entry.kind === "media" ? entry.format : entry.kind}>
      <span className="vt-frame" aria-hidden="true">
        {chip ? <span className="vt-chip">{kind}</span> : null}
        <VaultFrameContent entry={entry} artwork={artwork} />
      </span>
      <span className="vt-title">{entry.title}</span>
      <span className="vt-meta">
        {chip ? <span className="sr-only">{kind}, </span> : null}
        {meta.text}
        {meta.year ? <> · <span className="vt-num">{meta.year}</span></> : null}
      </span>
      <span className={entry.image || artwork ? "vt-card-note" : "sr-only"}>{entry.take}</span>
    </Link>
  );
}
