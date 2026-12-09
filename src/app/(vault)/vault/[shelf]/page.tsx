// design-system: strict
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { VaultBack } from "@/components/vault/vault-back";
import { VaultEntries, VaultShelfSection } from "@/components/vault/vault-shelf";
import { vaultShelves } from "@/data/vault";
import { loadVaultArtwork } from "@/lib/vault-artwork";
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
  const artwork = await loadVaultArtwork(entries);
  return (
    <div className="vt">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(vaultShelfJsonLd(shelf)) }} />
      {["books", "people", "podcasts"].includes(shelf.id) ? (
        <div className="vt-collection">
          <VaultBack shelf={shelf.id} />
          <VaultShelfSection shelf={shelf} entries={entries} artwork={artwork} standalone />
        </div>
      ) : (
        <div className="vt-page" data-shelf={shelf.id}>
          <VaultBack shelf={shelf.id} />
          <header className="vt-head">
            <h1 className="vt-name">{shelf.title}</h1>
            <p className="vt-role">{entries.length} {entries.length === 1 ? "entry" : "entries"}</p>
            <p className="vt-why vt-intro">{shelf.blurb}</p>
          </header>
          <section className="vt-block" aria-label={shelf.title}>
            <VaultEntries shelf={shelf} entries={entries} artwork={artwork} />
          </section>
        </div>
      )}
    </div>
  );
}
