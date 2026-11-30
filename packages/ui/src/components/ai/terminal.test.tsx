import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Terminal, TerminalGroup } from "./terminal";

describe("Terminal", () => {
  it("renders a compact command row without a shell card", () => {
    render(
      <Terminal command="pnpm build" status="success" output="✓ Compiled successfully" defaultOpen />,
    );
    expect(screen.getByRole("button", { name: /Ran pnpm build/i })).toBeInTheDocument();
    expect(screen.getByText("✓ Compiled successfully").closest("pre")).toHaveClass("dsn-scroll");
    expect(screen.queryByText("shell")).not.toBeInTheDocument();
  });

  it("opens and closes each command on its own", async () => {
    const user = userEvent.setup();
    render(
      <TerminalGroup>
        <Terminal command="pnpm lint" status="success" output="ok lint" />
        <Terminal command="pnpm test" status="success" output="ok test" />
      </TerminalGroup>,
    );
    const lint = screen.getByRole("button", { name: /Ran pnpm lint/i });
    const test = screen.getByRole("button", { name: /Ran pnpm test/i });
    expect(lint).toHaveAttribute("aria-expanded", "false");
    await user.click(lint);
    expect(lint).toHaveAttribute("aria-expanded", "true");
    expect(test).toHaveAttribute("aria-expanded", "false");
    expect(screen.getByText("ok lint")).toBeInTheDocument();
  });

  it("shows running and error titles from status and exitCode", () => {
    const { rerender } = render(
      <Terminal command="pnpm lint" status="running" streaming output="eslint…" />,
    );
    expect(screen.getByRole("button", { name: /Running pnpm lint/i })).toBeInTheDocument();
    rerender(<Terminal command="pnpm lint" status="error" exitCode={1} output="failed" defaultOpen />);
    expect(screen.getByRole("button", { name: /pnpm lint exited with code 1/i })).toBeInTheDocument();
  });

  it("calls onOpenChange", async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    render(
      <Terminal command="pnpm test" output="pass" open={false} onOpenChange={onOpenChange} />,
    );
    await user.click(screen.getByRole("button", { name: /Ran pnpm test/i }));
    expect(onOpenChange).toHaveBeenCalledWith(true);
  });

  it("follows output only while the viewport is at the bottom", () => {
    const { rerender } = render(<Terminal command="build" output="first" streaming />);
    const viewport = screen.getByText("first").closest("pre")!;
    Object.defineProperties(viewport, {
      clientHeight: { value: 100 },
      scrollHeight: { value: 500, configurable: true },
    });

    viewport.scrollTop = 200;
    fireEvent.scroll(viewport);
    rerender(<Terminal command="build" output="second" streaming />);
    expect(viewport.scrollTop).toBe(200);

    viewport.scrollTop = 400;
    fireEvent.scroll(viewport);
    Object.defineProperty(viewport, "scrollHeight", { value: 600 });
    rerender(<Terminal command="build" output="third" streaming />);
    expect(viewport.scrollTop).toBe(600);
  });

  it("keeps legacy TerminalLine shell when no command is passed", () => {
    render(
      <Terminal title="shell" maxHeight={100}>
        <p data-slot="terminal-line">legacy</p>
      </Terminal>,
    );
    expect(screen.getByText("shell")).toBeInTheDocument();
    expect(screen.getByText("legacy")).toBeInTheDocument();
    const viewport = screen.getByText("legacy").parentElement;
    expect(viewport).toHaveClass("dsn-scroll");
    expect(viewport).toHaveStyle({ maxHeight: "100px" });
  });
});
