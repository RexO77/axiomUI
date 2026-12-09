// design-system: strict
"use client";

/*
 * The phone's Vault menu, opened from the title in the phone bar. The same
 * sheet as the rules menu (phone-sheet.tsx): All rules first, the Vault and
 * its shelves, then the same foot, install and theme. Counts come from the
 * data. Choosing a row closes the menu and navigates in place.
 */

import Link from "next/link";
import type { ReactNode } from "react";

import { Check, LayoutGrid } from "@/components/ui/icons";
import { VaultIcon, VaultMark } from "@/components/ui/vault-icon";
import { railOrder } from "@/data/taxonomy";
import { vaultShelves } from "@/data/vault";
import type { ModalSession } from "@/components/shell/modal";
import { PhoneSheet } from "@/components/shell/phone-sheet";
import { routes } from "@/lib/navigation/routes";
import { VAULT_BASE, shelfEntries, shelfHref, vaultCount } from "@/lib/vault";

export function VaultMenu({ session, currentShelf, onIndex, onClose, onNavigate, foot }: {
  session: Pick<ModalSession, "isOpen" | "returnTo">;
  currentShelf: string | null;
  /** The Vault's own index is the page shown. */
  onIndex: boolean;
  /** Esc, the scrim and Close: focus goes back to the opener. */
  onClose: () => void;
  /** A row was chosen: the menu closes and focus goes to the page it opens. */
  onNavigate: () => void;
  foot: ReactNode;
}) {
  return (
    <PhoneSheet session={session} label="Vault menu" onClose={onClose}>
      <nav aria-label="Jump to">
        <Link href={routes.galleryHref()} className="phone-jump" onClick={onNavigate} prefetch={false}>
          <LayoutGrid aria-hidden="true" />
          <span>All rules</span>
          <span className="phone-jump-count">{railOrder.length}</span>
        </Link>
        <div className="phone-menu-divider" />
        <Link href={VAULT_BASE} className="phone-jump" aria-current={onIndex ? "page" : undefined} onClick={onNavigate}>
          <VaultMark aria-hidden="true" />
          <span>Vault</span>
          <span className="phone-jump-count" data-count="">{vaultCount}</span>
        </Link>
        {vaultShelves.map((shelf) => (
          <Link key={shelf.id} href={shelfHref(shelf)} className="phone-jump" aria-current={currentShelf === shelf.id ? "true" : undefined} onClick={onNavigate}>
            <VaultIcon icon={shelf.icon} className="size-5" />
            <span>{shelf.short}</span>
            {currentShelf === shelf.id ? <Check aria-hidden="true" className="phone-jump-check" /> : null}
            <span className="phone-jump-count" data-count="">{shelfEntries(shelf).length}</span>
          </Link>
        ))}
      </nav>
      <div className="phone-menu-divider" />
      <div className="phone-menu-foot">{foot}</div>
      <button type="button" className="phone-browse" onClick={onClose}>Close menu</button>
    </PhoneSheet>
  );
}
