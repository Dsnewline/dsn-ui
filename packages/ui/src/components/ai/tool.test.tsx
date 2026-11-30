import { describe, expect, it, vi } from "vitest";
import { useState } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Tool, ToolGroup, ToolInput, ToolOutput, toolPropsFromAiSdk, toolStateFromAiSdk } from "./tool";

describe("Tool", () => {
  it("keeps the name, input, and output call working", () => {
    render(
      <Tool name="readBuildLog" status="complete" defaultOpen>
        <ToolInput>{"{ \"deployment\": \"dpl_8Kx2\" }"}</ToolInput>
        <ToolOutput>images 3m 52s</ToolOutput>
      </Tool>,
    );
    expect(screen.getByRole("button", { name: /readBuildLog/i })).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("images 3m 52s")).toBeInTheDocument();
  });

  it("opens each call on its own", async () => {
    const user = userEvent.setup();
    render(
      <ToolGroup>
        <Tool id="node" name="node --version" type="terminal" input="node --version" output="v22.14.0" />
        <Tool id="npm" name="npm --version" type="terminal" input="npm --version" output="10.9.2" />
      </ToolGroup>,
    );
    await user.click(screen.getByRole("button", { name: /node --version/i }));
    expect(screen.getByRole("button", { name: /node --version/i })).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("button", { name: /npm --version/i })).toHaveAttribute("aria-expanded", "false");
  });

  it("remembers open state for a stable id", async () => {
    const user = userEvent.setup();
    function Harness({ show }: { show: boolean }) {
      return (
        <ToolGroup>
          {show ? <Tool id="node" name="node --version" type="terminal" input="node --version" output="v22.14.0" /> : <span>paused</span>}
        </ToolGroup>
      );
    }
    const { rerender } = render(<Harness show />);
    await user.click(screen.getByRole("button", { name: /node --version/i }));
    rerender(<Harness show={false} />);
    rerender(<Harness show />);
    expect(screen.getByRole("button", { name: /node --version/i })).toHaveAttribute("aria-expanded", "true");
  });

  it("opens when the status becomes an error", () => {
    function Harness({ status }: { status: "running" | "error" }) {
      return <Tool id="pnpm" name="pnpm --version" type="terminal" input="pnpm --version" status={status} error={status === "error" ? "command not found: pnpm" : undefined} />;
    }
    const { rerender } = render(<Harness status="running" />);
    expect(screen.getByRole("button", { name: /pnpm --version/i })).toHaveAttribute("aria-expanded", "false");
    rerender(<Harness status="error" />);
    expect(screen.getByRole("button", { name: /pnpm --version/i })).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("command not found: pnpm")).toBeInTheDocument();
  });

  it("calls approve and reject", async () => {
    const user = userEvent.setup();
    const onApprove = vi.fn();
    const onReject = vi.fn();
    render(
      <Tool name="npm publish" type="terminal" status="approval-required" input="npm publish" onApprove={onApprove} onReject={onReject} defaultOpen />,
    );
    await user.click(screen.getByRole("button", { name: "Approve" }));
    await user.click(screen.getByRole("button", { name: "Reject" }));
    expect(onApprove).toHaveBeenCalledTimes(1);
    expect(onReject).toHaveBeenCalledTimes(1);
  });

  it("maps AI SDK tool states without importing the SDK", () => {
    expect(toolStateFromAiSdk("input-streaming")).toBe("streaming");
    expect(toolStateFromAiSdk("output-error")).toBe("error");
    expect(toolStateFromAiSdk("approval-responded", false)).toBe("rejected");
    expect(
      toolPropsFromAiSdk({
        type: "tool-readFile",
        toolCallId: "call_1",
        state: "output-available",
        output: "ok",
      }),
    ).toMatchObject({ id: "call_1", name: "readFile", status: "success", output: "ok" });
  });

  it("updates streamed output without closing the call", async () => {
    const user = userEvent.setup();
    function Harness() {
      const [output, setOutput] = useState("v");
      return (
        <>
          <Tool id="node" name="node --version" type="terminal" status="streaming" input="node --version" output={output} defaultOpen />
          <button type="button" onClick={() => setOutput("v22.14.0")}>
            more
          </button>
        </>
      );
    }
    render(<Harness />);
    expect(screen.getByText(/\$ node --version/)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "more" }));
    expect(screen.getByText(/v22\.14\.0/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /node --version/i })).toHaveAttribute("aria-expanded", "true");
  });
});
