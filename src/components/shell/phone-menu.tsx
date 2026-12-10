// design-system: strict
"use client";

import { useState, type MouseEvent, type ReactNode } from "react";

import { useWall } from "@/components/gallery/wall-context";
import { CategoryIcon } from "@/components/ui/category-icon";
import { Check, ChevronDown, LayoutGrid } from "@/components/ui/icons";
import { railCategories, railCategoryOf, railOrder } from "@/data/taxonomy";
import type { CatalogRoutes } from "@/lib/navigation/routes";
import type { ModalSession } from "./modal";
import { PhoneSheet } from "./phone-sheet";
import { VaultLink } from "./vault-link";

type PhoneMenuProps = {
  session: Pick<ModalSession, "isOpen" | "returnTo">;
  routes: CatalogRoutes;
  ruleId: string | null;
  vaultPath?: string;
  onVault?: (href: string) => void;
  onRule: (id: string) => void;
  onHome: (category: string | null, origin: "pointer" | "keyboard") => void;
  onClose: () => void;
  children: ReactNode;
  foot: ReactNode;
};

/** The jump sheet shares the rail's full rule list, filters and settings. */
export function PhoneMenu({ session, routes, ruleId, vaultPath, onVault, onRule, onHome, onClose, children, foot }: PhoneMenuProps) {
  const [browse, setBrowse] = useState(false);
  const wall = useWall();
  const filtered = Boolean(wall.q.trim() || wall.collection);
  const current = ruleId ? railCategoryOf(ruleId) : null;

  function jump(event: MouseEvent<HTMLAnchorElement>, category: string | null, firstRule?: string) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    // A filtered wall can lack this destination entirely. The canonical link
    // loads the complete catalog and lands on the requested section or rule.
    if (filtered && (ruleId || category)) return;
    event.preventDefault();
    if (filtered) wall.setFilter({ q: "", collection: null });
    if (ruleId && firstRule) onRule(firstRule);
    else onHome(category, event.detail === 0 ? "keyboard" : "pointer");
  }

  return (
    <PhoneSheet session={session} label={vaultPath ? "Vault menu" : "Rules menu"} onClose={onClose}>
      <nav aria-label="Jump to">
        <a href={routes.galleryHref({ show: wall.show })} className="phone-jump"
          aria-current={!vaultPath && !ruleId && !filtered ? "page" : undefined} onClick={(event) => jump(event, null)}>
          <LayoutGrid aria-hidden="true" />
          <span>All rules</span>
          <span className="phone-jump-count">{railOrder.length}</span>
        </a>
        <div className="phone-menu-divider" />
        {railCategories.map((category) => (
          <a key={category.id} className="phone-jump" aria-current={current === category.id ? "true" : undefined}
            href={ruleId ? routes.ruleHref(category.rules[0].id) : routes.galleryHref({ show: wall.show, hash: category.id })}
            onClick={(event) => jump(event, category.id, category.rules[0].id)}>
            <CategoryIcon categoryId={category.id} className="size-5" />
            <span>{category.short}</span>
            {current === category.id ? <Check aria-hidden="true" className="phone-jump-check" /> : null}
            <span className="phone-jump-count">{category.rules.length}</span>
          </a>
        ))}
        <div className="phone-menu-divider" />
        <VaultLink phone pathname={vaultPath} onNavigate={onVault} />
      </nav>
      <div className="phone-menu-divider" />
      <button type="button" className="phone-browse" aria-expanded={browse} onClick={() => setBrowse(!browse)}>
        Browse rules and filters <ChevronDown aria-hidden="true" />
      </button>
      {browse ? children : null}
      <div className="phone-menu-foot">{foot}</div>
      <button type="button" className="phone-browse" onClick={onClose}>Close menu</button>
    </PhoneSheet>
  );
}
