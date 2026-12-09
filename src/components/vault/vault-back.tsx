// design-system: strict
"use client";

import { useRouter } from "next/navigation";

import { ArrowLeft } from "@/components/ui/icons";
import { VAULT_BASE } from "@/lib/vault";

type PageHistory = {
  currentEntry: { index: number } | null;
  entries(): NavigationHistoryEntry[];
  back(): unknown;
};

export function VaultBack({ shelf }: { shelf: string }) {
  const router = useRouter();
  const fallback = `${VAULT_BASE}#${shelf}`;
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
        // Work links open a specific row on the maker’s profile.
        const target = document.getElementById(location.hash.slice(1));
        router.replace(shelf === "people" && target?.matches("a.vt-row[id]") ? `${VAULT_BASE}#work` : fallback);
      }
    }}>
      <ArrowLeft aria-hidden="true" /> Back
    </a>
  );
}
