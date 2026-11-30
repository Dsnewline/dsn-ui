import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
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

vi.mock("../../motion/presets", () => ({
  dsnTransition: { fast: { duration: 0 }, base: { duration: 0 } },
}));

import { Plan, PlanStep, type PlanStepStatus } from "./plan";

describe("Plan", () => {
  it("renders title and steps with legacy complete status", () => {
    render(
      <Plan title="Fix the image cache">
        <PlanStep title="Read the build log" status="complete" />
        <PlanStep title="Change the cache key" status="running" />
      </Plan>,
    );
    expect(screen.getByRole("button", { name: /Fix the image cache/i })).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("Read the build log")).toBeInTheDocument();
    expect(screen.getByText("Change the cache key")).toBeInTheDocument();
    expect(document.querySelector('[data-slot="plan-step"][data-status="completed"]')).not.toBeNull();
    expect(document.querySelector('[data-slot="plan-step"][data-status="running"]')).not.toBeNull();
  });

  it("toggles steps independently", async () => {
    const user = userEvent.setup();
    render(
      <Plan title="Deploy">
        <PlanStep id="a" title="Build" description="Run pnpm build" defaultOpen />
        <PlanStep id="b" title="Publish" description="npm publish" defaultOpen />
      </Plan>,
    );
    await user.click(screen.getByRole("button", { name: /Build/i }));
    expect(screen.getByRole("button", { name: /Build/i })).toHaveAttribute("aria-expanded", "false");
    expect(screen.getByRole("button", { name: /Publish/i })).toHaveAttribute("aria-expanded", "true");
  });

  it("keeps open state for a stable id across status updates", async () => {
    const user = userEvent.setup();
    function Harness({ status }: { status: PlanStepStatus }) {
      return (
        <Plan title="Cache">
          <PlanStep id="read" title="Read log" description="tail -f build.log" status={status} defaultOpen={false} />
        </Plan>
      );
    }
    const { rerender } = render(<Harness status="pending" />);
    await user.click(screen.getByRole("button", { name: /Read log/i }));
    expect(screen.getByRole("button", { name: /Read log/i })).toHaveAttribute("aria-expanded", "true");
    rerender(<Harness status="running" />);
    expect(screen.getByRole("button", { name: /Read log/i })).toHaveAttribute("aria-expanded", "true");
    rerender(<Harness status="completed" />);
    expect(screen.getByRole("button", { name: /Read log/i })).toHaveAttribute("aria-expanded", "true");
  });

  it("calls onConfirm and onCancel", async () => {
    const user = userEvent.setup();
    const onConfirm = vi.fn();
    const onCancel = vi.fn();
    render(
      <Plan title="Apply plan" onConfirm={onConfirm} onCancel={onCancel} confirmLabel="Confirm" cancelLabel="Cancel">
        <PlanStep title="Step one" status="pending" />
      </Plan>,
    );
    await user.click(screen.getByRole("button", { name: "Confirm" }));
    await user.click(screen.getByRole("button", { name: "Cancel" }));
    expect(onConfirm).toHaveBeenCalledTimes(1);
    expect(onCancel).toHaveBeenCalledTimes(1);
  });

  it("keeps cancellation available while the plan is executing", async () => {
    const user = userEvent.setup();
    const onCancel = vi.fn();
    render(
      <Plan title="Execute plan" status="executing" onCancel={onCancel}>
        <PlanStep title="Current step" status="running" />
      </Plan>,
    );
    await user.click(screen.getByRole("button", { name: "Cancel" }));
    expect(onCancel).toHaveBeenCalledOnce();
  });

  it("fires onToggle and onCheckedChange", async () => {
    const user = userEvent.setup();
    const onToggle = vi.fn();
    const onCheckedChange = vi.fn();
    render(
      <Plan title="Todos">
        <PlanStep
          id="cache"
          title="Update cache key"
          description="Include commit hash"
          defaultOpen={false}
          defaultChecked={false}
          onToggle={onToggle}
          onCheckedChange={onCheckedChange}
        />
      </Plan>,
    );
    await user.click(screen.getByRole("button", { name: /Update cache key/i }));
    expect(onToggle).toHaveBeenCalledWith(true);
    await user.click(screen.getByRole("checkbox", { name: /Update cache key/i }));
    expect(onCheckedChange).toHaveBeenCalledWith(true);
  });

  it("reports edit callbacks through onStepChange", async () => {
    const user = userEvent.setup();
    const onStepChange = vi.fn();
    render(
      <Plan title="Editable" editable onStepChange={onStepChange}>
        <PlanStep id="one" title="First" description="Details" />
      </Plan>,
    );
    await user.click(screen.getByRole("button", { name: "Add step" }));
    expect(onStepChange).toHaveBeenCalledWith(
      expect.objectContaining({ type: "add", step: expect.objectContaining({ title: "New step" }) }),
    );
    await user.click(screen.getByRole("button", { name: "Remove step" }));
    expect(onStepChange).toHaveBeenCalledWith({ type: "remove", id: "one" });
  });

  it("supports nested steps and dependencies", () => {
    render(
      <Plan title="Nested" defaultOpen>
        <PlanStep id="parent" title="Parent" status="running" defaultOpen>
          <PlanStep id="child" title="Child" status="pending" dependsOn={["parent"]} description="Wait for parent" />
        </PlanStep>
      </Plan>,
    );
    expect(screen.getByText("Child")).toBeInTheDocument();
    expect(screen.getByText(/Depends on: parent/)).toBeInTheDocument();
  });

  it("keeps nested steps and descriptions visible in a non-collapsible plan", () => {
    render(
      <Plan title="Read-only plan" collapsible={false} disabled>
        <PlanStep title="Parent" description="Parent details">
          <PlanStep title="Child" />
        </PlanStep>
      </Plan>,
    );
    expect(screen.getByText("Parent details")).toBeVisible();
    expect(screen.getByText("Child")).toBeVisible();
  });

  it("shows progress from completed steps", () => {
    render(
      <Plan title="Progress" showProgress>
        <PlanStep id="a" title="A" status="completed" />
        <PlanStep id="b" title="B" status="pending" />
      </Plan>,
    );
    const bar = document.querySelector('[data-slot="plan-progress"]');
    expect(bar).toHaveAttribute("aria-valuenow", "50");
    expect(screen.getByLabelText("1 of 2")).toBeInTheDocument();
  });
});
