// design-system: strict
"use client";

/*
 * The rail's one move, shared by every frame that has a rail (the catalog
 * and the Vault): expand and collapse, the `[` key, and the settle on resize
 * and on entering the phone layout.
 *
 * One move, one motion: the sheet's left edge transitions (shell.css) and
 * everything in it reflows with the edge, so it lands in its final layout
 * when the edge does. Opening shows the list at once and the edge uncovers
 * it; closing keeps it until the edge has covered it again. A second toggle
 * mid-move turns the edge around from where it is.
 */

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, type RefObject } from "react";

import { closeAllTooltips } from "@/components/ui/tooltip";
import { PHONE_QUERY, REDUCED_MOTION_QUERY } from "@/lib/media";
import { shortcutAction } from "@/lib/navigation/keyboard";
import { memoryStore } from "@/lib/navigation/memory";
import type { ShellView } from "@/lib/navigation/routes";

import { CLOSE_MS, OPEN_MS, RAIL, RAIL_OPEN } from "./geometry";
import { moveSheet, settleSheet } from "./sheet-resize";
import type { PeekHandle } from "./shell-context";

const sidebarSnapshot = () => memoryStore.getSnapshot().prefs.sidebarOpen;

export type RailToggleOptions = {
  /** The rail's <nav>: the move finds its shell and sheet from here. */
  nav: RefObject<HTMLElement | null>;
  /** The collapse button: focus lands here when the surface it was on goes away. */
  toggle: RefObject<HTMLButtonElement | null>;
  sheet: RefObject<HTMLElement | null>;
  peek?: RefObject<PeekHandle | null>;
  phone: boolean;
  /** The view the `[` binding is read for. */
  view: ShellView;
  singleKeys: boolean;
};

export function useRailToggle({ nav, toggle, sheet, peek, phone, view, singleKeys }: RailToggleOptions) {
  const preference = useSyncExternalStore(memoryStore.subscribe, sidebarSnapshot, () => null);
  const [open, setOpen] = useState(false);
  const target = useRef(false);
  /** Focus was in the rail before CSS or inert could blur it to <body>. */
  const railFocused = useRef(false);
  const move = useRef<{ generation: number; finish: (() => void) | null; release: (() => void) | null }>({ generation: 0, finish: null, release: null });

  const setRail = useCallback((next: boolean, instant: boolean) => {
    const root = nav.current?.closest<HTMLElement>(".shell");
    const element = root?.querySelector<HTMLElement>(".shell-sheet");
    if (!element || !root) return;
    const session = move.current;
    session.generation += 1;
    session.finish = null;
    target.current = next;
    peek?.current?.close();
    closeAllTooltips();
    // Focus must leave the surface before CSS hides it or React makes it inert.
    const disappearing = nav.current?.querySelector(next ? ".rail-region" : ".rail-list");
    if (disappearing?.contains(document.activeElement)) toggle.current?.focus({ preventScroll: true });
    const expand = (expanded: boolean) => {
      root.toggleAttribute("data-open", expanded);
      setOpen(expanded);
    };
    root.setAttribute("data-rail-ready", "");
    const reduced = window.matchMedia(REDUCED_MOTION_QUERY).matches;
    if (instant || reduced || window.matchMedia(PHONE_QUERY).matches) {
      session.release?.();
      session.release = null;
      delete root.dataset.moving;
      root.toggleAttribute("data-wide", next);
      expand(next);
      return;
    }
    const generation = session.generation;
    // Written together, after the move has read the page: one restyle on the click, not one per attribute.
    const start = () => {
      root.dataset.moving = next ? "open" : "close";
      root.toggleAttribute("data-wide", next);
      if (next) expand(true);
    };
    const release = moveSheet(element, start, next ? RAIL_OPEN : RAIL, {
      duration: next ? OPEN_MS : CLOSE_MS,
      easing: next ? "var(--ease-drawer)" : "var(--ease-out-strong)",
    });
    session.release = release;
    const finish = () => {
      if (session.generation !== generation || session.finish !== finish) return;
      session.finish = null;
      session.release = null;
      // Closing keeps the list visible during travel; focus can enter it meanwhile.
      if (!next && nav.current?.querySelector(".rail-list")?.contains(document.activeElement)) toggle.current?.focus({ preventScroll: true });
      delete root.dataset.moving;
      release();
      if (!next) expand(false);
    };
    session.finish = finish;
    // The edge's own transition decides when the move is over, at any playback speed.
    const edge = element.getAnimations().find((animation) => animation instanceof CSSTransition && animation.transitionProperty === "left");
    if (edge) edge.finished.then(finish, finish);
    else finish();
  }, [nav, peek, toggle]);

  useLayoutEffect(() => {
    const next = preference ?? document.documentElement.dataset.rail === "open";
    if (next !== target.current || !nav.current?.closest(".shell[data-rail-ready]")) setRail(next, true);
  }, [nav, preference, setRail]);

  const change = useCallback((instant: boolean) => {
    const next = !target.current;
    setRail(next, instant);
    document.documentElement.dataset.rail = next ? "open" : "closed";
    memoryStore.setPrefs({ sidebarOpen: next });
  }, [setRail]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (phone || event.repeat || shortcutAction(event, { view, singleKeys }) !== "sidebar") return;
      event.preventDefault();
      change(true);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [change, phone, singleKeys, view]);

  useEffect(() => {
    const session = move.current;
    const reduced = window.matchMedia(REDUCED_MOTION_QUERY);
    const phoneQuery = window.matchMedia(PHONE_QUERY);
    const settle = () => {
      if (sheet.current) settleSheet(sheet.current);
      session.finish?.();
    };
    const onPhone = () => {
      if (!phoneQuery.matches) return;
      // CSS or inert may already have blurred the hidden control to body.
      if (railFocused.current || nav.current?.contains(document.activeElement)) sheet.current?.focus({ preventScroll: true });
      railFocused.current = false;
      settle();
    };
    window.addEventListener("resize", settle);
    reduced.addEventListener("change", settle);
    phoneQuery.addEventListener("change", onPhone);
    return () => {
      window.removeEventListener("resize", settle);
      reduced.removeEventListener("change", settle);
      phoneQuery.removeEventListener("change", onPhone);
      session.generation += 1;
      session.finish = null;
      session.release?.();
      session.release = null;
    };
  }, [nav, sheet]);

  /* For the rail's <nav>: remember focus inside it, so entering the phone layout can move it to the sheet. */
  const focusHandlers = useMemo(() => ({
    onFocusCapture: () => {
      railFocused.current = true;
    },
    onBlurCapture: () => {
      if (!window.matchMedia(PHONE_QUERY).matches) railFocused.current = false;
    },
  }), []);

  return { open, change, focusHandlers };
}
