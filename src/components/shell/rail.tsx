// design-system: strict
"use client";

import { useCallback, useMemo } from "react";

import { railCategoryOf, railOrder } from "@/data/taxonomy";
import { catalogStores } from "@/lib/catalog/stores";
import { createRoutes } from "@/lib/navigation/routes";
import { MagnifyStrip } from "./magnify-strip";
import { RailFrame } from "./rail-frame";
import { useShell } from "./shell-context";
import { SidebarList } from "./sidebar-list";
import { StripHint } from "./strip-hint";
import "./overlays.css";

/**
 * The catalog's rail: the shared frame (rail-frame.tsx) around the strip (collapsed) or the list
 * (expanded). `covered`: one of the shell's modals is open, so the rail stays inert under it.
 */
export function Rail({ covered = false }: { covered?: boolean }) {
  const { view, ruleId, deck, hrefFor, home, openRule, peek, sheet, phone, singleKeys, inputOrigin } = useShell();
  // hrefFor is already bound to the shell's route base.
  const routes = useMemo(() => createRoutes(hrefFor(railOrder[0].id).split("/rules/")[0]), [hrefFor]);
  const matches = useMemo(() => view === "gallery" && deck.kind !== "catalog" ? new Set(deck.rules.map((rule) => rule.id)) : null, [view, deck]);
  const currentCat = ruleId ? railCategoryOf(ruleId) : null;
  const toCategory = useCallback((id: string) => home(id, "pointer"), [home]);
  const toHome = useCallback((origin: "pointer" | "keyboard") => home(null, origin), [home]);
  const dismissHint = useCallback(() => catalogStores.dismissStripHint(), []);

  return (
    <RailFrame label="Rule sidebar" covered={covered} phone={phone} view={view} singleKeys={singleKeys} inputOrigin={inputOrigin}
      sheet={sheet} peek={peek} homeHref={routes.galleryHref()} homeCurrent={view === "gallery"} onHome={toHome}
      vaultCurrent={false}
      middle={(open) => (
        <>
          {/* The first hover or focus on the strip is the hint's "seen". */}
          <div className="rail-region" inert={open} onPointerEnter={dismissHint} onFocus={dismissHint}>
            <MagnifyStrip ruleId={ruleId} currentCat={currentCat} matches={matches} routes={routes} peek={peek}
              onOpen={openRule} onCategory={toCategory} />
            <StripHint ruleId={ruleId} hidden={open} />
          </div>
          <SidebarList ruleId={ruleId} currentCat={currentCat} matches={matches} peek={peek}
            hidden={!open} routes={routes} onOpen={openRule} />
        </>
      )} />
  );
}
