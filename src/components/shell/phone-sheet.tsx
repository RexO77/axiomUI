// design-system: strict
"use client";

/*
 * The phone's jump sheet: the scrim, the dialog and its keys. The catalog's
 * rules menu and the Vault's menu both compose it, so they share one
 * anatomy and one keyboard:
 *
 * - Esc closes it, and goes no further.
 * - ↑ and ↓ move between the jump rows (`.phone-jump`) and wrap at the ends.
 * - Tab and Shift+Tab wrap inside it (`trapTab`).
 * - The first jump row takes focus when it opens; the modal session returns
 *   focus when it closes (modal.ts).
 */

import { useLayoutEffect, useRef, type ReactNode } from "react";

import { trapTab, useModal, type ModalSession } from "./modal";

export type SheetKeyEvent = { key: string; shiftKey: boolean; preventDefault: () => void; stopPropagation: () => void };

/** The sheet's keys. Pure over its arguments, so the tests can drive it without a DOM. */
export function phoneSheetKey(event: SheetKeyEvent, root: HTMLElement, onClose: () => void, active: Element | null = document.activeElement): void {
  if (event.key === "Escape") {
    event.preventDefault();
    event.stopPropagation();
    onClose();
  } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
    const rows = [...root.querySelectorAll<HTMLElement>(".phone-jump")];
    const index = rows.indexOf(active as HTMLElement);
    if (index < 0) return;
    event.preventDefault();
    rows[(index + rows.length + (event.key === "ArrowDown" ? 1 : -1)) % rows.length].focus();
  } else trapTab(event, root);
}

export function PhoneSheet({ session, label, onClose, children }: {
  session: Pick<ModalSession, "isOpen" | "returnTo">;
  label: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const panel = useRef<HTMLDivElement>(null);
  useModal(panel, session);
  useLayoutEffect(() => {
    panel.current?.querySelector<HTMLElement>(".phone-jump")?.focus({ preventScroll: true });
  }, []);
  return (
    <>
      <div data-scrim="" className="phone-scrim" aria-hidden="true" onClick={onClose} />
      <div ref={panel} className="phone-menu" role="dialog" aria-modal="true" data-shell-modal="" aria-label={label}
        onKeyDown={(event) => phoneSheetKey(event, event.currentTarget, onClose)}>
        {children}
      </div>
    </>
  );
}
