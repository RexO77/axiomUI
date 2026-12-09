import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { FromVault } from "@/components/rule/from-vault";
import { rules } from "@/data/ui-logic";
import { vaultEntries } from "@/data/vault";
import { entryHref, vaultForRule } from "@/lib/vault";
import { searchVault } from "@/lib/vault-search";

/*
 * The palette's Vault group and the rule page's From the Vault: both are
 * derived from the Vault's data, so they are checked against it.
 */

describe("vault search", () => {
  it("finds nothing for an empty query, and at most five entries otherwise", () => {
    expect(searchVault("")).toEqual([]);
    expect(searchVault("   ")).toEqual([]);
    expect(searchVault("design").length).toBeLessThanOrEqual(5);
    expect(searchVault("design", 50).length).toBeGreaterThan(5);
  });

  it("ranks a title match first, then the people an entry names", () => {
    expect(searchVault("emil kowalski")[0]?.id).toBe("emil-kowalski");
    expect(searchVault("sonner")[0]?.id).toBe("sonner");
    expect(searchVault("refactoring ui")[0]?.id).toBe("refactoring-ui");
    // A maker's name finds their work too.
    expect(searchVault("butterick", 10).map((entry) => entry.id)).toEqual(expect.arrayContaining(["practical-typography", "typography-in-ten-minutes"]));
  });

  it("needs every term, matched where a word starts, with typographic quotes folded", () => {
    expect(searchVault("sonner zebra")).toEqual([]);
    expect(searchVault("ow")).not.toContainEqual(expect.objectContaining({ id: "sonner" }));
    expect(searchVault("don't make me think")[0]?.id).toBe("dont-make-me-think");
  });
});

describe("from the vault", () => {
  it("lists every entry that names the rule, linking to its canonical page", () => {
    const named = rules.filter((rule) => vaultForRule(rule.id).length > 0);
    expect(named.length).toBeGreaterThan(0);
    for (const rule of named) {
      const html = renderToStaticMarkup(createElement(FromVault, { ruleId: rule.id }));
      for (const entry of vaultForRule(rule.id)) expect(html, `${rule.id} → ${entry.id}`).toContain(`href="${entryHref(entry).replace(/&/g, "&amp;")}"`);
      expect(html).toContain("data-vault-link");
    }
  });

  it("renders nothing for a rule no entry names", () => {
    const quiet = rules.find((rule) => !vaultEntries.some((entry) => entry.ruleIds?.includes(rule.id)));
    expect(renderToStaticMarkup(createElement(FromVault, { ruleId: quiet!.id }))).toBe("");
  });
});
