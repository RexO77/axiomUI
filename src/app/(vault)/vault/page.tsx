// design-system: strict
import type { Metadata } from "next";

import { VaultBar, VaultHead, VaultShelfSection } from "@/components/vault/vault-shelf";
import { vaultShelves } from "@/data/vault";
import { shelfEntries, vaultCount } from "@/lib/vault";
import { VAULT_DESCRIPTION, vaultIndexJsonLd, vaultIndexMetadata } from "@/lib/vault-seo";

export const metadata: Metadata = vaultIndexMetadata();

/** Every shelf, each a section with its first entries. Without script it is still the whole Vault. */
export default function VaultIndex() {
  return (
    <div className="vt">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(vaultIndexJsonLd()) }} />
      <VaultBar current="Vault" />
      <div className="vt-page">
        <VaultHead title="Vault" count={vaultCount} intro={VAULT_DESCRIPTION} />
        {vaultShelves.map((shelf) => (
          <VaultShelfSection key={shelf.id} shelf={shelf} entries={shelfEntries(shelf)} />
        ))}
      </div>
    </div>
  );
}
