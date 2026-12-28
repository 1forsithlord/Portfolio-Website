import { expect, test } from "@playwright/test";
import { milestones } from "../src/content/milestones";

const projectEntries = milestones.filter((item) => item.href?.startsWith("/projects/"));

test.describe("roadmap page", () => {
  test("shows every entry, with project entries linking to their case study", async ({ page }) => {
    await page.goto("/roadmap/");
    await expect(page.locator("h1")).toHaveText("Roadmap");
    await expect(page.locator("[data-category]")).toHaveCount(milestones.length);
    for (const item of projectEntries) {
      const card = page.locator("[data-category]", { hasText: item.title });
      await expect(card.getByRole("link", { name: /^Case study/ }), item.id).toHaveAttribute("href", item.href ?? "");
    }
  });

  test("the category filter narrows the list, and All restores it", async ({ page }) => {
    await page.goto("/roadmap/");
    const filters = page.getByRole("group", { name: "Filter the timeline by category" });
    await expect(filters).toBeVisible();

    const all = filters.getByRole("button", { name: "All" });
    const research = filters.getByRole("button", { name: "Research" });
    await expect(all).toHaveAttribute("aria-pressed", "true");

    await research.click();
    await expect(research).toHaveAttribute("aria-pressed", "true");
    await expect(all).toHaveAttribute("aria-pressed", "false");
    await expect(page.locator("[data-category]:not([hidden])")).toHaveCount(
      milestones.filter((item) => item.type === "research").length,
    );
    await expect(page.getByRole("status")).toContainText("Showing");

    await all.click();
    await expect(page.locator("[data-category]:not([hidden])")).toHaveCount(milestones.length);
  });

  test("the page never scrolls sideways", async ({ page }) => {
    await page.goto("/roadmap/");
    const overflows = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(overflows).toBe(false);
  });
});
