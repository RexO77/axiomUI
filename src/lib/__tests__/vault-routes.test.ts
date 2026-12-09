import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it, vi } from "vitest";

import { generateMetadata as entryMetadata, generateStaticParams as entryParams } from "@/app/(vault)/vault/[shelf]/[id]/page";
import { generateMetadata as shelfMetadata, generateStaticParams as shelfParams } from "@/app/(vault)/vault/[shelf]/page";
import { metadata as indexMetadata } from "@/app/(vault)/vault/page";
import { GET as llms } from "@/app/llms.txt/route";
import sitemap from "@/app/sitemap";
import { GET as vaultJson } from "@/app/vault.json/route";
import { phoneSheetKey } from "@/components/shell/phone-sheet";
import { bootAttributes } from "@/components/shell/boot-script";
import { vaultEntries, vaultShelves } from "@/data/vault";
import { galleryState, historyEntry, leaveRule, leaveWall, readAxiomState, ruleToRestore, saveScroll, stampLoad, wallToRestore } from "@/lib/navigation/history";
import { createRoutes } from "@/lib/navigation/routes";
import { absoluteUrl } from "@/lib/site";
import { VAULT_BASE, entryById, entryHref, lastModified, pageEntries, pagedEntries, shelfEntries, shelfHref } from "@/lib/vault";

/*
 * The Vault sits in its own route group, outside the catalog. These check
 * the seams: the catalog never reads a Vault URL, no Vault URL trips the
 * catalog's first-paint filter, every Vault page is in the sitemap with a
 * date from the data and names its own canonical URL, the wall's place
 * survives the trip, and the phone sheet keeps its keys.
 */

const ROOT = process.cwd();
const files = (dir: string): string[] =>
  readdirSync(path.join(ROOT, dir)).flatMap((name) => {
    const relative = `${dir}/${name}`;
    return statSync(path.join(ROOT, relative)).isDirectory() ? files(relative) : [relative];
  });

const vaultUrls = [VAULT_BASE, ...vaultShelves.map((shelf) => shelfHref(shelf)), ...vaultEntries.map(entryHref)];

describe("vault and the catalog's routes", () => {
  it("lives outside the catalog's route group, so CatalogApp never draws it", () => {
    expect(existsSync(path.join(ROOT, "src/app/(catalog)/vault"))).toBe(false);
    expect(files("src/app/(catalog)").some((file) => file.includes("/vault"))).toBe(false);
    expect(files("src/app/(vault)").filter((file) => file.endsWith("page.tsx")).length).toBe(3);
    // Were the catalog ever to read one, it would be the wall: never a rule, never a Vault view.
    expect(createRoutes("").parseLocation("/vault").view).toBe("gallery");
  });

  it("names no helper layout, page or route file that is not one", () => {
    const helpers = files("src/app/(vault)").filter((file) => /\/(?:layout|page|route)\.ts$/.test(file));
    expect(helpers).toEqual([]);
  });

  it("never uses the catalog's filter parameters, so the boot script never hides anything", () => {
    for (const url of vaultUrls) {
      const parsed = new URL(url, "https://example.com");
      expect(parsed.searchParams.has("q") || parsed.searchParams.has("collection"), url).toBe(false);
      expect(bootAttributes(null, null, parsed.search)["filter-pending"], url).toBeUndefined();
    }
    for (const file of files("src/components/vault")) {
      expect(readFileSync(path.join(ROOT, file), "utf8"), file).not.toMatch(/[?&](?:q|collection)=/);
    }
  });
});

describe("vault in the sitemap", () => {
  const map = sitemap();
  const byUrl = new Map(map.map((item) => [item.url, item]));

  it("lists the index, every shelf and every entry page, once", () => {
    expect(new Set(map.map((item) => item.url)).size).toBe(map.length);
    for (const { shelf } of shelfParams()) expect(byUrl.has(absoluteUrl(`${VAULT_BASE}/${shelf}`)), shelf).toBe(true);
    for (const { shelf, id } of entryParams()) expect(byUrl.has(absoluteUrl(`${VAULT_BASE}/${shelf}/${id}`)), id).toBe(true);
    expect(byUrl.has(absoluteUrl(VAULT_BASE))).toBe(true);
  });

  it("dates each page by the newest entry it shows, never today", () => {
    const date = (url: string) => new Date(byUrl.get(absoluteUrl(url))!.lastModified as Date).toISOString().slice(0, 10);
    expect(date(VAULT_BASE)).toBe(lastModified(vaultEntries));
    for (const shelf of vaultShelves) expect(date(shelfHref(shelf)), shelf.id).toBe(lastModified(shelfEntries(shelf)));
    for (const entry of pagedEntries) expect(date(entryHref(entry)), entry.id).toBe(lastModified(pageEntries(entry)));
  });
});

describe("vault metadata", () => {
  const canonical = (value: unknown) => String((value as { alternates?: { canonical?: unknown } }).alternates?.canonical ?? "");

  it("gives every Vault page its own canonical URL, never the homepage's", async () => {
    expect(canonical(indexMetadata)).toBe(absoluteUrl(VAULT_BASE));
    for (const { shelf } of shelfParams()) {
      const meta = await shelfMetadata({ params: Promise.resolve({ shelf }) });
      expect(canonical(meta), shelf).toBe(absoluteUrl(`${VAULT_BASE}/${shelf}`));
    }
    for (const { shelf, id } of entryParams()) {
      const meta = await entryMetadata({ params: Promise.resolve({ shelf, id }) });
      expect(canonical(meta), id).toBe(absoluteUrl(`${VAULT_BASE}/${shelf}/${id}`));
      expect(meta.description, id).toBe(entryById(id)?.why);
    }
  });

  it("serves an entry only at its kind shelf", async () => {
    const meta = await entryMetadata({ params: Promise.resolve({ shelf: "books", id: "benji-taylor" }) });
    expect(canonical(meta)).toBe("");
    expect(entryParams().some(({ id }) => entryById(id)?.kind === "work")).toBe(false);
  });

  it("keeps the rules' collection out of the root layout, on the catalog's own page", () => {
    expect(readFileSync(path.join(ROOT, "src/app/layout.tsx"), "utf8")).not.toContain("CollectionPage");
    expect(readFileSync(path.join(ROOT, "src/app/(catalog)/page.tsx"), "utf8")).toContain("CollectionPage");
  });
});

describe("vault for machines", () => {
  it("serves every entry and shelf as JSON, each with its canonical URL", async () => {
    const payload = await (await vaultJson()).json();
    expect(payload.count).toBe(vaultEntries.length);
    expect(payload.entries.map((entry: { id: string }) => entry.id)).toEqual(vaultEntries.map((entry) => entry.id));
    for (const entry of payload.entries) expect(entry.url).toBe(absoluteUrl(entryHref(entryById(entry.id)!)));
    expect(payload.shelves.map((shelf: { id: string }) => shelf.id)).toEqual(vaultShelves.map((shelf) => shelf.id));
  });

  it("lists every Vault page once in llms.txt, after the rules", async () => {
    const body = await (await llms()).text();
    const vault = body.slice(body.indexOf("## Vault"));
    expect(body.indexOf("## Vault")).toBeGreaterThan(body.indexOf("## Source categories"));
    for (const entry of pagedEntries) expect(vault.split(`(${absoluteUrl(entryHref(entry))})`).length - 1, entry.id).toBe(1);
    expect(vault).not.toContain("/rules/");
  });
});

describe("the wall's place across a trip to the Vault", () => {
  it("rides in the gallery entry, validated, and survives the load stamp", () => {
    const write = leaveWall(1234.6, "typo-3");
    expect(write.mode).toBe("replace");
    const entry = historyEntry(write.axiom);
    expect(entry.axiom).toEqual({ view: "gallery", depth: 0, scroll: null, wall: { top: 1235, tileId: "typo-3" } });
    expect(wallToRestore(entry)).toEqual({ top: 1235, tileId: "typo-3" });
    expect(stampLoad("gallery", entry).axiom).toEqual(entry.axiom);
    expect(stampLoad("gallery", { axiom: galleryState }).axiom).toEqual(galleryState);
  });

  it("is dropped from rule entries and from anything malformed", () => {
    expect(readAxiomState({ axiom: { view: "rule", depth: 1, scroll: null, wall: { top: 10 } } })).toEqual({ view: "rule", depth: 1, scroll: null });
    expect(wallToRestore({ axiom: { view: "gallery", depth: 0, scroll: null, wall: { top: "x" } } })).toBeNull();
    expect(wallToRestore({ axiom: { view: "gallery", depth: 0, scroll: null, wall: { top: -5, tileId: "" } } })).toEqual({ top: 0 });
    expect(leaveWall(10, null).axiom.wall).toEqual({ top: 10 });
  });
});

describe("a rule's place across a trip to the Vault", () => {
  const deep = { axiom: { view: "rule", depth: 3, scroll: { id: "typo-3", top: 40 } } };

  it("keeps the depth, takes the position at leaving, and survives the load stamp on the way back", () => {
    const write = leaveRule(deep, "typo-3", 812.4, 120.6);
    expect(write.mode).toBe("replace");
    const entry = historyEntry(write.axiom);
    expect(entry.axiom).toEqual({ view: "rule", depth: 3, scroll: { id: "typo-3", top: 812, panelTop: 121 }, away: true });
    expect(ruleToRestore(entry, "typo-3")).toEqual({ id: "typo-3", top: 812, panelTop: 121 });
    // The stamp on the way back keeps depth and scroll, and consumes the mark.
    expect(stampLoad("rule", entry).axiom).toEqual({ view: "rule", depth: 3, scroll: { id: "typo-3", top: 812, panelTop: 121 } });
  });

  it("still resets a real reload, and never restores another rule's position", () => {
    expect(stampLoad("rule", deep).axiom).toEqual({ view: "rule", depth: 0, scroll: null });
    const entry = historyEntry(leaveRule(deep, "typo-3", 500).axiom);
    expect(ruleToRestore(entry, "typo-4")).toBeNull();
    expect(ruleToRestore(deep, "typo-3")).toBeNull();
    // Reading on after the return writes an ordinary entry, without the mark.
    expect(readAxiomState({ axiom: saveScroll(entry, "typo-3", 600).axiom })?.away).toBeUndefined();
    // The mark belongs to rule entries only.
    expect(readAxiomState({ axiom: { view: "gallery", depth: 0, scroll: null, away: true } })).toEqual(galleryState);
  });
});

describe("the phone sheet's keys", () => {
  const row = () => ({ focus: vi.fn() });
  const sheet = (rows: ReturnType<typeof row>[]) =>
    ({ querySelectorAll: (selector: string) => (selector === ".phone-jump" ? rows : []) }) as unknown as HTMLElement;
  const event = (key: string, shiftKey = false) => ({ key, shiftKey, preventDefault: vi.fn(), stopPropagation: vi.fn() });

  it("closes on Esc and keeps the key to itself", () => {
    const onClose = vi.fn();
    const esc = event("Escape");
    phoneSheetKey(esc, sheet([]), onClose, null);
    expect(onClose).toHaveBeenCalledOnce();
    expect(esc.preventDefault).toHaveBeenCalledOnce();
    expect(esc.stopPropagation).toHaveBeenCalledOnce();
  });

  it.each([
    { key: "ArrowDown", from: 0, to: 1 },
    { key: "ArrowDown", from: 2, to: 0 },
    { key: "ArrowUp", from: 0, to: 2 },
    { key: "ArrowUp", from: 2, to: 1 },
  ])("$key from row $from wraps to row $to", ({ key, from, to }) => {
    const rows = [row(), row(), row()];
    const press = event(key);
    phoneSheetKey(press, sheet(rows), vi.fn(), rows[from] as unknown as Element);
    expect(press.preventDefault).toHaveBeenCalledOnce();
    rows.forEach((candidate, index) => expect(candidate.focus).toHaveBeenCalledTimes(index === to ? 1 : 0));
  });

  it("leaves the arrows alone when focus is not on a row", () => {
    const rows = [row(), row()];
    const press = event("ArrowDown");
    phoneSheetKey(press, sheet(rows), vi.fn(), null);
    expect(press.preventDefault).not.toHaveBeenCalled();
    rows.forEach((candidate) => expect(candidate.focus).not.toHaveBeenCalled());
  });

  it("hands Tab to the trap, which wraps inside the sheet", () => {
    const control = { tabIndex: 0, closest: () => null, getClientRects: () => [{}], focus: vi.fn() };
    const root = { querySelectorAll: () => [control] } as unknown as HTMLElement;
    vi.stubGlobal("document", { activeElement: control });
    const tab = event("Tab");
    phoneSheetKey(tab, root, vi.fn(), control as unknown as Element);
    expect(tab.preventDefault).toHaveBeenCalledOnce();
    expect(control.focus).toHaveBeenCalledOnce();
    vi.unstubAllGlobals();
  });
});
