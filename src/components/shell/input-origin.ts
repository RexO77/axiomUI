// design-system: strict
"use client";

/*
 * Where the last input came from, on <html> so portalled content can key on
 * it too: `data-input` (the last key or pointer) and `data-focus-origin` (how
 * focus last arrived, frozen at that moment, so a ring marks keyboard focus
 * only). Every frame with a sheet (the catalog shell, the Vault) runs it once.
 */

import { useCallback, useEffect, useRef } from "react";

import type { InputOrigin } from "./shell-context";

export function useInputOrigin() {
  const origin = useRef<InputOrigin>("pointer");
  useEffect(() => {
    const root = document.documentElement;
    const set = (next: InputOrigin) => {
      if (origin.current === next && root.dataset.input === next) return;
      origin.current = next;
      root.dataset.input = next;
    };
    const onKey = (event: KeyboardEvent) => {
      if (!["Shift", "Meta", "Control", "Alt"].includes(event.key)) set("keyboard");
    };
    const onPointer = (event: PointerEvent) => {
      if (event.type === "pointerdown" || event.movementX || event.movementY) set("pointer");
      // A press inside what already has focus moves no focus, so no focusin
      // follows: a field reached with / and then clicked drops its ring here.
      const focused = document.activeElement;
      if (event.type === "pointerdown" && focused && focused !== document.body && event.target instanceof Node && focused.contains(event.target)) {
        root.dataset.focusOrigin = "pointer";
      }
    };
    /* How focus last arrived, frozen at that moment: a ring marks keyboard focus
       only (globals.css). A click into a text field, or a script moving focus
       after a click, never draws one, and typing afterwards does not add one. */
    const onFocus = () => {
      root.dataset.focusOrigin = origin.current;
    };
    root.dataset.input = origin.current;
    document.addEventListener("keydown", onKey, true);
    document.addEventListener("pointerdown", onPointer, true);
    document.addEventListener("pointermove", onPointer, true);
    document.addEventListener("focusin", onFocus, true);
    return () => {
      document.removeEventListener("keydown", onKey, true);
      document.removeEventListener("pointerdown", onPointer, true);
      document.removeEventListener("pointermove", onPointer, true);
      document.removeEventListener("focusin", onFocus, true);
      delete root.dataset.input;
      delete root.dataset.focusOrigin;
    };
  }, []);
  const inputOrigin = useCallback(() => origin.current, []);
  const keyboardOrigin = useCallback(() => origin.current === "keyboard", []);
  return { inputOrigin, keyboardOrigin };
}
