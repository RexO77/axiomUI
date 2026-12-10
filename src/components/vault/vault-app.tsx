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
const newVisitKey = () => `${performance.timeOrigin}-${++visitNumber}`;

/*
 * The page this document first loaded on, read when this module first runs: that is either the
 * Vault page being loaded or, when a client navigation brings the Vault in, the page it left.
 * A first Vault page that is not the landing page was reached from inside the site.
 */
const landing = typeof window === "undefined" ? null : window.location.pathname + window.location.search;
let mountedBefore = false;

/*
 * Popstate can reach the sheet before the router renders the entry, and the sheet can still scroll
 * (and record) in between. Copy the entry's visit now so the restore puts back what the entry held.
 * The router's own listener renders the entry synchronously, and when the catalog loaded first it
 * was added first: listen in the capture phase, which runs before it.
 */
type Popped = { path: string; visit?: VaultVisit };
let popped: Popped | null = null;
const copyVisit = (visit: VaultVisit | undefined) => visit && { ...visit, rows: new Map(visit.rows) };
if (typeof window !== "undefined") {
  window.addEventListener("popstate", () => {
    popped = { path: window.location.pathname, visit: copyVisit(visits.get(window.history.state?.vaultVisit)) };
  }, { capture: true });
}

/*
 * The visit of the entry on screen. A push that keeps the pathname (the rail's Vault row on the
 * Vault) changes no route, so that entry is first given its own visit when it scrolls or a card opens.
 */
function currentVisit(): VaultVisit {
  // A Back out of the Vault can still scroll the sheet before it unmounts: leave that entry alone.
  if (!window.location.pathname.startsWith(VAULT_BASE)) return { top: 0, rows: new Map() };
  const state = window.history.state;
  const known = visits.get(state?.vaultVisit);
  if (known) return known;
  const key = newVisitKey();
  window.history.replaceState({ ...state, vaultVisit: key, vaultFrom: state?.vaultFrom ?? window.location.pathname }, "");
  const visit: VaultVisit = { top: 0, rows: new Map() };
  visits.set(key, visit);
  return visit;
}

/** Put a popped entry's sheet, shelves and card back. Returns a cancel for the pending frame. */
function restoreVisit(el: HTMLElement, saved: VaultVisit) {
  const apply = () => {
    el.scrollTop = saved.top;
    el.querySelectorAll<HTMLElement>("[data-shelf-track]").forEach((row) => {
      row.scrollTo({ left: saved.rows.get(row.dataset.shelfTrack!) ?? 0, behavior: "instant" });
    });
  };
  apply();
  // The router scrolls to the entry's fragment after layout. Put the place back once that settles, then the focus.
  const frame = requestAnimationFrame(() => {
    apply();
    if (!saved.focus) return;
    const selector = `[data-shelf="${CSS.escape(saved.focus.shelf)}"] a[href="${CSS.escape(saved.focus.href)}"]`;
    el.querySelector<HTMLAnchorElement>(selector)?.focus({ preventScroll: true });
  });
  return () => cancelAnimationFrame(frame);
}

const isPlainClick = (event: MouseEvent) =>
  event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;

/** A card can appear on several shelves. Remember the link inside its own shelf. */
function rememberShelfLink(event: MouseEvent<HTMLElement>) {
  if (!isPlainClick(event) || !(event.target instanceof Element)) return;
  const link = event.target.closest<HTMLAnchorElement>("a[href]");
  const shelf = link?.closest<HTMLElement>("[data-shelf]")?.dataset.shelf;
  const href = link?.getAttribute("href");
  if (shelf && href && link?.origin === window.location.origin) currentVisit().focus = { shelf, href };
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
    const state = window.history.state;
    const known = visits.get(state?.vaultVisit);
    // Next writes a fresh state for every push, so a new page whose entry already holds a visit was reached by Back or Forward.
    const pop = popped?.path === pathname ? popped
      : known && previousPage.current !== pathname ? { path: pathname, visit: copyVisit(known) } : null;
    popped = null;
    const firstMount = !mountedBefore;
    mountedBefore = true;
    const pushed = !pop && previousPage.current !== pathname;
    if (pushed || !visits.has(state?.vaultVisit)) {
      // An entry reached from inside the site can go back to where it came from.
      const arrived = firstMount && landing !== null && window.location.pathname + window.location.search !== landing;
      const vaultFrom = pushed ? previousPage.current : state?.vaultFrom ?? (arrived ? landing : undefined);
      const key = newVisitKey();
      window.history.replaceState({ ...state, vaultVisit: key, vaultFrom }, "");
      visits.set(key, { top: 0, rows: new Map() });
    }
    previousPage.current = pathname;
    let cancelRestore: (() => void) | undefined;
    if (pop?.visit) cancelRestore = restoreVisit(el, pop.visit);
    else {
      if (!window.location.hash) el.scrollTop = 0;
      el.querySelectorAll<HTMLElement>("[data-shelf-track]").forEach((row) => row.scrollTo({ left: 0, behavior: "instant" }));
      // A fragment was scrolled to before anything listened (on load, by the browser): record where it left the sheet.
      currentVisit().top = el.scrollTop;
    }

    const rememberSheet = () => { currentVisit().top = el.scrollTop; };
    // Shelves scroll on their own; the event does not bubble, so listen in the capture phase.
    const rememberRow = (event: Event) => {
      const row = event.target as HTMLElement;
      if (row !== el && row.dataset?.shelfTrack) currentVisit().rows.set(row.dataset.shelfTrack, row.scrollLeft);
    };
    // Back and Forward between two entries of this same page change no route: restore here.
    const onSamePagePop = () => {
      if (popped?.path !== pathname) return;
      const saved = popped.visit;
      popped = null;
      cancelRestore?.();
      cancelRestore = saved ? restoreVisit(el, saved) : undefined;
    };
    el.addEventListener("scroll", rememberSheet, { passive: true });
    el.addEventListener("scroll", rememberRow, { passive: true, capture: true });
    window.addEventListener("popstate", onSamePagePop);
    return () => {
      cancelRestore?.();
      el.removeEventListener("scroll", rememberSheet);
      el.removeEventListener("scroll", rememberRow, { capture: true });
      window.removeEventListener("popstate", onSamePagePop);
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
