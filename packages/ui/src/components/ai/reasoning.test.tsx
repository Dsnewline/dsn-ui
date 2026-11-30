import { describe, expect, it } from "vitest";
import { useState } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Reasoning } from "./reasoning";

describe("Reasoning", () => {
  it("renders the title in the trace row", () => {
    render(<Reasoning title="Thinking" summary="Checking docs" defaultOpen />);
    expect(screen.getByRole("button", { name: /Thinking/i })).toBeInTheDocument();
  });

  it("toggles aria-expanded", async () => {
    const user = userEvent.setup();
    render(<Reasoning title="Thinking" summary="Scanning files" defaultOpen />);
    const trigger = screen.getByRole("button", { name: /Thinking/i });
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    await user.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  it("shows only the passed summary, not legacy child chain-of-thought text", () => {
    render(
      <Reasoning title="Thought" summary="Reading the API reference" defaultOpen>
        hidden model chain-of-thought tokens
      </Reasoning>,
    );
    expect(screen.getByText("Reading the API reference")).toBeInTheDocument();
    expect(screen.queryByText("hidden model chain-of-thought tokens")).not.toBeInTheDocument();
  });

  it("auto-collapses when status changes from running to complete", async () => {
    function Harness() {
      const [status, setStatus] = useState<"running" | "complete">("running");
      return (
        <>
          <Reasoning title="Thinking" summary="Working" status={status} defaultOpen streaming />
          <button type="button" onClick={() => setStatus("complete")}>
            finish
          </button>
        </>
      );
    }
    const user = userEvent.setup();
    render(<Harness />);
    const trigger = screen.getByRole("button", { name: /Thinking/i });
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    await user.click(screen.getByRole("button", { name: "finish" }));
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });
});