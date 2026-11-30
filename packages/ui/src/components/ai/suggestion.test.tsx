import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  Suggestion,
  Suggestions,
  SuggestionSkeleton,
  suggestionPrompt,
  type SuggestionItem,
} from "./suggestion";

const ITEMS: SuggestionItem[] = [
  {
    id: "diff",
    label: "Explain the diff",
    prompt: "Explain this diff in plain language",
    icon: "search",
    category: "Code",
  },
  {
    id: "patch",
    label: "Suggest a patch",
    description: "Propose a minimal fix",
    icon: "pencil",
    category: "Code",
  },
  {
    id: "docs",
    label: "Find docs",
    prompt: "Find relevant documentation",
    icon: "book",
    category: "Research",
  },
];

describe("suggestionPrompt", () => {
  it("prefers prompt over label", () => {
    expect(suggestionPrompt({ label: "Label", prompt: "Prompt text" })).toBe("Prompt text");
    expect(suggestionPrompt({ label: "Label" })).toBe("Label");
  });
});

describe("Suggestions", () => {
  it("calls onSelect and onFill when action is fill", async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    const onFill = vi.fn();
    const onSend = vi.fn();

    render(
      <Suggestions items={ITEMS} action="fill" onSelect={onSelect} onFill={onFill} onSend={onSend} label="Tips" />,
    );

    await user.click(screen.getByRole("button", { name: "Explain the diff" }));

    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(onSelect).toHaveBeenCalledWith(ITEMS[0]);
    expect(onFill).toHaveBeenCalledWith("Explain this diff in plain language");
    expect(onSend).not.toHaveBeenCalled();
  });

  it("calls onSelect and onSend when action is send", async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    const onFill = vi.fn();
    const onSend = vi.fn();

    render(
      <Suggestions items={ITEMS} action="send" onSelect={onSelect} onFill={onFill} onSend={onSend} />,
    );

    await user.click(screen.getByRole("button", { name: "Suggest a patch. Propose a minimal fix" }));

    expect(onSelect).toHaveBeenCalledWith(ITEMS[1]);
    expect(onSend).toHaveBeenCalledWith(ITEMS[1]);
    expect(onFill).not.toHaveBeenCalled();
  });

  it("supports controlled selection", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();

    const { rerender } = render(
      <Suggestions items={ITEMS} value="diff" onValueChange={onValueChange} onSelect={() => {}} />,
    );

    expect(screen.getByRole("button", { name: "Explain the diff" })).toHaveAttribute("data-selected");

    await user.click(screen.getByRole("button", { name: /Find docs/ }));
    expect(onValueChange).toHaveBeenCalledWith("docs");

    rerender(
      <Suggestions items={ITEMS} value="docs" onValueChange={onValueChange} onSelect={() => {}} />,
    );
    expect(screen.getByRole("button", { name: /Find docs/ })).toHaveAttribute("data-selected");
  });

  it("renders loading skeletons", () => {
    render(<Suggestions items={ITEMS} loading skeletonCount={3} label="Loading" />);
    expect(screen.getByRole("group", { name: "Loading" })).toHaveAttribute("aria-busy", "true");
    expect(document.querySelectorAll('[data-slot="suggestion-skeleton"]')).toHaveLength(3);
  });

  it("groups by category", () => {
    const { container } = render(
      <Suggestions items={ITEMS} groupByCategory variant="empty" layout="grid" />,
    );
    const titles = Array.from(container.querySelectorAll('[data-slot="suggestion-category-title"]')).map(
      (node) => node.textContent,
    );
    expect(titles).toEqual(["Code", "Research"]);
  });

  it("uses horizontal scroll layout class", () => {
    const { container } = render(
      <Suggestions items={ITEMS} variant="chips" layout="scroll" slotProps={{ viewport: { className: "custom" } }} />,
    );
    expect(container.querySelector('[data-slot="suggestions-viewport"]')).toHaveClass("dsn-scroll", "custom");
  });

  it("lets a composed suggestion send immediately while the group defaults to fill", async () => {
    const user = userEvent.setup();
    const onFill = vi.fn();
    const onSend = vi.fn();
    render(
      <Suggestions action="fill" onFill={onFill}>
        <Suggestion item={ITEMS[0]} action="send" onSend={onSend} />
      </Suggestions>,
    );
    const button = screen.getByRole("button", { name: "Explain the diff" });
    await user.click(button);
    expect(onSend).toHaveBeenCalledWith(ITEMS[0]);
    expect(onFill).not.toHaveBeenCalled();
    expect(button).toHaveAttribute("aria-pressed", "true");
  });
});

describe("Suggestion", () => {
  it("works standalone with onFill", async () => {
    const user = userEvent.setup();
    const onFill = vi.fn();
    const onSelect = vi.fn();

    render(
      <Suggestion
        item={ITEMS[0]}
        appearance="chip"
        onSelect={onSelect}
        onFill={onFill}
        action="fill"
      />,
    );

    await user.click(screen.getByRole("button", { name: "Explain the diff" }));
    expect(onSelect).toHaveBeenCalledWith(ITEMS[0]);
    expect(onFill).toHaveBeenCalledWith("Explain this diff in plain language");
  });

  it("works standalone with onSend", async () => {
    const user = userEvent.setup();
    const onSend = vi.fn();

    render(<Suggestion item={ITEMS[2]} action="send" onSend={onSend} onSelect={() => {}} />);
    await user.click(screen.getByRole("button", { name: /Find docs/ }));
    expect(onSend).toHaveBeenCalledWith(ITEMS[2]);
  });
});

describe("SuggestionSkeleton", () => {
  it("renders the requested count", () => {
    render(<SuggestionSkeleton count={2} appearance="card" />);
    expect(document.querySelectorAll('[data-slot="suggestion-skeleton"]')).toHaveLength(2);
  });
});
