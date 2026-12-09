// design-system: strict

/*
 * The Vault's row in a phone menu: its icon, its name and how many entries
 * it holds, counted from the data. A real link (`data-vault-link`), so the
 * catalog can save the wall's place before it leaves.
 */

import { VaultMark } from "@/components/ui/vault-icon";
import { VAULT_BASE, vaultCount } from "@/lib/vault";

export function PhoneVaultRow({ current = false }: { current?: boolean }) {
  return (
    <a href={VAULT_BASE} className="phone-jump" data-vault-link="" aria-current={current ? "page" : undefined}>
      <VaultMark aria-hidden="true" />
      <span>Vault</span>
      <span className="phone-jump-count">{vaultCount}</span>
    </a>
  );
}
