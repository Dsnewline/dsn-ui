import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

vi.mock("../../motion", () => ({
  m: {
    div: ({ children, ...props }: React.ComponentProps<"div"> & Record<string, unknown>) => {
      const { initial: _i, animate: _a, transition: _t, ...rest } = props;
      return <div {...rest}>{children}</div>;
    },
    span: ({ children, ...props }: React.ComponentProps<"span"> & Record<string, unknown>) => {
      const { initial: _i, animate: _a, transition: _t, ...rest } = props;
      return <span {...rest}>{children}</span>;
    },
  },
  useReducedMotion: () => true,
}));

import { Subagent, SubagentGroup } from "./subagent";

describe("Subagent", () => {
  it("keeps two agents independently toggleable", async () => {
    const user = userEvent.setup();
    render(
      <SubagentGroup parallel>
        <Subagent name="Research agent" defaultOpen>
          <p>Scanning logs</p>
        </Subagent>
        <Subagent name="Test agent" defaultOpen>
          <p>Running vitest</p>
        </Subagent>
      </SubagentGroup>,
    );
    await user.click(screen.getByRole("button", { name: /Research agent/i }));
    expect(screen.getByRole("button", { name: /Research agent/i })).toHaveAttribute("aria-expanded", "false");
    expect(screen.getByRole("button", { name: /Test agent/i })).toHaveAttribute("aria-expanded", "true");
  });

  it("fires retry and cancel callbacks", async () => {
    const user = userEvent.setup();
    const onRetry = vi.fn();
    const onCancel = vi.fn();
    render(<Subagent name="Checkout agent" status="error" onRetry={onRetry} onCancel={onCancel} />);
    await user.click(screen.getByRole("button", { name: "Retry" }));
    await user.click(screen.getByRole("button", { name: "Cancel" }));
    expect(onRetry).toHaveBeenCalledTimes(1);
    expect(onCancel).toHaveBeenCalledTimes(1);
  });

  it("marks a running row with streaming or running status", () => {
    render(<Subagent name="Profiler" status="running" streaming defaultOpen />);
    const row = document.querySelector('[data-slot="ai-trace-row"]');
    expect(row).not.toBeNull();
    const streaming = row?.getAttribute("data-streaming") === "true";
    const running = row?.getAttribute("data-status") === "running";
    expect(streaming || running).toBe(true);
  });

  it("updates elapsed time while running and uses the completion timestamp", () => {
    vi.useFakeTimers();
    try {
      vi.setSystemTime(1000);
      const { rerender } = render(<Subagent name="Profiler" status="running" startedAt={1000} />);
      act(() => vi.advanceTimersByTime(1500));
      expect(screen.getByText("1.5s")).toBeInTheDocument();
      rerender(<Subagent name="Profiler" status="complete" startedAt={1000} completedAt={2600} />);
      expect(screen.getByText("1.6s")).toBeInTheDocument();
    } finally {
      vi.useRealTimers();
    }
  });

  it("disables custom-labeled actions with the agent", () => {
    render(<Subagent name="Profiler" disabled onCancel={vi.fn()} cancelLabel="Stop agent" />);
    expect(screen.getByRole("button", { name: "Stop agent" })).toBeDisabled();
  });
});
