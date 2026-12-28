import { expect, test } from "@playwright/test";
import { site } from "../src/content/site";

test.describe("about page", () => {
  test("the GitHub heatmap shows real, varying levels and a matching total", async ({ page }) => {
    await page.goto("/about/");
    const section = page.locator("[data-github-stats]");
    await expect(section).toBeVisible();

    const cells = section.locator(".grid .cell");
    expect(await cells.count()).toBeGreaterThan(300);

    const levels = await cells.evaluateAll((els) => els.map((el) => el.getAttribute("data-level")));
    expect(new Set(levels).size).toBeGreaterThanOrEqual(3);
    expect(levels).toContain("0");

    const counts = await cells.evaluateAll((els) => els.map((el) => Number(el.getAttribute("data-count"))));
    const sum = counts.reduce((a, b) => a + b, 0);
    await expect(section.locator('[data-stat="total"]')).toHaveText(String(sum));

    // A level 0 cell must be visibly different from a top-level cell: not one solid colour.
    const background = (level: string) =>
      section
        .locator(`.grid .cell[data-level="${level}"]`)
        .first()
        .evaluate((el) => getComputedStyle(el).backgroundColor);
    const zero = await background("0");
    const top = await background(levels.includes("4") ? "4" : (levels.find((l) => l !== "0") ?? "0"));
    expect(zero).not.toBe(top);
  });

  test("the LeetCode section shows the solved count", async ({ page }) => {
    await page.goto("/about/");
    const section = page.locator("[data-leetcode-stats]");
    await expect(section).toBeVisible();
    const solved = Number(await section.locator('[data-stat="solved"]').innerText());
    const parts = await Promise.all(
      ["easy", "medium", "hard"].map(async (key) => Number(await section.locator(`[data-stat="${key}"]`).innerText())),
    );
    expect(solved).toBeGreaterThan(0);
    expect(parts.reduce((a, b) => a + b, 0)).toBe(solved);
  });

  test("has no placeholder text and does not overflow horizontally", async ({ page }) => {
    await page.goto("/about/");
    await expect(page.locator("body")).not.toContainText(/UNKNOWN|needs input/i);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });

  test("the home page and meta description use the site content", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("body")).toContainText(site.tagline);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", site.description);
  });
});
