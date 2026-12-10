// design-system: strict
"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { ArrowLeft } from "@/components/ui/icons";
import { VAULT_BASE } from "@/lib/vault";

type PageHistory = {
  currentEntry: { index: number } | null;
  entries(): NavigationHistoryEntry[];
  back(): unknown;
};

/** Work links open a specific row on the maker’s profile; their shelf is Work, not People. */
function returnHref(shelf: string) {
  const target = window.location.hash ? document.getElementById(decodeURIComponent(window.location.hash.slice(1))) : null;
  return `${VAULT_BASE}#${shelf === "people" && target?.matches("a.vt-row[id]") ? "work" : shelf}`;
}

export function VaultBack({ shelf }: { shelf: string }) {
  const router = useRouter();
  const [fallback, setFallback] = useState(`${VAULT_BASE}#${shelf}`);
  // The real href matters too: a new tab, a copied link, a middle click.
  useEffect(() => {
    const update = () => setFallback(returnHref(shelf));
    update();
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, [shelf]);
  return (
    <a className="vt-back" href={fallback} onClick={(event) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();

      // The top-level history excludes navigation inside a person's portfolio iframe.
      const navigation = (window as Window & { navigation?: PageHistory }).navigation;
      const previous = navigation?.entries()[(navigation.currentEntry?.index ?? 0) - 1];
      if (previous?.url && new URL(previous.url).origin === location.origin) {
        navigation?.back();
      } else if (!navigation && history.state?.vaultFrom) {
        router.back();
      } else {
        router.replace(returnHref(shelf));
      }
    }}>
      <ArrowLeft aria-hidden="true" /> Back
    </a>
  );
}
