import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Textarea, AutoResizeTextarea } from "./textarea";
import { renderSafeMarkdown, MessageComposer } from "./textarea-compositions";

describe("Textarea", () => {
  it("keeps a native textarea and associates a label", async () => {
    const user = userEvent.setup();
    render(<Textarea label="Bio" placeholder="Tell us" />);
    const field = screen.getByRole("textbox", { name: "Bio" });
    expect(field.tagName).toBe("TEXTAREA");
    await user.click(screen.getByText("Bio"));
    expect(field).toHaveFocus();
  });

  it("supports sizes and variants", () => {
    const { container } = render(
      <Textarea label="Note" size="xl" variant="filled" status="success" />,
    );
    const el = container.querySelector("[data-slot=textarea]");
    expect(el).toHaveAttribute("data-size", "xl");
    expect(el).toHaveAttribute("data-variant", "filled");
    expect(el).toHaveAttribute("data-status", "success");
  });

  it("wires description and error into aria-describedby", () => {
    render(
      <Textarea
        label="Comment"
        description="Be kind"
        error
        errorMessage="Required"
        showCharacterCount
        maxLength={20}
      />,
    );
    const field = screen.getByRole("textbox", { name: "Comment" });
    const describedby = field.getAttribute("aria-describedby") ?? "";
    expect(describedby).toContain("description");
    expect(describedby).toContain("message");
    expect(describedby).toContain("counter");
    expect(field).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByRole("alert")).toHaveTextContent("Required");
  });

  it("applies a hard character limit", async () => {
    const user = userEvent.setup();
    const onLimit = vi.fn();
    render(
      <Textarea
        label="Short"
        maxLength={5}
        limitMode="hard"
        countMode="utf16"
        onLimitReached={onLimit}
      />,
    );
    const field = screen.getByRole("textbox", { name: "Short" });
    await user.type(field, "abcdef");
    expect(field).toHaveValue("abcde");
    expect(onLimit).toHaveBeenCalled();
  });

  it("clears when clearable", async () => {
    const user = userEvent.setup();
    const onClear = vi.fn();
    render(<Textarea label="Draft" defaultValue="hello" clearable onClear={onClear} />);
    await user.click(screen.getByRole("button", { name: "Clear" }));
    expect(screen.getByRole("textbox", { name: "Draft" })).toHaveValue("");
    expect(onClear).toHaveBeenCalled();
  });

  it("exposes AutoResizeTextarea with resize none", () => {
    const { container } = render(<AutoResizeTextarea label="Grow" />);
    expect(container.querySelector("[data-slot=textarea]")).toHaveAttribute("data-resize", "none");
    expect(container.querySelector("[data-slot=textarea-root]")).toHaveAttribute("data-auto-resize");
  });
});

describe("renderSafeMarkdown", () => {
  it("escapes raw HTML and scripts", () => {
    const html = renderSafeMarkdown('<script>alert(1)</script> **ok**');
    expect(html).not.toContain("<script>");
    expect(html).toContain("&lt;script&gt;");
    expect(html).toContain("<strong>ok</strong>");
  });
});

describe("MessageComposer", () => {
  it("submits on Enter and inserts newline on Shift+Enter", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<MessageComposer label="Message" onSubmit={onSubmit} />);
    const field = screen.getByRole("textbox", { name: "Message" });
    await user.type(field, "hi{Enter}");
    expect(onSubmit).toHaveBeenCalledWith("hi");
    onSubmit.mockClear();
    await user.type(field, "{Shift>}{Enter}{/Shift}");
    expect(onSubmit).not.toHaveBeenCalled();
  });
});
