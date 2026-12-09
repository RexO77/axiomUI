import { vaultShelves } from "../src/data/vault";
import { VAULT_BASE, entryHref, shelfEntries, vaultCount } from "../src/lib/vault";
import { awaitInteractive, awaitUrl, currentLocation, expect, openCatalog, railIds, ruleUrl, sel, test, tileId, wallUrl } from "./helpers";

/*
 * The Vault, beside the catalog in its own route group. The release blocker
 * is the Back/Forward matrix across that boundary: the catalog's history
 * machinery is never told about the Vault, so every case is checked here.
 * Then the rail, the phone, the keyboard, preferences and no-script.
 */

const SHELF = "books";
const BOOK = shelfEntries(vaultShelves.find((shelf) => shelf.id === SHELF)!)[0];
const vaultRow = ".shell-rail .rail-vault-row";
const wallTop = (page: import("@playwright/test").Page) => page.locator(sel.wallLayer).evaluate((layer) => layer.scrollTop);

async function awaitVault(page: import("@playwright/test").Page, url = VAULT_BASE) {
  await awaitUrl(page, url);
  await expect(page.locator(".shell[data-view='vault']")).toBeVisible();
}

test.describe("Back and Forward across the Vault", () => {
  test("wall → Vault row → Back lands on the wall at the same scroll, with the same tile focused", async ({ page }) => {
    await openCatalog(page, wallUrl());
    const id = railIds[40];
    await page.locator(sel.tile(id)).scrollIntoViewIfNeeded();
    await page.locator(sel.tile(id)).focus();
    const top = await wallTop(page);
    expect(top).toBeGreaterThan(1000);
    await page.locator(vaultRow).click();
    await awaitVault(page);
    await page.goBack();
    await awaitUrl(page, wallUrl());
    await expect(page.locator(sel.wall)).toBeVisible();
    await expect.poll(() => wallTop(page)).toBe(top);
    await expect(page.locator(sel.tile(id))).toBeFocused();
    // Forward and Back again: the entry kept its place.
    await page.goForward();
    await awaitVault(page);
    await page.goBack();
    await awaitUrl(page, wallUrl());
    await expect.poll(() => wallTop(page)).toBe(top);
  });

  test("wall → rule → Vault row → Back → Back lands on the rule, then the wall at that rule's tile", async ({ page }) => {
    await openCatalog(page, wallUrl());
    const id = railIds[20];
    await page.locator(sel.tile(id)).click();
    await awaitUrl(page, ruleUrl(id));
    await expect(page.locator(sel.ruleTitle)).toBeVisible();
    await page.locator(vaultRow).click();
    await awaitVault(page);
    await page.goBack();
    await awaitUrl(page, ruleUrl(id));
    await expect(page.locator(sel.ruleTitle)).toHaveText(new RegExp(".+"));
    await expect(page.locator(".shell")).toHaveAttribute("data-view", "rule");
    await page.goBack();
    await expect.poll(() => currentLocation(page)).toMatch(/^\/(?:#.*)?$/);
    await expect(page.locator(".shell")).toHaveAttribute("data-view", "gallery");
    await expect(page.locator(sel.tile(id))).toBeInViewport();
  });

  test("wall → a scrolled rule → Vault row → Back keeps the rule's place, and Esc still goes back to the wall", async ({ page }) => {
    // Narrow enough that the rule reads in the sheet rather than a docked panel, so the sheet scrolls.
    await page.setViewportSize({ width: 900, height: 600 });
    await openCatalog(page, wallUrl());
    const id = railIds[20];
    await page.locator(sel.tile(id)).click();
    await awaitUrl(page, ruleUrl(id));
    await expect(page.locator(sel.ruleTitle)).toBeVisible();
    const sheet = page.locator(sel.sheet);
    await sheet.evaluate((el) => { el.scrollTop = 600; el.dispatchEvent(new Event("scroll")); });
    const before = await sheet.evaluate((el) => el.scrollTop);
    expect(before).toBeGreaterThan(200);
    await page.locator(vaultRow).click();
    await awaitVault(page);
    await page.goBack();
    await awaitUrl(page, ruleUrl(id));
    await expect(page.locator(".shell")).toHaveAttribute("data-view", "rule");
    await expect.poll(() => sheet.evaluate((el) => el.scrollTop)).toBe(before);
    // The rule entry kept its depth, so Esc goes back to the wall entry below instead of replacing the rule.
    await page.keyboard.press("Escape");
    await expect(page.locator(".shell")).toHaveAttribute("data-view", "gallery");
    await page.goForward();
    await awaitUrl(page, ruleUrl(id));
  });

  test("Back on a directly opened entry leads to its shelf in the Vault", async ({ page }) => {
    await page.goto(entryHref(BOOK));
    await awaitVault(page, entryHref(BOOK));
    await page.getByRole("link", { name: "Back", exact: true }).click();
    await awaitVault(page, VAULT_BASE + "#books");
    await expect(page.locator("#books-heading")).toBeInViewport();
  });

  test("Back on a directly opened work returns to Work", async ({ page }) => {
    await page.goto("/vault/people/rauno-freiberg#invisible-details-of-interaction-design");
    await page.getByRole("link", { name: "Back", exact: true }).click();
    await awaitVault(page, VAULT_BASE + "#work");
    await expect(page.locator("#work-heading")).toBeInViewport();
  });

  test("Back restores keyboard focus to the same card on its originating shelf", async ({ page }) => {
    await page.goto(VAULT_BASE + "#start");
    const link = page.locator("#start a[data-entry]").first();
    await link.focus();
    await link.press("Enter");
    const back = page.getByRole("link", { name: "Back", exact: true });
    await back.focus();
    await back.press("Enter");
    await expect(link).toBeFocused();
  });

  test("separate visits to the same Vault shelf retain separate positions", async ({ page }) => {
    await page.goto(VAULT_BASE);
    const books = page.locator("#track-books");
    const first = books.locator(".vt-card").first();
    await first.click();
    await page.locator(vaultRow).click();
    const last = books.locator(".vt-card").last();
    await last.scrollIntoViewIfNeeded();
    const offset = await books.evaluate((el) => el.scrollLeft);
    expect(offset).toBeGreaterThan(0);
    await last.click();
    await page.getByRole("link", { name: "Back", exact: true }).click();
    await expect.poll(() => books.evaluate((el) => el.scrollLeft)).toBe(offset);
    await page.goBack();
    await expect(page.locator("[data-entry-title]")).toBeVisible();
    await page.goBack();
    await expect.poll(() => books.evaluate((el) => el.scrollLeft)).toBe(0);
    await expect(first).toBeFocused();
  });

  test("narrow shelf grids align image and text-only previews within each row", async ({ page }) => {
    for (const width of [320, 360]) {
      await page.setViewportSize({ width, height: 780 });
      for (const shelf of ["start", "work", "newsletters"]) {
        await page.goto(`${VAULT_BASE}/${shelf}`);
        const heights = await page.locator(".vt-grid .vt-frame").evaluateAll((frames) =>
          frames.map((frame) => Math.round(frame.getBoundingClientRect().height)));
        expect(new Set(heights).size, `${shelf} at ${width}px`).toBe(1);
      }
    }
  });

  test("mixed shelf previews, titles and credits stay aligned", async ({ page }) => {
    await page.goto(VAULT_BASE + "#start");
    const cards = page.locator("#start .vt-card");
    await expect(cards.first()).toBeVisible();
    for (const width of [1440, 390]) {
      await page.setViewportSize({ width, height: 844 });
      for (const selector of [".vt-frame", ".vt-title", ".vt-meta"]) {
        const positions = await cards.locator(selector).evaluateAll((elements) => elements.map((el) => {
          const { top, bottom } = el.getBoundingClientRect();
          return [Math.round(top), Math.round(bottom)].join(",");
        }));
        expect(new Set(positions).size, `${width}px ${selector}`).toBe(1);
      }
    }
  });

  test("a direct load of an entry → logo lands on the wall, and Back returns to the entry", async ({ page }) => {
    const url = entryHref(BOOK);
    await page.goto(url);
    await awaitVault(page, url);
    await page.locator(".shell-rail .rail-home").click();
    await awaitUrl(page, wallUrl());
    await expect(page.locator(sel.wall)).toBeVisible();
    await awaitInteractive(page);
    await page.goBack();
    await awaitVault(page, url);
    await expect(page.locator("[data-entry-title]")).toHaveText(BOOK.title);
  });

  test("Vault → palette → a rule → Back returns to the Vault", async ({ page }) => {
    await page.goto(VAULT_BASE);
    await awaitVault(page);
    await page.keyboard.press("ControlOrMeta+k");
    const palette = page.getByRole("combobox");
    await expect(palette).toBeFocused();
    await palette.fill("line height");
    await page.keyboard.press("Enter");
    await expect.poll(() => currentLocation(page)).toMatch(/^\/rules\//);
    await expect(page.locator(sel.ruleTitle)).toBeVisible();
    await page.goBack();
    await awaitVault(page);
  });

  test("a scrolled shelf → palette → a rule → Back puts the shelf back where it was", async ({ page }) => {
    const shelfUrl = `${VAULT_BASE}/work`;
    await page.goto(shelfUrl);
    await awaitVault(page, shelfUrl);
    const sheet = page.locator(sel.sheet);
    await sheet.evaluate((el) => { el.scrollTop = 900; el.dispatchEvent(new Event("scroll")); });
    const before = await sheet.evaluate((el) => el.scrollTop);
    expect(before).toBeGreaterThan(400);
    await page.keyboard.press("ControlOrMeta+k");
    const palette = page.getByRole("combobox");
    await expect(palette).toBeFocused();
    await palette.fill("line height");
    await page.keyboard.press("Enter");
    await expect.poll(() => currentLocation(page)).toMatch(/^\/rules\//);
    await expect(page.locator(sel.ruleTitle)).toBeVisible();
    await page.goBack();
    await awaitVault(page, shelfUrl);
    await expect.poll(() => sheet.evaluate((el) => el.scrollTop)).toBe(before);
  });
});

test.describe("the Vault from the catalog", () => {
  test("the palette's last group is the Vault, never the best match, and a Vault row opens its page", async ({ page }) => {
    await openCatalog(page, wallUrl());
    await page.keyboard.press("ControlOrMeta+k");
    await page.getByRole("combobox").fill("toast");
    const groups = page.locator(".palette-list [role='group'] .palette-group");
    await expect(groups.last()).toHaveText("Vault");
    await expect(groups.first()).not.toHaveText("Vault");
    await expect(page.locator(".palette-option").first()).not.toContainText("Building a Toast Component");
    await page.locator(".palette-option", { hasText: "Building a Toast Component" }).click();
    await awaitUrl(page, "/vault/people/emil-kowalski#building-a-toast-component");
    await expect(page.locator("#building-a-toast-component")).toBeInViewport();
    await page.goBack();
    await awaitUrl(page, wallUrl());
  });

  test("a rule's From the Vault opens the entry, and Back returns to the rule", async ({ page }) => {
    await openCatalog(page, ruleUrl("motion-1"));
    const link = page.locator("[data-vault-entry='you-dont-need-animations']").first();
    await link.scrollIntoViewIfNeeded();
    await link.click();
    await awaitUrl(page, "/vault/people/emil-kowalski#you-dont-need-animations");
    await page.goBack();
    await awaitUrl(page, ruleUrl("motion-1"));
    await expect(page.locator(sel.ruleTitle)).toBeVisible();
  });
});

test.describe("the rail on the Vault", () => {
  test("one Vault activation opens all three independent shelves", async ({ page }) => {
    await openCatalog(page, ruleUrl(railIds[20]));
    await page.locator(vaultRow).focus();
    await page.keyboard.press("Enter");
    await awaitVault(page);
    expect(await page.locator(".vt-shelf-head h2").allTextContents()).toEqual(vaultShelves.map((shelf) => shelf.title));
    for (const id of ["books", "people", "podcasts"]) {
      const track = page.locator(`#track-${id}`);
      await expect(track).toHaveJSProperty("scrollLeft", 0);
      await page.getByRole("button", { name: `Scroll ${id} right`, exact: false }).click();
      await expect.poll(() => track.evaluate((el) => el.scrollLeft)).toBeGreaterThan(0);
      const last = track.locator(".vt-card").last();
      await last.scrollIntoViewIfNeeded();
      await expect(last).toBeInViewport();
    }
    await expect(page.locator(".rail-region .strip-col")).toBeVisible();
  });

  test("the Vault row is current, and the end of the wall leads there too", async ({ page }) => {
    await page.goto(VAULT_BASE);
    await awaitVault(page);
    await expect(page.locator(vaultRow)).toHaveAttribute("aria-current", "page");

    await openCatalog(page, wallUrl());
    await page.locator(sel.wallLayer).evaluate((layer) => layer.scrollTo({ top: layer.scrollHeight }));
    await page.getByRole("link", { name: "Open the Vault" }).click();
    await awaitVault(page);
  });

  test("[ collapses and expands the rail on the Vault with the same move", async ({ page }) => {
    await page.goto(VAULT_BASE);
    await awaitVault(page);
    const open = () => page.locator(".shell").evaluate((shell) => shell.hasAttribute("data-open"));
    const before = await open();
    await page.locator(".vt-shelf-head").first().click({ position: { x: 120, y: 10 } });
    await page.keyboard.press("[");
    await expect.poll(open).toBe(!before);
    await page.keyboard.press("[");
    await expect.poll(open).toBe(before);
  });

  test("the strip still fits at 1280 × 700, clear of the four bottom rows", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 700 });
    await openCatalog(page, wallUrl());
    await expect(page.locator(".strip-col")).toHaveAttribute("data-ready", "");
    const boxes = await page.evaluate(() => {
      const box = (selector: string) => document.querySelector(selector)!.getBoundingClientRect();
      return { region: box(".shell-rail .rail-region"), column: box(".strip-col"), vault: box(".shell-rail .rail-vault-row") };
    });
    expect(boxes.column.top).toBeGreaterThanOrEqual(boxes.region.top);
    expect(boxes.column.bottom).toBeLessThanOrEqual(boxes.region.bottom + 0.5);
    expect(boxes.region.bottom).toBeLessThanOrEqual(boxes.vault.top - 4);
    // At this height the column was already steady before the Vault row (a 2.12px rest pitch, under 2.2):
    // it scrolls inside its region rather than overflowing it.
    expect(await page.locator(".strip-col").evaluate((column) => column.scrollHeight >= column.clientHeight)).toBe(true);
  });
});

for (const [width, height] of [[390, 844], [360, 780], [430, 932]] as const) {
  test.describe(`the Vault on a ${width}px phone`, () => {
    test.use({ viewport: { width, height }, hasTouch: true });

    test("one tap on Vault in the rules menu opens the shelves", async ({ page }) => {
      await openCatalog(page, wallUrl());
      await page.getByRole("link", { name: /open rules menu$/ }).click();
      const menu = page.getByRole("dialog");
      await expect(menu.getByText(String(vaultCount), { exact: true })).toHaveCount(0);
      await menu.getByRole("link", { name: "Vault", exact: true }).click();
      await awaitVault(page);
      await expect(page.locator("#books-heading")).toBeInViewport();
    });

    test("the Vault menu opens and closes, and focus returns to its opener", async ({ page }) => {
      await page.goto(VAULT_BASE);
      await awaitVault(page);
      const opener = page.getByRole("link", { name: /open Vault menu$/ });
      await opener.click();
      await expect(page.getByRole("dialog", { name: "Vault menu" })).toBeVisible();
      await page.keyboard.press("Escape");
      await expect(page.getByRole("dialog", { name: "Vault menu" })).toHaveCount(0);
      await expect(opener).toBeFocused();
    });

    test("a shelf link on the index lands its heading below the phone bar", async ({ page }) => {
      await page.goto(`${VAULT_BASE}#${SHELF}`);
      await awaitVault(page, `${VAULT_BASE}#${SHELF}`);
      const bar = await page.locator(".phone-bar").evaluate((el) => el.getBoundingClientRect().bottom);
      await expect.poll(() => page.locator(`#${SHELF}`).evaluate((el) => el.getBoundingClientRect().top)).toBeGreaterThanOrEqual(bar);
      await expect(page.locator(`#${SHELF} h2`)).toBeInViewport();
    });

    test("the bookshelf scrolls through the last cover without widening the sheet", async ({ page }) => {
      await page.goto(`${VAULT_BASE}/${SHELF}`);
      await awaitVault(page, `${VAULT_BASE}/${SHELF}`);
      const books = page.locator('[data-shelf-track="books"]');
      const last = books.locator(".vt-card").last();
      await last.scrollIntoViewIfNeeded();
      const offset = await books.evaluate((el) => el.scrollLeft);
      expect(offset).toBeGreaterThan(0);
      await expect(last.locator("img")).toBeInViewport();
      await last.click();
      await expect(page.locator("[data-entry-title]")).toHaveText(shelfEntries(vaultShelves.find((shelf) => shelf.id === SHELF)!).at(-1)!.title);
      await page.getByRole("link", { name: "Back", exact: true }).click();
      await expect.poll(() => books.evaluate((el) => el.scrollLeft)).toBe(offset);
      for (const url of [VAULT_BASE, `${VAULT_BASE}/${SHELF}`, entryHref(BOOK), "/vault/people/benji-taylor"]) {
        await page.goto(url);
        const overflow = await page.locator(sel.sheet).evaluate((sheet) => sheet.scrollWidth - sheet.clientWidth);
        expect(overflow, url).toBeLessThanOrEqual(0);
      }
    });
  });
}

test.describe("keyboard and preferences", () => {
  test("Tab reaches the entries in reading order, each with a visible ring", async ({ page }) => {
    await page.goto(`${VAULT_BASE}/${SHELF}`);
    await awaitVault(page, `${VAULT_BASE}/${SHELF}`);
    await page.locator("#books-heading").click();
    const seen: string[] = [];
    for (let step = 0; step < 40 && seen.length < 3; step++) {
      await page.keyboard.press("Tab");
      const id = await page.evaluate(() => (document.activeElement as HTMLElement | null)?.dataset.entry ?? null);
      if (id) {
        seen.push(id);
        const ring = await page.evaluate(() => getComputedStyle(document.activeElement!).outlineStyle);
        expect(ring).toBe("solid");
      }
    }
    const order = shelfEntries(vaultShelves.find((shelf) => shelf.id === SHELF)!).slice(0, 3).map((entry) => entry.id);
    expect(seen).toEqual(order);
  });

  test("⌘K opens the palette on the Vault, and / does too", async ({ page }) => {
    await page.goto(VAULT_BASE);
    await awaitVault(page);
    await page.keyboard.press("ControlOrMeta+k");
    await expect(page.getByRole("combobox")).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("combobox")).toHaveCount(0);
    await page.keyboard.press("/");
    await expect(page.getByRole("combobox")).toBeFocused();
  });

  test("reduced motion holds the cover still and forced colours keep the focus outline", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce", forcedColors: "active" });
    await page.goto(`${VAULT_BASE}/${SHELF}`);
    await awaitVault(page, `${VAULT_BASE}/${SHELF}`);
    const row = page.locator(".vt-card").first();
    expect(await row.evaluate((el) => getComputedStyle(el.querySelector(".vt-object")!).transitionDuration)).toBe("0s");
    await page.locator("#books-heading").click();
    const focused = () => row.evaluate((el) => el === document.activeElement);
    for (let step = 0; step < 10 && !(await focused()); step++) await page.keyboard.press("Tab");
    await expect(row).toBeFocused();
    expect(await row.evaluate((el) => getComputedStyle(el).outlineStyle)).toBe("solid");
  });
});

test.describe("without script", () => {
  test.use({ javaScriptEnabled: false });

  test("the index renders every shelf's heading and real links, and each hash lands on its section", async ({ page }) => {
    await page.goto(VAULT_BASE);
    for (const shelf of vaultShelves) {
      await expect(page.getByRole("heading", { level: 2, name: shelf.title })).toBeVisible();
      await expect(page.locator(`#${shelf.id} a[data-entry]`).first()).toHaveAttribute("href", /^\/vault\//);
    }
    await page.goto(`${VAULT_BASE}#${SHELF}`);
    await expect(page.locator(`#${SHELF} h2`)).toBeInViewport();
  });
});

test("a tile id and the Vault's own anchors never collide", () => {
  for (const shelf of vaultShelves) expect(railIds.map(tileId)).not.toContain(shelf.id);
});
