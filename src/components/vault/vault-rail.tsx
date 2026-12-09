// design-system: strict
"use client";

/*
 * The rail's middle region on the Vault: one row per shelf. Collapsed, each
 * is a 40×36 icon square with its name in a tooltip; open, the name and a
 * count. The rows are the bottom rows' own shape (.rail-row), so the rail
 * reads the same on every section. The current shelf is lit like the
 * current rule in the sidebar.
 */

import Link from "next/link";

import { Tooltip } from "@/components/ui/tooltip";
import { VaultIcon } from "@/components/ui/vault-icon";
import { vaultShelves } from "@/data/vault";
import { shelfEntries, shelfHref } from "@/lib/vault";

/** `currentShelf` is the shelf in view; `exact` when the shelf's own page is the page shown. */
export function VaultRail({ open, currentShelf, exact }: { open: boolean; currentShelf: string | null; exact: boolean }) {
  return (
    <ul className="vt-rail" aria-label="Shelves">
      {vaultShelves.map((shelf) => {
        return (
          <li key={shelf.id}>
            <Tooltip content={shelf.short} disabled={open} className="w-full">
              <Link href={shelfHref(shelf)} className="rail-row" data-shelf={shelf.id}
                aria-current={currentShelf === shelf.id ? (exact ? "page" : "true") : undefined}>
                <VaultIcon icon={shelf.icon} className="" inherit />
                <span className="rail-row-label">
                  <span>{shelf.short}</span>{" "}
                  <span className="rail-count" data-count="">{shelfEntries(shelf).length}</span>
                </span>
              </Link>
            </Tooltip>
          </li>
        );
      })}
    </ul>
  );
}
