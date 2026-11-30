import { expect, test } from "@playwright/test";

test("a select keeps the page scrollable while its options stay open", async ({ page }) => {
  await page.goto("/en/docs/ai-elements/model-selector");
  const trigger = page.getByRole("combobox").filter({ hasText: "Dropdown" });
  await trigger.click();
  const listbox = page.getByRole("listbox");
  await expect(listbox).toBeVisible();
  const scroller = page.locator("[data-docs-scroll]");
  const before = await scroller.evaluate((node) => node.scrollTop);
  const bounds = (await scroller.boundingBox())!;
  await page.mouse.move(bounds.x + 12, bounds.y + bounds.height / 2);
  await page.mouse.wheel(0, 220);
  await expect.poll(() => scroller.evaluate((node) => node.scrollTop)).toBeGreaterThan(before);
  await expect(listbox).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(listbox).toBeHidden();
});

test("a dropdown menu leaves the page scrollable", async ({ page }) => {
  await page.goto("/en/docs/components/dropdown-menu");
  await page.getByRole("button", { name: "Docs version" }).click();
  const menu = page.getByRole("menu").filter({ hasText: "0.1.1" });
  await expect(menu).toBeVisible();
  const scroller = page.locator("[data-docs-scroll]");
  const bounds = (await scroller.boundingBox())!;
  await page.mouse.move(bounds.x + 12, bounds.y + bounds.height / 2);
  await page.mouse.wheel(0, 220);
  await expect.poll(() => scroller.evaluate((node) => node.scrollTop)).toBeGreaterThan(0);
  await expect(menu).toBeVisible();
});

test("multiple dates can be entered consecutively in the dimmed calendar", async ({ page }) => {
  await page.goto("/en/docs/components/date-picker");
  await page.getByRole("button", { name: "Pick dates", exact: true }).click();
  const input = page.getByRole("textbox", { name: "Date to add" });
  const backdrop = page.locator(".dsn-date-picker-backdrop");
  await expect(backdrop).toBeVisible();
  for (const date of ["18.11.2026", "23.11.2026"]) {
    await input.fill(date);
    await input.press("Enter");
  }
  await expect(input).toBeVisible();
  await expect(page.getByRole("button", { name: "Pick dates (2)" })).toBeVisible();
  await page.getByRole("button", { name: "Done", exact: true }).click();
  await expect(backdrop).toBeHidden();
});
