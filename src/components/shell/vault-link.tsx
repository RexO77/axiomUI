// design-system: strict
"use client";

import { VaultMark } from "@/components/ui/vault-icon";
import { VAULT_BASE } from "@/lib/vault";

type VaultLinkProps = { pathname?: string; onNavigate?: (href: string) => void };

export function VaultLink({ phone, pathname, onNavigate, ...description }: VaultLinkProps & { phone?: boolean; "aria-describedby"?: string }) {
  return (
    <a {...description} href={VAULT_BASE} data-vault-link="" className={phone ? "phone-jump" : "rail-row rail-vault-row"}
      aria-current={pathname === VAULT_BASE ? "page" : pathname ? "true" : undefined}
      onClick={(event) => {
        if (!onNavigate || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        onNavigate(VAULT_BASE);
      }}>
      <VaultMark aria-hidden="true" /><span className={phone ? undefined : "rail-row-label"}>Vault</span>
    </a>
  );
}
