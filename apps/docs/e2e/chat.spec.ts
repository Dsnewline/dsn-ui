import { expect, test, type Locator, type Page, type TestInfo } from "@playwright/test";

async function openScenario(page: Page, scenario: string) {
  await page.goto("/en/docs/ai-elements/chat");
  await page.getByRole("combobox", { name: "Scenario" }).click();
  await page.getByRole("option", { name: scenario, exact: true }).click();
  return page.locator('[data-slot="chat"]').first();
}

async function captureChat(chat: Locator, label: string, testInfo: TestInfo) {
  const path = testInfo.outputPath(`${label}.png`);
  await chat.screenshot({ path });
  await testInfo.attach(label, { path, contentType: "image/png" });
}

test("chat sends a suggestion with the selected model and lets users act on the response", async ({
  page,
}) => {
  const chat = await openScenario(page, "Coding Agent");
  const model = chat.getByRole("button", { name: "Model", exact: true });
  await expect(model).toHaveText(/DSN Fast/);
  await model.click();
  await page.getByRole("option", { name: "DSN Reasoning" }).click();
  await expect(model).toHaveText(/DSN Reasoning/);
  await expect(model).toHaveAccessibleDescription("DSN Reasoning");

  const prompt = "Add a dark mode toggle to settings.";
  await chat.getByRole("button", { name: prompt }).click();
  const input = chat.getByPlaceholder("Ask the agent…");
  await expect(input).toHaveValue(prompt);
  await input.press("Enter");

  await expect(chat.getByText("Reused the theme provider.", { exact: true })).toBeVisible();
  const confirmation = chat.getByRole("group", { name: "Save this recommendation?" });
  const snippet = chat.locator("pre code").filter({ hasText: 'setTheme("dark")' });
  await expect(snippet).toBeVisible();
  await confirmation.getByRole("button", { name: "Save", exact: true }).click();
  await expect(confirmation.getByRole("status")).toHaveText("Saved");

  await chat.getByRole("button", { name: "Regenerate" }).click();
  await expect(chat.getByText("Added a theme toggle.", { exact: true })).toBeVisible();
  await chat.getByRole("button", { name: "Switch response version" }).click();
  await expect(chat.getByText("Reused the theme provider.", { exact: true })).toBeVisible();
});

for (const colorScheme of ["light", "dark"] as const) {
  test.describe(colorScheme, () => {
    test.use({ colorScheme });

    test("chat retains a scrollable transcript and jumps to the newest response", async ({
      page,
    }, testInfo) => {
      const chat = await openScenario(page, "Coding Agent");
      await expect(page.locator("html")).toHaveCSS("color-scheme", colorScheme);
      const input = chat.getByPlaceholder("Ask the agent…");
      await input.fill("Add a dark mode toggle to settings.");
      await input.press("Enter");
      await expect(chat.getByRole("button", { name: "Regenerate" })).toBeVisible();
      await input.fill("What else should I check?");
      await input.press("Enter");
      await expect(chat.getByRole("button", { name: "Regenerate" })).toHaveCount(2);

      const viewport = chat.locator('[data-slot="message-scroller-viewport"]');
      await expect(viewport).toHaveClass(/\bdsn-scroll\b/);
      await expect(viewport).toHaveCSS("overflow-y", "auto");
      await expect
        .poll(() => viewport.evaluate((node) => node.scrollHeight - node.clientHeight))
        .toBeGreaterThan(36);
      await viewport.evaluate((node) => {
        node.scrollTop = 0;
      });
      const jump = chat.getByRole("button", { name: "Jump to latest message" });
      await expect(jump).toBeVisible();
      await jump.click();
      await expect
        .poll(() =>
          viewport.evaluate((node) => node.scrollHeight - node.clientHeight - node.scrollTop),
        )
        .toBeLessThan(32);
      await captureChat(chat, `chat-${colorScheme}`, testInfo);
    });
  });
}

test("chat and its composer fit a phone viewport", async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const chat = await openScenario(page, "Mobile Chat");
  const input = chat.getByPlaceholder("Ask the agent…");
  await expect(input).toBeVisible();
  const bounds = await chat.boundingBox();
  expect(bounds?.x).toBeGreaterThanOrEqual(0);
  expect((bounds?.x ?? 0) + (bounds?.width ?? 0)).toBeLessThanOrEqual(390);
  await expect
    .poll(() => chat.evaluate((node) => node.scrollWidth - node.clientWidth))
    .toBeLessThanOrEqual(1);
  await input.fill("Add a dark mode toggle to settings.");
  await input.press("Enter");
  await expect(chat.locator('[data-slot="message"][data-role="user"]')).toContainText(
    "Add a dark mode toggle to settings.",
  );
  await captureChat(chat, "chat-mobile", testInfo);
});

test("chat shows a transport error and retries the same user message", async ({ page }) => {
  const chat = await openScenario(page, "Error & Retry");
  const input = chat.getByPlaceholder("Ask the agent…");
  await input.fill("Retry this request.");
  await input.press("Enter");
  await expect(chat.getByRole("alert")).toBeVisible();
  await chat.getByRole("button", { name: "Retry request" }).click();
  await expect(chat.getByText("Connection restored.", { exact: true })).toBeVisible();
  await expect(chat.locator('[data-slot="message"][data-role="user"]')).toHaveCount(1);
});

test("chat sends file metadata from the composer", async ({ page }) => {
  const chat = await openScenario(page, "Chat with Attachments");
  await chat.locator('input[type="file"]').setInputFiles({
    name: "notes.txt",
    mimeType: "text/plain",
    buffer: Buffer.from("Demo notes"),
  });
  await chat.getByRole("button", { name: "Send", exact: true }).click();
  await expect(chat.getByText("Attachments received:", { exact: true })).toBeVisible();
  await expect(chat.locator('[data-slot="message"][data-role="user"]')).toContainText("notes.txt");
});

test("chat can stop a running stream and accept another prompt", async ({ page }) => {
  const chat = await openScenario(page, "Streaming Chat");
  const input = chat.getByPlaceholder("Ask the agent…");
  await input.fill("Review the latest changes.");
  await input.press("Enter");
  await chat.getByRole("button", { name: "Stop", exact: true }).click();
  await expect(chat.getByRole("button", { name: "Stop", exact: true })).toBeHidden();

  await input.fill("Give me the shortest summary.");
  await input.press("Enter");
  const prompts = chat.locator('[data-slot="message"][data-role="user"]');
  await expect(prompts).toHaveCount(2);
  await expect(prompts.last()).toContainText("Give me the shortest summary.");
});
