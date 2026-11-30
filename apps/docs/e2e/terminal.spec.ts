import { expect, test } from "@playwright/test";

for (const colorScheme of ["light", "dark"] as const) {
  test.describe(colorScheme, () => {
    test.use({ colorScheme });

    test("terminal scrolls long output with the DSN scrollbar", async ({ page }) => {
      await page.goto("/en/docs/ai-elements/terminal");
      const example = page.getByRole("heading", { name: "Long output", exact: true }).locator("..");
      const viewport = example.locator('[data-slot="code-block-content"]');
      await expect(page.locator("html")).toHaveCSS("color-scheme", colorScheme);
      await expect(viewport).toHaveClass(/\bdsn-scroll\b/);
      await expect(viewport).toHaveCSS("scrollbar-width", "thin");
      await viewport.focus();
      await expect(viewport).toHaveCSS("--dsn-scroll-a", /^0?\.45$/);
      await page.keyboard.press("End");
      await expect.poll(() => viewport.evaluate((node) => node.scrollTop)).toBeGreaterThan(0);

      const trigger = example.getByRole("button", { name: "Ran pnpm build" });
      await trigger.click();
      await expect(trigger).toHaveAttribute("aria-expanded", "false");
    });
  });
}
