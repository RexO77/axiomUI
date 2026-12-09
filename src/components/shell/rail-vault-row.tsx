// design-system: strict
"use client";

/*
 * The Vault's row on the rail, first of the bottom rows: content navigation,
 * like the strip above it, so it sits next to the strip and above the tools.
 * It takes the theme row's shape (.rail-row): an icon square collapsed, with
 * the name in a tooltip; the label and the entry count once the rail opens.
 *
 * A real link (`data-vault-link`): the catalog saves the wall's place before
 * it leaves (catalog-app.tsx), and a modified click opens a new tab. On the
 * Vault it is the current page.
 */

import type { MouseEvent } from "react";

import { Tooltip } from "@/components/ui/tooltip";
import { VaultMark } from "@/components/ui/vault-icon";
import { VAULT_BASE, vaultCount } from "@/lib/vault";

/** `current`: "page" on the Vault's index, "true" on any other Vault page, false elsewhere. */
export function RailVaultRow({ expanded, current, onClick }: { expanded: boolean; current: false | "page" | "true"; onClick?: (event: MouseEvent<HTMLAnchorElement>) => void }) {
  return (
    <Tooltip content="Vault" disabled={expanded} className="w-full">
      <a className="rail-row rail-vault-row" href={VAULT_BASE} data-vault-link="" aria-current={current || undefined} onClick={onClick}>
        <VaultMark aria-hidden="true" />
        <span className="rail-row-label">
          <span>Vault</span>{" "}
          <span className="rail-count">{vaultCount}</span>
        </span>
      </a>
    </Tooltip>
  );
}
