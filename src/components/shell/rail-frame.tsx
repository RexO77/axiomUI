// design-system: strict
"use client";

/*
 * The rail's frame, shared by the catalog and the Vault. The brand row and
 * the bottom rows are global; the middle region belongs to the section:
 * the strip and the sidebar list on the catalog, the shelves on the Vault.
 *
 * `covered`: one of the frame's modals is open. The rail stays inert under it
 * even when the layout changes underneath (a phone widened past the
 * breakpoint), where `phone` alone would lift `inert` behind the open dialog.
 */

import type { MouseEvent, ReactNode, RefObject } from "react";
import { useRef } from "react";

import { AxiomLogo } from "@/components/ui/axiom-logo";
import { PanelLeftClose, PanelLeftOpen } from "@/components/ui/icons";
import { Kbd } from "@/components/ui/kbd";
import { Tooltip } from "@/components/ui/tooltip";
import type { ShellView } from "@/lib/navigation/routes";
import { siteConfig } from "@/lib/site";

import { InstallRow } from "./install-row";
import { RailVaultRow } from "./rail-vault-row";
import { useRailToggle } from "./rail-toggle";
import type { InputOrigin, PeekHandle } from "./shell-context";
import { ThemeRow } from "./theme-row";
import "./overlays.css";

const isPlainClick = (event: MouseEvent) =>
  !(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0);

export type RailFrameProps = {
  /** The rail's landmark name. */
  label: string;
  covered?: boolean;
  phone: boolean;
  /** The view the `[` key is read for. */
  view: ShellView;
  singleKeys: boolean;
  inputOrigin: () => InputOrigin;
  sheet: RefObject<HTMLElement | null>;
  peek?: RefObject<PeekHandle | null>;
  /** The logo: all rules. `current` on the wall; `onHome` takes a plain click. */
  homeHref: string;
  homeCurrent: boolean;
  onHome: (origin: InputOrigin) => void;
  /** The Vault row: current on the Vault. Without `onVault` a plain click is left to whoever listens for `data-vault-link`. */
  vaultCurrent: false | "page" | "true";
  onVault?: (event: MouseEvent<HTMLAnchorElement>) => void;
  /** The middle region, given whether the rail is open. */
  middle: (open: boolean) => ReactNode;
};

export function RailFrame({
  label, covered = false, phone, view, singleKeys, inputOrigin, sheet, peek,
  homeHref, homeCurrent, onHome, vaultCurrent, onVault, middle,
}: RailFrameProps) {
  const nav = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const { open, change, focusHandlers } = useRailToggle({ nav, toggle, sheet, peek, phone, view, singleKeys });
  const keyboardOrigin = () => inputOrigin() === "keyboard";

  return (
    <nav ref={nav} className="shell-rail" aria-label={label} inert={phone || covered} {...focusHandlers}>
      <div className="rail-brand-row">
        <Tooltip content="All rules" disabled={open} className="rail-home-tip">
          <a className="rail-home" href={homeHref} aria-label={`${siteConfig.name}, all rules`}
            aria-current={homeCurrent ? "page" : undefined}
            onClick={(event) => {
              if (!isPlainClick(event)) return;
              event.preventDefault();
              onHome(event.detail === 0 ? "keyboard" : "pointer");
            }}>
            <span className="rail-logo-tile"><AxiomLogo className="size-4" /></span>
            <span className="rail-brand-name">{siteConfig.name}</span>
          </a>
        </Tooltip>
      </div>
      {middle(open)}
      <div className="rail-bottom">
        <RailVaultRow expanded={open} current={vaultCurrent}
          onClick={onVault ? (event) => { if (isPlainClick(event)) onVault(event); } : undefined} />
        <Tooltip content={<>Expand sidebar{singleKeys ? <> <Kbd>[</Kbd></> : null}</>} disabled={open} className="w-full">
          <button ref={toggle} type="button" className="rail-button" aria-label={open ? "Collapse sidebar" : "Expand sidebar"}
            onClick={(event) => change(event.detail === 0 || inputOrigin() === "keyboard")}>
            {/* Hugeicons' names run opposite to the arrows: PanelLeftClose points right (expand), PanelLeftOpen left (collapse). */}
            <PanelLeftClose aria-hidden="true" className="rail-icon-expand" />
            <PanelLeftOpen aria-hidden="true" className="rail-icon-collapse" />
            <span className="rail-button-label">Collapse{singleKeys ? <Kbd className="ml-2">[</Kbd> : null}</span>
          </button>
        </Tooltip>
        <InstallRow expanded={open} fallback={sheet} />
        <ThemeRow expanded={open} keyboard={keyboardOrigin} />
      </div>
    </nav>
  );
}
