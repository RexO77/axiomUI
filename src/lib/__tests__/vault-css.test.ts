import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { PHONE_QUERY } from "@/lib/media";

/**
 * "A Vault card sits on the wall's grid" is a claim, so it is checked: the
 * Vault's gutters start, step at the sheet's 1280px width and narrow on
 * phones exactly as the wall's do, its frame is the wall's height, and its
 * press is the wall's press.
 */

const read = (file: string) => readFileSync(path.join(process.cwd(), file), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
const gallery = read("src/components/gallery/gallery.css");
const vault = read("src/components/vault/vault.css");

/** `@property --<prefix>-<name>` initial values, keyed by name. */
function initials(css: string, prefix: string): Record<string, string> {
  return Object.fromEntries(
    [...css.matchAll(new RegExp(`@property --${prefix}-([\\w-]+) \\{[^}]*initial-value: ([^;]+);`, "g"))].map((match) => [match[1], match[2].trim()]),
  );
}

/** The gutter values the first rule inside `opener` that sets `--<prefix>-pad` assigns, keyed by name. */
function gutters(css: string, opener: string, prefix: string): Record<string, string> {
  const start = css.indexOf(opener);
  expect(start, opener).toBeGreaterThanOrEqual(0);
  const at = css.indexOf(`--${prefix}-pad:`, start);
  const body = css.slice(css.lastIndexOf("{", at), css.indexOf("}", at));
  return Object.fromEntries([...body.matchAll(new RegExp(`--${prefix}-([\\w-]+): ([^;]+);`, "g"))].map((match) => [match[1], match[2].trim()]));
}

const custom = (css: string, prefix: string, name: string) => css.match(new RegExp(`--${prefix}-${name}: ([^;]+);`))?.[1];

describe("vault cards sit on the wall's grid", () => {
  it("declares the wall's gutters as its initial values", () => {
    const wall = initials(gallery, "gw");
    expect(Object.keys(wall).sort()).toEqual(["gap", "pad", "row-gap", "section-gap"]);
    expect(initials(vault, "vt")).toEqual(wall);
  });

  it("steps at the same 1280px sheet width, to the same values", () => {
    const step = "@container sheet (min-width: 1280px)";
    expect(gutters(vault, step, "vt")).toEqual(gutters(gallery, step, "gw"));
  });

  it("narrows to the wall's phone gutters on PHONE_QUERY", () => {
    const phone = `@media ${PHONE_QUERY}`;
    const wall = gutters(gallery, phone, "gw");
    expect(wall).toEqual({ pad: "16px", "row-gap": "24px" });
    expect(gutters(vault, phone, "vt")).toEqual(wall);
  });

  it("uses the wall's track, frame height and press", () => {
    const track = "repeat(auto-fill, minmax(min(256px, 100%), 1fr))";
    expect(gallery).toContain(`grid-template-columns: ${track}`);
    expect(vault).toContain(`grid-template-columns: ${track}`);
    expect(custom(vault, "vt", "frame-h")).toBe(custom(gallery, "gw", "frame-h"));
    const press = (css: string, selector: string) => css.match(new RegExp(`${selector.replace(".", "\\.")}:active \\{ scale: ([\\d.]+); \\}`))?.[1];
    expect(press(vault, ".vt-frame")).toBe(press(gallery, ".gw-frame"));
  });
});
