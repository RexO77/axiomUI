// design-system: strict
"use client";

/*
 * The Vault's frame: the catalog's shell, with the Vault in the middle. The
 * same rule navigation, the same sheet, the same
 * phone bar and menu anatomy, the same palette. It owns no history of its
 * own: every move is a Next navigation, so Back and Forward are the
 * browser's.
 *
 * - The sheet scrolls, not the document, so the browser restores nothing:
 *   each Vault visit's sheet position is kept in memory and put back on Back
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
import { PhoneMenu } from "@/components/shell/phone-menu";
import { RuleNavigation } from "@/components/shell/rail";
import type { PeekHandle } from "@/components/shell/shell-context";
import { SidebarList } from "@/components/shell/sidebar-list";
import { RailFrame } from "@/components/shell/rail-frame";
import { ThemeRow } from "@/components/shell/theme-row";
import { ChevronDown, Search } from "@/components/ui/icons";
import { PHONE_QUERY, useMediaQuery } from "@/lib/media";
import { shortcutAction } from "@/lib/navigation/keyboard";
import { memoryStore } from "@/lib/navigation/memory";
import { routes } from "@/lib/navigation/routes";
import { VAULT_BASE } from "@/lib/vault";

const Peek = dynamic(() => import("@/components/shell/peek").then((mod) => mod.Peek), { ssr: false });

/* The palette and the rule previews behind it load when it first opens. */
const Palette = dynamic(() => import("@/components/shell/palette").then((mod) => mod.Palette), { ssr: false });

const singleKeysSnapshot = () => memoryStore.getSnapshot().prefs.singleKeys;

// Keep each visit's position across client navigations, including trips through the catalog.
type VaultVisit = { top: number; rows: Map<string, number>; focus?: { shelf: string; href: string } };
const visits = new Map<string, VaultVisit>();
let visitNumber = 0;
let poppedTo: string | null = null;
if (typeof window !== "undefined") {
  window.addEventListener("popstate", () => {
    poppedTo = window.location.pathname;
  });
}
const isPlainClick = (event: MouseEvent) =>
  event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;

/** A card can appear on several shelves. Remember the link inside its own shelf. */
function rememberShelfLink(event: MouseEvent<HTMLElement>) {
  if (!isPlainClick(event) || !(event.target instanceof Element)) return;
  const link = event.target.closest<HTMLAnchorElement>("a[href]");
  const shelf = link?.closest<HTMLElement>("[data-shelf]")?.dataset.shelf;
  const visit = visits.get(window.history.state?.vaultVisit);
  const href = link?.getAttribute("href");
  if (visit && shelf && href && link?.origin === window.location.origin) visit.focus = { shelf, href };
}

export function VaultApp({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const previousPage = useRef(pathname);
  const peek = useRef<PeekHandle | null>(null);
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
   * The sheet's position per history entry. A push starts at the top (or its fragment,
   * which Next scrolls to); Back and Forward put the position back, including
   * after a trip through the catalog remounted this component.
   */
  useLayoutEffect(() => {
    const el = sheet.current;
    if (!el) return;
    const pop = poppedTo === pathname;
    poppedTo = null;
    const state = window.history.state;
    const pushed = !pop && previousPage.current !== pathname;
    const key = !pushed && state?.vaultVisit && visits.has(state.vaultVisit) ? state.vaultVisit : `${performance.timeOrigin}-${++visitNumber}`;
    if (key !== state?.vaultVisit) {
      window.history.replaceState({ ...state, vaultVisit: key, vaultFrom: pushed ? previousPage.current : state?.vaultFrom }, "");
    }
    previousPage.current = pathname;
    const visit: VaultVisit = visits.get(key) ?? { top: 0, rows: new Map() };
    visits.set(key, visit);
    if (pop) el.scrollTop = visit.top;
    else if (!window.location.hash) el.scrollTop = 0;

    const rememberSheet = () => { visit.top = el.scrollTop; };
    el.addEventListener("scroll", rememberSheet, { passive: true });
    const rows = el.querySelectorAll<HTMLElement>("[data-shelf-track]");
    const cleanups = Array.from(rows, (row) => {
      const shelf = row.dataset.shelfTrack!;
      row.scrollTo({ left: pop ? visit.rows.get(shelf) ?? 0 : 0, behavior: "instant" });
      const remember = () => { visit.rows.set(shelf, row.scrollLeft); };
      row.addEventListener("scroll", remember, { passive: true });
      return () => row.removeEventListener("scroll", remember);
    });
    let focusFrame: number | undefined;
    if (pop && visit.focus) {
      const selector = `[data-shelf="${CSS.escape(visit.focus.shelf)}"] a[href="${CSS.escape(visit.focus.href)}"]`;
      // The router handles fragment focus after layout. Restore the shelf card once that settles.
      focusFrame = requestAnimationFrame(() => el.querySelector<HTMLAnchorElement>(selector)?.focus({ preventScroll: true }));
    }
    return () => {
      if (focusFrame !== undefined) cancelAnimationFrame(focusFrame);
      el.removeEventListener("scroll", rememberSheet);
      cleanups.forEach((cleanup) => cleanup());
    };
  }, [pathname]);

  const toHome = useCallback(() => router.push(routes.galleryHref()), [router]);
  const toCategory = useCallback((id: string) => router.push(routes.galleryHref({ hash: id })), [router]);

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
  const openMenu = () => openModal("menu");

  return (
    <div className="shell" data-view="vault" data-modal={modalKind ?? undefined} style={shellVars() as CSSProperties}>
      <RailFrame label="Rule sidebar" covered={modalKind !== null} phone={phone} view="gallery" singleKeys={singleKeys}
        inputOrigin={inputOrigin} sheet={sheet} homeHref={routes.galleryHref()} homeCurrent={false} onHome={toHome}
        peek={peek} vaultPath={pathname} onVault={onEntry}
        middle={(open) => <RuleNavigation open={open} ruleId={null} currentCat={null} matches={null} routes={routes}
          peek={peek} onOpen={onRule} onCategory={toCategory} />} />

      {/* Phones: the title opens the Vault menu; its real href reaches the shelf without script. */}
      <nav className="phone-bar" aria-label="Vault">
        <a className="phone-loc" href={VAULT_BASE}
          aria-label="Vault, open Vault menu" aria-haspopup="dialog" aria-expanded={modalKind === "menu"}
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
          <span className="phone-loc-name">Vault</span>
          <ChevronDown aria-hidden="true" className="phone-loc-chevron" />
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
        <main ref={sheet} id="main-content" className="shell-sheet" data-view="vault" tabIndex={-1} onClickCapture={rememberShelfLink}>
          {children}
        </main>
      </div>

      {modalKind === "menu" ? (
        <PhoneMenu session={modal} ruleId={null} routes={routes} vaultPath={pathname} onVault={onEntry} onRule={onRule}
          onHome={(category) => onEntry(routes.galleryHref({ hash: category ?? undefined }))} onClose={closeModal}
          foot={
            <>
              <InstallMenuRow onOpen={installFromMenu} />
              <ThemeRow expanded keyboard={keyboardOrigin} />
            </>
          }>
          <SidebarList ruleId={null} currentCat={null} touch routes={routes} onOpen={onRule} />
        </PhoneMenu>
      ) : null}
      {modalKind === "palette" ? <Palette session={modal} currentId={null} onClose={closeModal} onOpen={onRule} onSearch={onSearch} onVault={onEntry} /> : null}
      {!phone && !modalKind && <Peek handle={peek} />}
      {skillsDialog}
    </div>
  );
}
