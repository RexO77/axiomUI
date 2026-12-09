// design-system: strict
"use client";

/*
 * The Vault's frame: the catalog's shell, with the Vault in the middle. The
 * same rail (its middle region lists the shelves), the same sheet, the same
 * phone bar and menu anatomy, the same palette. It owns no history of its
 * own: every move is a Next navigation, so Back and Forward are the
 * browser's.
 *
 * - The sheet scrolls, not the document, so the browser restores nothing:
 *   each Vault URL's sheet position is kept in memory and put back on Back
 *   and Forward, even after a trip through the catalog; a new page starts at
 *   the top, or at its fragment.
 * - Keys: ⌘K and `/` open the palette, `[` toggles the rail. Choosing a rule
 *   goes to its page, a Vault entry to its own; Shift+Enter shows the
 *   matches on the wall.
 * - One modal at a time (modal.ts): the phone menu or the palette.
 */

import dynamic from "next/dynamic";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useSyncExternalStore, type CSSProperties, type MouseEvent, type ReactNode } from "react";

import { shellVars } from "@/components/shell/geometry";
import { useInputOrigin } from "@/components/shell/input-origin";
import { InstallMenuRow, useSkillsDialog, type SkillsDialogComponent } from "@/components/shell/install-row";
import { useModalSession } from "@/components/shell/modal";
import { RailFrame } from "@/components/shell/rail-frame";
import { ThemeRow } from "@/components/shell/theme-row";
import { ChevronDown, Search } from "@/components/ui/icons";
import { PHONE_QUERY, useMediaQuery } from "@/lib/media";
import { shortcutAction } from "@/lib/navigation/keyboard";
import { memoryStore } from "@/lib/navigation/memory";
import { routes } from "@/lib/navigation/routes";
import { VAULT_BASE, shelfById, shelfEntries, shelfHref, vaultCount } from "@/lib/vault";

import { VaultMenu } from "./vault-menu";
import { VaultRail } from "./vault-rail";

/* The palette and the rule previews behind it load when it first opens. */
const Palette = dynamic(() => import("@/components/shell/palette").then((mod) => mod.Palette), { ssr: false });

const singleKeysSnapshot = () => memoryStore.getSnapshot().prefs.singleKeys;

/*
 * The sheet's position per Vault URL, and the path the last Back or Forward
 * landed on. Both live at module scope: a trip into the catalog unmounts
 * VaultApp, and the instance that mounts on the way back must still find the
 * position it left and know it arrived by history rather than by a link.
 */
const positions = new Map<string, number>();
let poppedTo: string | null = null;
if (typeof window !== "undefined") {
  window.addEventListener("popstate", () => {
    poppedTo = window.location.pathname;
  });
}
const isPlainClick = (event: MouseEvent) =>
  event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;

/** Where a Vault path sits: the shelf in view, and whether that shelf's own page is shown. */
export function vaultLocation(pathname: string): { shelf: string | null; exact: boolean; index: boolean } {
  const parts = pathname.slice(VAULT_BASE.length).split("/").filter(Boolean);
  const shelf = parts[0] && shelfById(parts[0]) ? parts[0] : null;
  return { shelf, exact: parts.length === 1 && shelf !== null, index: parts.length === 0 };
}

export function VaultApp({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const where = vaultLocation(pathname);
  const phone = useMediaQuery(PHONE_QUERY);
  const singleKeys = useSyncExternalStore(memoryStore.subscribe, singleKeysSnapshot, () => true);
  const { inputOrigin, keyboardOrigin } = useInputOrigin();
  const sheet = useRef<HTMLElement>(null);
  const modal = useModalSession(sheet);
  const { open: openModal, close: closeModal, kind: modalKind, isOpen: modalOpen, returnInstead } = modal;

  /* Keys: the palette and, through the rail, `[`. A dialog owns the keyboard while it is open. */
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const command = event.metaKey || event.ctrlKey;
      if (modalOpen() && !command) return;
      const action = shortcutAction(event, { view: "gallery", singleKeys });
      if (action !== "palette" && action !== "filter") return;
      event.preventDefault();
      if (modalKind === "palette") closeModal();
      else openModal("palette");
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [closeModal, modalKind, modalOpen, openModal, singleKeys]);

  /* Leaving the phone layout closes the phone menu, so nothing stays inert behind a hidden dialog. */
  useLayoutEffect(() => {
    const query = window.matchMedia(PHONE_QUERY);
    const onChange = () => {
      if (query.matches || modalKind !== "menu") return;
      returnInstead(sheet.current);
      closeModal();
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, [closeModal, modalKind, returnInstead]);

  /*
   * The sheet's position per URL. A push starts at the top (or its fragment,
   * which Next scrolls to); Back and Forward put the position back, including
   * after a trip through the catalog remounted this component.
   */
  useLayoutEffect(() => {
    const el = sheet.current;
    if (!el) return;
    const pop = poppedTo === pathname;
    poppedTo = null;
    if (pop) el.scrollTop = positions.get(pathname) ?? 0;
    else if (!window.location.hash) el.scrollTop = 0;
    el.querySelector<HTMLElement>("[data-vault-bar]")?.toggleAttribute("data-scrolled", el.scrollTop > 0);
  }, [pathname]);
  const onScroll = useCallback(() => {
    const el = sheet.current;
    if (!el) return;
    positions.set(window.location.pathname, el.scrollTop);
    el.querySelector<HTMLElement>("[data-vault-bar]")?.toggleAttribute("data-scrolled", el.scrollTop > 0);
  }, []);

  const toHome = useCallback(() => router.push(routes.galleryHref()), [router]);
  const toVault = useCallback((event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    router.push(VAULT_BASE);
  }, [router]);

  /* The palette: a rule opens its page; Shift+Enter shows the matches on the wall. */
  const onRule = useCallback((id: string) => {
    closeModal();
    router.push(routes.ruleHref(id));
  }, [closeModal, router]);
  const onSearch = useCallback((query: string) => {
    closeModal();
    router.push(routes.galleryHref({ q: query }));
  }, [closeModal, router]);
  const onEntry = useCallback((href: string) => {
    returnInstead(sheet.current);
    closeModal();
    router.push(href);
  }, [closeModal, returnInstead, router]);

  /* The phone menu's install row: the menu closes, then the dialog opens from where focus went back. */
  const [skillsDialog, openSkills] = useSkillsDialog();
  const installFromMenu = useCallback((dialog: SkillsDialogComponent) => {
    closeModal();
    window.setTimeout(() => openSkills(dialog), 0);
  }, [closeModal, openSkills]);
  const closeMenu = useCallback(() => {
    returnInstead(sheet.current);
    closeModal();
  }, [closeModal, returnInstead]);

  const shelf = where.shelf ? shelfById(where.shelf) : undefined;
  const locName = shelf?.title ?? "Vault";
  const locCount = shelf ? shelfEntries(shelf).length : vaultCount;
  const openMenu = () => openModal("menu");

  return (
    <div className="shell" data-view="vault" data-modal={modalKind ?? undefined} style={shellVars() as CSSProperties}>
      <RailFrame label="Vault sidebar" covered={modalKind !== null} phone={phone} view="gallery" singleKeys={singleKeys}
        inputOrigin={inputOrigin} sheet={sheet} homeHref={routes.galleryHref()} homeCurrent={false} onHome={toHome}
        vaultCurrent={where.index ? "page" : "true"} onVault={toVault}
        middle={(open) => <VaultRail open={open} currentShelf={where.shelf} exact={where.exact} />} />

      {/* Phones: the title opens the Vault menu; its real href reaches the shelf without script. */}
      <nav className="phone-bar" aria-label="Vault">
        <a className="phone-loc" href={shelf ? shelfHref(shelf) : VAULT_BASE}
          aria-label={`${locName} ${locCount}, open Vault menu`} aria-haspopup="dialog" aria-expanded={modalKind === "menu"}
          onClick={(event) => {
            if (!isPlainClick(event)) return;
            event.preventDefault();
            event.currentTarget.focus({ preventScroll: true });
            openMenu();
          }}
          onKeyDown={(event) => {
            if (event.key !== " " || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
            event.preventDefault();
            if (!event.repeat) openMenu();
          }}>
          <span className="phone-loc-name">{locName}</span>
          <ChevronDown aria-hidden="true" className="phone-loc-chevron" />
          <span className="phone-loc-count">{locCount}</span>
        </a>
        <button type="button" className="shell-ctl phone-ctl" aria-label="Search rules" aria-haspopup="dialog"
          onClick={(event) => {
            event.currentTarget.focus({ preventScroll: true });
            openModal("palette");
          }}>
          <Search aria-hidden="true" />
        </button>
      </nav>

      <div className="shell-landing">
        <main ref={sheet} id="main-content" className="shell-sheet" data-view="vault" tabIndex={-1} onScroll={onScroll}>
          {children}
        </main>
      </div>

      {modalKind === "menu" ? (
        <VaultMenu session={modal} currentShelf={where.shelf} onIndex={where.index} onClose={closeModal} onNavigate={closeMenu}
          foot={
            <>
              <InstallMenuRow onOpen={installFromMenu} />
              <ThemeRow expanded keyboard={keyboardOrigin} />
            </>
          } />
      ) : null}
      {modalKind === "palette" ? <Palette session={modal} currentId={null} onClose={closeModal} onOpen={onRule} onSearch={onSearch} onVault={onEntry} /> : null}
      {skillsDialog}
    </div>
  );
}
