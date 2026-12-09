// design-system: strict
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { VaultBar } from "@/components/vault/vault-shelf";
import { VaultEntryPage } from "@/components/vault/vault-entry";
import { entryById, entryShelfId, pagedEntries, shelfById, shelfHref } from "@/lib/vault";
import { vaultEntryJsonLd, vaultEntryMetadata } from "@/lib/vault-seo";

type Props = { params: Promise<{ shelf: string; id: string }> };

/* One page per entry, under its kind shelf only: every other pair is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return pagedEntries.map((entry) => ({ shelf: entryShelfId(entry), id: entry.id }));
}

/** The entry, only at its canonical shelf. */
function resolve(shelfId: string, id: string) {
  const entry = entryById(id);
  return entry && entry.kind !== "work" && entryShelfId(entry) === shelfId ? entry : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { shelf, id } = await params;
  const entry = resolve(shelf, id);
  return entry ? vaultEntryMetadata(entry) : { title: "Not found" };
}

export default async function VaultEntryRoute({ params }: Props) {
  const { shelf: shelfId, id } = await params;
  const entry = resolve(shelfId, id);
  const shelf = shelfById(shelfId);
  if (!entry || !shelf) notFound();
  return (
    <div className="vt">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(vaultEntryJsonLd(entry)) }} />
      <VaultBar trail={[{ label: shelf.title, href: shelfHref(shelf) }]} current={entry.title} />
      <VaultEntryPage entry={entry} />
    </div>
  );
}
