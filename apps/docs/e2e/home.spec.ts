import { test, expect } from "@playwright/test";

test("home page renders hero", async ({ page }) => {
  await page.goto("/en");
  await expect(page.getByRole("heading", { name: "Build better interfaces." })).toBeVisible();
  await expect(page.getByRole("link", { name: "Get started" })).toBeVisible();
});

test("docs introduction is reachable", async ({ page }) => {
  await page.goto("/en/docs/introduction");
  await expect(page.getByRole("heading", { name: "Introduction" })).toBeVisible();
});
