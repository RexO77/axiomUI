// design-system: strict
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { VaultBar, VaultEntries, VaultHead } from "@/components/vault/vault-shelf";
import { vaultShelves } from "@/data/vault";
import { shelfById, shelfEntries } from "@/lib/vault";
import { vaultShelfJsonLd, vaultShelfMetadata } from "@/lib/vault-seo";

type Props = { params: Promise<{ shelf: string }> };

/* Only the shelves in the data are pages. */
export const dynamicParams = false;

export function generateStaticParams() {
  return vaultShelves.map((shelf) => ({ shelf: shelf.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { shelf: id } = await params;
  const shelf = shelfById(id);
  return shelf ? vaultShelfMetadata(shelf) : { title: "Not found" };
}

/** One shelf, every entry. */
export default async function VaultShelfRoute({ params }: Props) {
  const { shelf: id } = await params;
  const shelf = shelfById(id);
  if (!shelf) notFound();
  const entries = shelfEntries(shelf);
  return (
    <div className="vt">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(vaultShelfJsonLd(shelf)) }} />
      <VaultBar current={shelf.title} />
      <div className="vt-page" data-shelf={shelf.id}>
        <VaultHead title={shelf.title} count={entries.length} intro={shelf.blurb} />
        <section className="vt-block" aria-label={shelf.title}>
          <VaultEntries shelf={shelf} entries={entries} />
        </section>
      </div>
    </div>
  );
}
