import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { PhoneVaultRow } from "@/components/shell/phone-vault-row";
import { RailVaultRow } from "@/components/shell/rail-vault-row";
import { VaultMenu } from "@/components/vault/vault-menu";
import { VaultRail } from "@/components/vault/vault-rail";
import { VaultEntries, VaultHead, VaultShelfSection } from "@/components/vault/vault-shelf";
import { ruleSources } from "@/data/rule-sources";
import { ruleAliases, rules } from "@/data/ui-logic";
import { mediaFormats, vaultEntries, vaultKinds, vaultShelves, type VaultEntry, type VaultLink, type VaultName } from "@/data/vault";
import {
  INDEX_LIMIT,
  INDEX_PREVIEW,
  entryHref,
  entryKindLabel,
  entryShelfId,
  isKindShelf,
  lastModified,
  pagedEntries,
  rulesInformedBy,
  shelfEntries,
  vaultCount,
  vaultForRule,
  worksOf,
} from "@/lib/vault";

/*
 * The Vault's claims, checked. Ids and cross-references resolve, every rule
 * it names exists, links are clean, prose keeps the house style, dates are
 * real, and every count the UI shows is computed from the data. The rule
 * sources cross-check runs here, on the server side of the import graph.
 */

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const byId = new Map(vaultEntries.map((entry) => [entry.id, entry]));
const ruleIds = new Set(rules.map((rule) => rule.id));
const today = new Date().toISOString().slice(0, 10);
const slugs = (names: readonly VaultName[]) => names.filter((name): name is string => typeof name === "string");

/** Every link an entry shows: its own, and a show's standout episodes. */
const linksOf = (entry: VaultEntry): readonly VaultLink[] => (entry.kind === "media" ? [...entry.links, ...entry.episodes] : entry.links);

describe("vault identity and references", () => {
  it("gives every entry a unique slug id and a known kind", () => {
    const seen = new Set<string>();
    for (const entry of vaultEntries) {
      expect(entry.id, entry.id).toMatch(SLUG);
      expect(seen.has(entry.id), `duplicate id ${entry.id}`).toBe(false);
      seen.add(entry.id);
      expect(vaultKinds).toContain(entry.kind);
      if (entry.kind === "media") expect(mediaFormats).toContain(entry.format);
    }
  });

  it("resolves workIds, makers, authors, hosts and curated ids to entries of the right kind", () => {
    const problems: string[] = [];
    const want = (from: string, id: string, kind: VaultEntry["kind"] | "any") => {
      const target = byId.get(id);
      if (!target || (kind !== "any" && target.kind !== kind)) problems.push(`${from} → ${id} (${kind})`);
    };
    for (const entry of vaultEntries) {
      if (entry.kind === "person") entry.workIds.forEach((id) => want(entry.id, id, "work"));
      if (entry.kind === "work") slugs(entry.by).forEach((id) => want(entry.id, id, "person"));
      if (entry.kind === "book") slugs(entry.authors).forEach((id) => want(entry.id, id, "person"));
      if (entry.kind === "media") slugs(entry.host).forEach((id) => want(entry.id, id, "person"));
    }
    for (const shelf of vaultShelves) if ("ids" in shelf.source) shelf.source.ids.forEach((id) => want(shelf.id, id, "any"));
    expect(problems).toEqual([]);
  });

  it("lists every work under exactly the person who made it, and every curated maker lists it", () => {
    const listed = new Map<string, string[]>();
    for (const entry of vaultEntries) if (entry.kind === "person") entry.workIds.forEach((id) => listed.set(id, [...(listed.get(id) ?? []), entry.id]));
    for (const entry of vaultEntries) {
      if (entry.kind !== "work") continue;
      const makers = slugs(entry.by);
      expect(makers.length, `${entry.id} names no curated maker, so its card has no page to open`).toBeGreaterThan(0);
      expect(listed.get(entry.id)?.sort(), entry.id).toEqual(makers.sort());
    }
  });

  it("has every kind shelf, holding every entry of its kind and format", () => {
    for (const kind of vaultKinds) {
      const formats = kind === "media" ? mediaFormats : [null];
      for (const format of formats) {
        const shelf = vaultShelves.find((candidate) => "kind" in candidate.source && candidate.source.kind === kind && (format === null || ("format" in candidate.source && candidate.source.format === format)));
        expect(shelf, `${kind} ${format ?? ""}`).toBeDefined();
        const expected = vaultEntries.filter((entry) => entry.kind === kind && (format === null || (entry.kind === "media" && entry.format === format)));
        expect(shelfEntries(shelf!).map((entry) => entry.id).sort()).toEqual(expected.map((entry) => entry.id).sort());
      }
    }
  });

  it("keeps the shelf order the owner set, with no empty shelf and no shelf id that is also an entry id under it", () => {
    expect(vaultShelves.map((shelf) => shelf.id)).toEqual(["start", "people", "work", "books", "channels", "podcasts", "newsletters"]);
    for (const shelf of vaultShelves) {
      expect(shelf.id).toMatch(SLUG);
      expect(shelfEntries(shelf).length, shelf.id).toBeGreaterThan(0);
      expect(shelfEntries(shelf).some((entry) => entry.id === shelf.id), shelf.id).toBe(false);
    }
  });

  it("gives every entry one canonical URL, under its kind shelf, and a work its maker's page at its own row", () => {
    const urls = new Set<string>();
    for (const entry of vaultEntries) {
      const href = entryHref(entry);
      expect(urls.has(href), href).toBe(false);
      urls.add(href);
      if (entry.kind === "work") {
        const maker = slugs(entry.by).find((id) => byId.get(id)?.kind === "person");
        expect(href).toBe(`/vault/people/${maker}#${entry.id}`);
      } else {
        expect(href).toBe(`/vault/${entryShelfId(entry)}/${entry.id}`);
      }
    }
    expect(pagedEntries.every((entry) => entry.kind !== "work")).toBe(true);
  });
});

describe("vault and the rules", () => {
  it("names only existing rule ids, never an alias", () => {
    const problems: string[] = [];
    for (const entry of vaultEntries) {
      for (const id of entry.ruleIds ?? []) {
        if (id in ruleAliases) problems.push(`${entry.id}: ${id} is an alias of ${ruleAliases[id]}`);
        else if (!ruleIds.has(id)) problems.push(`${entry.id}: ${id} is not a rule`);
      }
    }
    expect(problems).toEqual([]);
  });

  it("derives both directions from ruleIds", () => {
    for (const entry of vaultEntries) {
      for (const id of entry.ruleIds ?? []) expect(vaultForRule(id), `${entry.id} → ${id}`).toContain(entry);
    }
    const emil = byId.get("emil-kowalski")!;
    const informed = rulesInformedBy(emil).map((rule) => rule.id);
    if (emil.kind === "person") for (const work of worksOf(emil)) for (const id of work.ruleIds ?? []) expect(informed).toContain(id);
  });

  it("names every rule that cites a page the Vault links to", () => {
    const key = (href: string) => {
      const url = new URL(href);
      return `${url.origin.replace("://www.", "://")}${url.pathname}`.replace(/\/$/, "").toLowerCase();
    };
    const citers = new Map<string, Set<string>>();
    for (const [ruleId, sources] of Object.entries(ruleSources)) {
      for (const source of sources) {
        const k = key(source.href);
        citers.set(k, (citers.get(k) ?? new Set()).add(ruleId));
      }
    }
    const missing: string[] = [];
    for (const entry of vaultEntries) {
      for (const link of linksOf(entry)) {
        for (const ruleId of citers.get(key(link.href)) ?? []) {
          if (!entry.ruleIds?.includes(ruleId)) missing.push(`${entry.id} links ${link.href}, which ${ruleId} cites`);
        }
      }
    }
    expect(missing).toEqual([]);
  });
});

describe("vault links", () => {
  it("are https, untracked and unique within an entry, with the primary link first", () => {
    const problems: string[] = [];
    for (const entry of vaultEntries) {
      expect(entry.links.length, entry.id).toBeGreaterThan(0);
      const seen = new Set<string>();
      for (const link of linksOf(entry)) {
        const url = new URL(link.href);
        if (url.protocol !== "https:") problems.push(`${entry.id}: ${link.href} is not https`);
        if ([...url.searchParams.keys()].some((name) => /^(?:utm_|ref$|ref_|fbclid$|gclid$|mc_|igshid$)/i.test(name))) problems.push(`${entry.id}: ${link.href} carries tracking`);
        if (/[?&]tag=|amzn\.to|amazon\./i.test(link.href)) problems.push(`${entry.id}: ${link.href} is a retailer or affiliate link`);
        if (seen.has(link.href)) problems.push(`${entry.id}: ${link.href} twice`);
        seen.add(link.href);
        if (!link.label.trim()) problems.push(`${entry.id}: a link without a label`);
      }
    }
    expect(problems).toEqual([]);
  });

  it("never links the domains the research found compromised or parked", () => {
    const banned = ["microinteractions.com", "erikahall.com", "uxdesignweekly.com"];
    for (const entry of vaultEntries) for (const link of linksOf(entry)) for (const host of banned) expect(link.href, entry.id).not.toContain(host);
  });
});

describe("vault images", () => {
  /** The pixel size from a PNG's IHDR or a WebP's VP8, VP8L or VP8X header. No dependency. */
  function imageSize(file: Buffer): { width: number; height: number } | null {
    if (file.subarray(1, 4).toString("latin1") === "PNG") return { width: file.readUInt32BE(16), height: file.readUInt32BE(20) };
    if (file.subarray(0, 4).toString("latin1") !== "RIFF" || file.subarray(8, 12).toString("latin1") !== "WEBP") return null;
    const chunk = file.subarray(12, 16).toString("latin1");
    if (chunk === "VP8 ") return { width: file.readUInt16LE(26) & 0x3fff, height: file.readUInt16LE(28) & 0x3fff };
    if (chunk === "VP8L") {
      const bits = file.readUInt32LE(21);
      return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
    }
    if (chunk === "VP8X") return { width: file.readUIntLE(24, 3) + 1, height: file.readUIntLE(27, 3) + 1 };
    return null;
  }

  it("reads the size headers it relies on", () => {
    const png = Buffer.alloc(24);
    png.write("\x89PNG", 0, "latin1");
    png.writeUInt32BE(640, 16);
    png.writeUInt32BE(400, 20);
    expect(imageSize(png)).toEqual({ width: 640, height: 400 });
  });

  it("are local files whose real size, alt text and credit match the data", () => {
    for (const entry of vaultEntries) {
      if (!entry.image) continue;
      const file = path.join(process.cwd(), "public", entry.image.src);
      expect(existsSync(file), entry.image.src).toBe(true);
      expect(imageSize(readFileSync(file)), entry.image.src).toEqual({ width: entry.image.width, height: entry.image.height });
      expect(entry.image.alt.trim(), entry.id).not.toBe("");
      expect(entry.image.alt.trim().toLowerCase(), entry.id).not.toBe(entry.title.toLowerCase());
      expect(entry.image.credit.trim(), entry.id).not.toBe("");
    }
  });
});

describe("vault prose (house style)", () => {
  const HYPE = /\b(?:amazing|incredible|awesome|stunning|game[- ]chang\w*|must[- ]read|ultimate|legendary|iconic|revolutionary|mind[- ]blowing|world[- ]class|best[- ]in[- ]class|definitive|essential|masterpiece|groundbreaking|unmissable)\b/i;
  const terminatorOnce = /^[^]*[^.!?…][.!?…]["”’)]?$/;

  it("writes a why of 60–160 characters, ending in one terminator", () => {
    const problems = vaultEntries.flatMap((entry) => {
      const why = entry.why.trim();
      const out: string[] = [];
      if (why.length < 60 || why.length > 160) out.push(`${entry.id}: why is ${why.length} characters`);
      if (!terminatorOnce.test(why)) out.push(`${entry.id}: why must end in one terminator`);
      return out;
    });
    expect(problems).toEqual([]);
  });

  it("writes a take of 3–12 words", () => {
    const problems = vaultEntries
      .map((entry) => [entry.id, entry.take.trim().split(/\s+/).length] as const)
      .filter(([, words]) => words < 3 || words > 12)
      .map(([id, words]) => `${id}: take is ${words} words`);
    expect(problems).toEqual([]);
  });

  it("uses ’ rather than a straight apostrophe, “gray” rather than “grey”, and no hype", () => {
    const problems: string[] = [];
    for (const entry of vaultEntries) {
      const texts = [entry.title, entry.why, entry.take, ...(entry.kind === "person" ? [entry.role] : []), ...linksOf(entry).map((link) => link.label)];
      for (const text of texts) {
        if (text.includes("'")) problems.push(`${entry.id}: straight apostrophe in "${text}"`);
        if (/grey/i.test(text)) problems.push(`${entry.id}: "grey" in "${text}"`);
        if (HYPE.test(text)) problems.push(`${entry.id}: hype word in "${text}"`);
      }
    }
    for (const shelf of vaultShelves) for (const text of [shelf.title, shelf.blurb]) if (text.includes("'") || /grey/i.test(text)) problems.push(`${shelf.id}: "${text}"`);
    expect(problems).toEqual([]);
  });
});

describe("vault dates and books", () => {
  const real = (date: string) => /^\d{4}-\d{2}-\d{2}$/.test(date) && new Date(`${date}T00:00:00Z`).toISOString().slice(0, 10) === date;

  it("dates every entry with a real day, never in the future, and updated on or after added", () => {
    for (const entry of vaultEntries) {
      expect(real(entry.added), `${entry.id} added`).toBe(true);
      expect(entry.added <= today, `${entry.id} added in the future`).toBe(true);
      if (entry.updated) {
        expect(real(entry.updated), `${entry.id} updated`).toBe(true);
        expect(entry.updated <= today && entry.updated >= entry.added, `${entry.id} updated`).toBe(true);
      }
    }
  });

  it("keeps every year between 1450 and this year", () => {
    const year = new Date().getFullYear();
    for (const entry of vaultEntries) {
      const value = entry.kind === "book" || entry.kind === "work" ? entry.year : undefined;
      if (value === undefined) continue;
      expect(Number.isInteger(value) && value >= 1450 && value <= year, `${entry.id}: ${value}`).toBe(true);
    }
  });

  it("gives every ISBN-13 a valid checksum", () => {
    for (const entry of vaultEntries) {
      if (entry.kind !== "book" || !entry.isbn13) continue;
      expect(entry.isbn13, entry.id).toMatch(/^97[89]\d{10}$/);
      const digits = [...entry.isbn13].map(Number);
      const sum = digits.slice(0, 12).reduce((total, digit, index) => total + digit * (index % 2 ? 3 : 1), 0);
      expect((10 - (sum % 10)) % 10, entry.id).toBe(digits[12]);
    }
  });

  it("dates each page by the newest entry it shows, from the data", () => {
    expect(lastModified([])).toBe("0000-00-00");
    expect(lastModified([{ ...vaultEntries[0], added: "2026-01-01", updated: "2026-02-03" }, { ...vaultEntries[1], added: "2026-01-05" }])).toBe("2026-02-03");
  });
});

describe("vault shelves as type", () => {
  const books = vaultShelves.find((shelf) => shelf.id === "books")!;
  const entries = shelfEntries(books).slice(0, 3);

  it("sets entries without an image as lines of type, never empty frames", () => {
    const html = renderToStaticMarkup(createElement(VaultEntries, { shelf: books, entries }));
    expect(html).toContain('data-list=""');
    expect(html).not.toContain("vt-frame");
    for (const entry of entries) expect(html).toContain(`>${entry.take}<`);
  });

  it("gives the wall's card to a shelf once an entry has an image", () => {
    const image = { src: "/vault/cover.webp", width: 600, height: 900, alt: "A cover", credit: "Its publisher" } as const;
    const html = renderToStaticMarkup(createElement(VaultEntries, { shelf: books, entries: [{ ...entries[0], image }, ...entries.slice(1)] }));
    expect((html.match(/class="vt-card"/g) ?? []).length).toBe(entries.length);
  });
});

describe("vault counts on screen", () => {
  const numbers = (html: string) => [...html.matchAll(/data-count="">(\d+)/g)].map((match) => Number(match[1]));

  it("counts every entry once, works included", () => {
    expect(vaultCount).toBe(vaultEntries.length);
  });

  it("shows the computed count on the rail row, the phone row and the page head", () => {
    expect(renderToStaticMarkup(createElement(RailVaultRow, { expanded: true, current: false }))).toContain(`<span class="rail-count">${vaultCount}</span>`);
    expect(renderToStaticMarkup(createElement(PhoneVaultRow))).toContain(`<span class="phone-jump-count">${vaultCount}</span>`);
    expect(renderToStaticMarkup(createElement(VaultHead, { title: "Vault", count: vaultCount, intro: "" }))).toContain(`>${vaultCount} entries<`);
  });

  it("shows each shelf's own count in its section head, the rail and the phone menu", () => {
    for (const shelf of vaultShelves) {
      const entries = shelfEntries(shelf);
      const html = renderToStaticMarkup(createElement(VaultShelfSection, { shelf, entries }));
      expect(numbers(html)[0], shelf.id).toBe(entries.length);
      const rows = (html.match(/class="vt-row vt-item"/g) ?? []).length;
      expect(rows, shelf.id).toBe(entries.length > INDEX_LIMIT ? INDEX_PREVIEW : entries.length);
      if (entries.length > INDEX_LIMIT) expect(html).toContain(`See all ${entries.length}`);
      // Only mixed shelves name each entry's kind.
      expect(html.includes(`>${entryKindLabel(entries[0])} · `), shelf.id).toBe(!isKindShelf(shelf));
    }
    const shelfCounts = vaultShelves.map((shelf) => shelfEntries(shelf).length);
    expect(numbers(renderToStaticMarkup(createElement(VaultRail, { open: true, currentShelf: null, exact: false })))).toEqual(shelfCounts);
    const menu = renderToStaticMarkup(createElement(VaultMenu, { session: { isOpen: () => true, returnTo: () => null }, currentShelf: null, onIndex: true, onClose: () => {}, onNavigate: () => {}, foot: null }));
    expect(numbers(menu)).toEqual([vaultCount, ...shelfCounts]);
  });
});
