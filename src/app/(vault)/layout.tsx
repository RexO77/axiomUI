// design-system: strict
import type { Viewport } from "next";
import type { ReactNode } from "react";

import { VaultApp } from "@/components/vault/vault-app";
import "@/components/shell/shell.css";
import "@/components/vault/vault.css";

/*
 * The Vault, in its own route group beside the catalog under one root
 * layout: moving between them is a soft navigation, so fonts, theme and the
 * boot attributes persist, and CatalogApp's history machinery is never asked
 * to know a third view. VaultApp is the frame; each page is its sheet.
 */

export const viewport: Viewport = { viewportFit: "cover" };

export default function VaultLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <VaultApp>{children}</VaultApp>;
}
