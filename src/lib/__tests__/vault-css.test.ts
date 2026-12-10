import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { PHONE_QUERY } from "@/lib/media";

/** Vault cards use a compact track with the gallery's gutters and press. */

const read = (file: string) => readFileSync(path.join(process.cwd(), file), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
const gallery = read("src/components/gallery/gallery.css");
const vault = read("src/components/vault/vault.css");

/** `@property --<prefix>-<name>` initial values, keyed by name. */
function initials(css: string, prefix: string): Record<string, string> {
  return Object.fromEntries(
    [...css.matchAll(new RegExp(`@property --${prefix}-([\\w-]+) \\{[^}]*initial-value: ([^;]+);`, "g"))].map((match) => [match[1], match[2].trim()]),
  );
}

/** The Vault has no sections between shelves of tiles, so it takes the wall's tile gutters only. */
const TILE_GUTTERS = ["gap", "pad", "row-gap"];
const tileGutters = (values: Record<string, string>) =>
  Object.fromEntries(Object.entries(values).filter(([name]) => TILE_GUTTERS.includes(name)));

/** The gutter values the first rule inside `opener` that sets `--<prefix>-pad` assigns, keyed by name. */
function gutters(css: string, opener: string, prefix: string): Record<string, string> {
  const start = css.indexOf(opener);
  expect(start, opener).toBeGreaterThanOrEqual(0);
  const at = css.indexOf(`--${prefix}-pad:`, start);
  const body = css.slice(css.lastIndexOf("{", at), css.indexOf("}", at));
  return Object.fromEntries([...body.matchAll(new RegExp(`--${prefix}-([\\w-]+): ([^;]+);`, "g"))].map((match) => [match[1], match[2].trim()]));
}

describe("vault cards sit on the wall's grid", () => {
  it("declares the wall's tile gutters as its initial values", () => {
    const wall = initials(gallery, "gw");
    expect(Object.keys(wall).sort()).toEqual(["gap", "pad", "row-gap", "section-gap"]);
    expect(initials(vault, "vt")).toEqual(tileGutters(wall));
  });

  it("steps at the same 1280px sheet width, to the same values", () => {
    const step = "@container sheet (min-width: 1280px)";
    expect(gutters(vault, step, "vt")).toEqual(tileGutters(gutters(gallery, step, "gw")));
  });

  it("narrows to the wall's phone gutters on PHONE_QUERY", () => {
    const phone = `@media ${PHONE_QUERY}`;
    const wall = gutters(gallery, phone, "gw");
    expect(wall).toEqual({ pad: "16px", "row-gap": "24px" });
    expect(gutters(vault, phone, "vt")).toEqual(wall);
  });

  it("uses a compact card track and the wall's press", () => {
    expect(vault).toContain("grid-template-columns: repeat(auto-fill, minmax(min(172px, 100%), 1fr))");
    const press = (css: string, selector: string) => css.match(new RegExp(`${selector.replace(".", "\\.")}:active \\{ scale: ([\\d.]+); \\}`))?.[1];
    expect(press(vault, ".vt-frame")).toBe(press(gallery, ".gw-frame"));
  });
});
