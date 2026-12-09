// design-system: strict
"use client";

/*
 * From the Vault, under Related in the deep dive: the people, books and
 * shows a rule's ideas come from. The same rows as Related, with the
 * entry's shelf in place of the category icon and its kind beside the
 * title. Real links (`data-vault-link`): the catalog moves to the Vault
 * without a reload, and Back returns to this rule. Derived from the Vault's
 * `ruleIds`, so the link is written once, on the Vault's side.
 */

import { useId } from "react";

import { ChevronRight } from "@/components/ui/icons";
import { VaultIcon } from "@/components/ui/vault-icon";
import { vaultShelves } from "@/data/vault";
import { entryHref, entryKindLabel, entryShelfId, vaultForRule } from "@/lib/vault";

export function FromVault({ ruleId }: { ruleId: string }) {
  const uid = useId();
  const entries = vaultForRule(ruleId);
  if (!entries.length) return null;
  return (
    <section className="rv-related rv-from-vault" aria-labelledby={`${uid}-h`}>
      <h2 id={`${uid}-h`}>From the Vault</h2>
      <ul>
        {entries.map((entry) => (
          <li key={entry.id}>
            <a className="rv-rrow" href={entryHref(entry)} data-vault-link="" data-vault-entry={entry.id}>
              <VaultIcon icon={vaultShelves.find((shelf) => shelf.id === entryShelfId(entry))?.icon ?? "start"} className="size-4" />
              <span className="rv-rrow-title">{entry.title}</span>
              <span className="rv-rrow-kind">{entryKindLabel(entry)}</span>
              <ChevronRight aria-hidden="true" className="rv-rrow-chev" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
