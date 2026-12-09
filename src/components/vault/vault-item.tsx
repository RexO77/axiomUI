// design-system: strict

/*
 * One Vault entry as a line of type: the title in ink, who and when beside it
 * in muted, then the take in secondary. It is the entry page's row
 * (.vt-row), so an index, a shelf and an entry read as one column.
 *
 * Phase 1 ships no images, so every entry is a line; an entry with an image
 * takes the wall's card instead (vault-card.tsx). A server component with no
 * handlers: it links to the entry's one canonical URL (a work opens its
 * maker's page at its own row). On a mixed shelf the meta starts with the kind.
 */

import Link from "next/link";

import type { VaultEntry } from "@/data/vault";
import { entryHref, entryKindLabel, entryMeta } from "@/lib/vault";

export function VaultItem({ entry, kind = false }: { entry: VaultEntry; kind?: boolean }) {
  const meta = entryMeta(entry);
  return (
    <Link href={entryHref(entry)} className="vt-row vt-item" data-entry={entry.id}>
      <span className="vt-item-head">
        <span className="vt-row-title">{entry.title}</span>
        <span className="vt-row-meta">
          {kind ? `${entryKindLabel(entry)} · ` : null}
          {meta.text}
          {meta.year ? <> · <span className="vt-num">{meta.year}</span></> : null}
        </span>
      </span>
      <span className="vt-row-note">{entry.take}</span>
    </Link>
  );
}
