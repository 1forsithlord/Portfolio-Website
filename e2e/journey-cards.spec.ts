import { expect, test } from "@playwright/test";
import { projects } from "../src/content/projects";

const featured = projects.filter((project) => project.featured);

// Phone sizes the planet cards must fit: the buttons may never end up clipped or off screen.
const sizes = [
  { width: 390, height: 844 },
  { width: 360, height: 800 },
  { width: 412, height: 915 },
];

for (const size of sizes) {
  test.describe(`planet cards at ${size.width}x${size.height}`, () => {
    test.use({ viewport: size });

    test("every card keeps its buttons inside the card and on screen", async ({ page }) => {
      await page.goto("/");
      await expect(page.locator("[data-journey-root]")).toHaveAttribute("data-mode", "enhanced");

      for (const [i, project] of featured.entries()) {
        await page
          .locator("[data-rail-item]")
          .nth(i + 1)
          .click();
        const card = page.locator(`[data-kind="planet"][data-chapter="${i + 1}"]`);
        await expect(card, project.slug).toHaveCSS("opacity", "1", { timeout: 5000 });

        const box = await card.boundingBox();
        expect(box, project.slug).not.toBeNull();
        const actions = await card.locator(".actions a").evaluateAll((links) =>
          links.map((link) => {
            const r = link.getBoundingClientRect();
            return { top: r.top, bottom: r.bottom };
          }),
        );
        expect(actions.length, project.slug).toBeGreaterThan(0);
        for (const action of actions) {
          expect(action.top, project.slug).toBeGreaterThanOrEqual((box?.y ?? 0) - 0.5);
          expect(action.bottom, project.slug).toBeLessThanOrEqual((box?.y ?? 0) + (box?.height ?? 0) + 0.5);
          expect(action.bottom, project.slug).toBeLessThanOrEqual(size.height);
        }
      }

      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow).toBeLessThanOrEqual(0);
    });
  });
}
