import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TestGroup, TestResult, TestResults } from "./test-results";

describe("TestResults", () => {
  it("keeps the summary call and hides the text status", () => {
    render(
      <TestResults title="Vitest" summary="2 passed, 1 failed">
        <TestResult name="button renders" status="passed" label="ПРОЙДЕН" duration="12ms" />
        <TestResult name="cache key" status="failed" label="ОШИБКА" error="expected undefined" />
      </TestResults>,
    );
    expect(screen.getByRole("button", { name: /Vitest/ })).toHaveAttribute("aria-expanded", "true");
    expect(document.querySelector("[data-slot='test-result-status']")).toBeNull();
    expect(screen.getByText("ПРОЙДЕН")).toHaveAttribute("data-slot", "test-sr");
    expect(screen.getByText("expected undefined")).toBeInTheDocument();
  });

  it("collapses a group without closing its sibling", async () => {
    const user = userEvent.setup();
    render(
      <TestResults title="checkout" status="failed">
        <TestGroup name="components" status="failed">
          <TestResult name="cache key" status="failed" error="boom" />
        </TestGroup>
        <TestGroup name="theme" status="passed">
          <TestResult name="slate" status="passed" />
        </TestGroup>
      </TestResults>,
    );
    await user.click(screen.getByRole("button", { name: "components" }));
    expect(screen.getByRole("button", { name: "components" })).toHaveAttribute("aria-expanded", "false");
    expect(screen.getByRole("button", { name: "theme" })).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("button", { name: /cache key/ })).toHaveAttribute("aria-expanded", "true");
  });

  it("closes one failure without closing the run", async () => {
    const user = userEvent.setup();
    render(
      <TestResults title="checkout" status="failed">
        <TestResult name="cache key" status="failed" error="boom" stack="cache.test.tsx:18" />
        <TestResult name="button renders" status="passed" />
      </TestResults>,
    );
    await user.click(screen.getByRole("button", { name: /cache key/ }));
    expect(screen.getByRole("button", { name: /cache key/ })).toHaveAttribute("aria-expanded", "false");
    expect(screen.getByRole("button", { name: /checkout/ })).toHaveAttribute("aria-expanded", "true");
  });
});
