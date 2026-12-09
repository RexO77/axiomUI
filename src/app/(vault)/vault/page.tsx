// design-system: strict
import type { Metadata } from "next";

import { VaultShelfSection } from "@/components/vault/vault-shelf";
import { vaultEntries, vaultShelves } from "@/data/vault";
import { loadVaultArtwork } from "@/lib/vault-artwork";
import { shelfEntries } from "@/lib/vault";
import { vaultIndexJsonLd, vaultIndexMetadata } from "@/lib/vault-seo";

export const metadata: Metadata = vaultIndexMetadata();

export default async function VaultIndex() {
  const artwork = await loadVaultArtwork(vaultEntries);
  return (
    <div className="vt">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(vaultIndexJsonLd()) }} />
      <div className="vt-collection">
        <header className="vt-collection-head">
          <h1 className="vt-name">Vault</h1>
          <p>The books, people, podcasts, and other references behind Axiom UI’s design rules.</p>
        </header>
        {vaultShelves.map((shelf) => (
          <VaultShelfSection key={shelf.id} shelf={shelf} entries={shelfEntries(shelf)} artwork={artwork} />
        ))}
      </div>
    </div>
  );
}
