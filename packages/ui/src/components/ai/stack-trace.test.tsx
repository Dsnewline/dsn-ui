import { describe, expect, it, vi, beforeEach } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { StackTrace, StackTraceFrame } from "./stack-trace";

describe("StackTrace", () => {
  const clipboard = { writeText: vi.fn().mockResolvedValue(undefined) };

  beforeEach(() => {
    clipboard.writeText.mockClear();
    Object.defineProperty(globalThis.navigator, "clipboard", {
      get: () => clipboard,
      configurable: true,
    });
  });

  it("renders the error title", () => {
    render(
      <StackTrace title="TypeError" message="cache key is undefined" file="scripts/build.ts" line={11} column={4} />,
    );
    expect(screen.getByText("TypeError")).toBeInTheDocument();
    expect(screen.getByText("cache key is undefined")).toBeInTheDocument();
    expect(screen.getByText("scripts/build.ts:11:4")).toBeInTheDocument();
  });

  it("toggles a frame without closing the root", async () => {
    const user = userEvent.setup();
    const source = `  41 | const key = readCacheKey()\n  42 | if (!key) throw new TypeError("missing")`;
    render(
      <StackTrace title="TypeError" message="missing" defaultOpen>
        <StackTraceFrame name="optimizeImages" file="scripts/optimize-images.ts" line={42} active source={source} />
        <StackTraceFrame name="build" file="scripts/build.ts" line={11} />
      </StackTrace>,
    );
    await user.click(screen.getByRole("button", { name: /optimizeImages/ }));
    expect(screen.getByRole("button", { name: /optimizeImages/ })).toHaveAttribute("aria-expanded", "false");
    expect(screen.getByRole("button", { name: /TypeError/ })).toHaveAttribute("aria-expanded", "true");
  });

  it("collapses system frames behind one row", () => {
    render(
      <StackTrace title="Error" message="boom" defaultOpen>
        <StackTraceFrame name="app" file="app.tsx" line={3} />
        <StackTraceFrame name="react" file="react.js" line={1} system />
        <StackTraceFrame name="node" file="node.js" line={9} system />
        <StackTraceFrame name="main" file="main.tsx" line={8} />
      </StackTrace>,
    );
    expect(screen.getByRole("button", { name: "2 system frames" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /^react$/ })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /^node$/ })).not.toBeInTheDocument();
  });

  it("copies the full trace text", () => {
    render(
      <StackTrace title="TypeError" message="missing" file="scripts/build.ts" line={11} defaultOpen>
        <StackTraceFrame name="optimizeImages" file="scripts/optimize-images.ts" line={42} />
      </StackTrace>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Copy" }));
    expect(clipboard.writeText).toHaveBeenCalledTimes(1);
    expect(clipboard.writeText.mock.calls[0]?.[0]).toContain("TypeError: missing");
    expect(clipboard.writeText.mock.calls[0]?.[0]).toContain("optimizeImages");
  });
});
