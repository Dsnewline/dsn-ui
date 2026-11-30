import { describe, expect, it, vi } from "vitest";
import { useState } from "react";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  formatContextWindow,
  formatModelPrice,
  groupModelsByProvider,
  ModelSelector,
  modelMatchesQuery,
  normalizeModelOption,
  type AiModelOption,
} from "./model-selector";

const MODELS: AiModelOption[] = [
  {
    id: "gpt-4.1",
    name: "GPT-4.1",
    provider: "OpenAI",
    description: "Strong general model",
    contextWindow: 1_048_576,
    inputPricePer1M: 2,
    outputPricePer1M: 8,
    capabilities: ["text", "vision", "tools", "reasoning"],
    logoUrl: "https://example.com/openai.svg",
  },
  {
    id: "o3-mini",
    name: "o3-mini",
    provider: "OpenAI",
    description: "Fast reasoning",
    contextWindow: 200_000,
    capabilities: ["text", "reasoning", "code"],
  },
  {
    id: "claude-sonnet",
    name: "Claude Sonnet",
    provider: "Anthropic",
    description: "Balanced coding",
    contextWindow: 200_000,
    capabilities: ["text", "vision", "tools", "code"],
  },
  {
    id: "local-llama",
    name: "Local Llama",
    provider: "Custom",
    description: "Self-hosted",
    custom: true,
    available: false,
    capabilities: ["text"],
  },
];

describe("model selector helpers", () => {
  it("normalizes legacy label into name", () => {
    expect(normalizeModelOption({ id: "fast", label: "Fast", provider: "Demo" } as never).name).toBe(
      "Fast",
    );
  });

  it("formats context and price", () => {
    expect(formatContextWindow(1_048_576)).toBe("1M");
    expect(formatContextWindow(200_000)).toBe("200K");
    expect(formatModelPrice(2, 8)).toBe("$2/M in · $8/M out");
  });

  it("matches query and groups providers", () => {
    expect(modelMatchesQuery(MODELS[0], "vision")).toBe(true);
    expect(modelMatchesQuery(MODELS[2], "openai")).toBe(false);
    expect(groupModelsByProvider(MODELS).map((g) => g.provider)).toEqual([
      "OpenAI",
      "Anthropic",
      "Custom",
    ]);
  });
});

describe("ModelSelector", () => {
  it("shows the selected model in the trigger", () => {
    render(<ModelSelector models={MODELS} defaultValue="claude-sonnet" />);
    expect(screen.getByRole("button", { name: "Model" })).toHaveTextContent("Claude Sonnet");
  });

  it("selects a model in uncontrolled mode", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<ModelSelector models={MODELS} defaultValue="gpt-4.1" onValueChange={onValueChange} />);
    await user.click(screen.getByRole("button", { name: "Model" }));
    await user.click(await screen.findByRole("option", { name: /Claude Sonnet/i }));
    expect(onValueChange).toHaveBeenCalledWith("claude-sonnet");
    expect(screen.getByRole("button", { name: "Model" })).toHaveTextContent("Claude Sonnet");
  });

  it("selects from the keyboard and returns focus to the trigger", async () => {
    const user = userEvent.setup();
    const onModelSelect = vi.fn();
    render(<ModelSelector models={MODELS} showSearch={false} onModelSelect={onModelSelect} />);
    const trigger = screen.getByRole("button", { name: "Model" });
    trigger.focus();
    await user.keyboard("{Enter}");
    const first = await screen.findByRole("option", { name: "GPT-4.1" });
    expect(first).toHaveFocus();
    await user.keyboard("{Tab}{Tab}{Enter}");
    expect(onModelSelect).toHaveBeenCalledWith(expect.objectContaining({ id: "o3-mini" }));
    expect(trigger).toHaveFocus();
  });

  it("moves from search to the filtered results with the arrow keys", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<ModelSelector models={MODELS} onValueChange={onValueChange} />);
    await user.click(screen.getByRole("button", { name: "Model" }));
    await user.type(await screen.findByRole("textbox", { name: "Search models…" }), "claude");
    await user.keyboard("{ArrowDown}{Enter}");
    expect(onValueChange).toHaveBeenCalledWith("claude-sonnet");
  });

  it("supports controlled value", async () => {
    const user = userEvent.setup();
    function Harness() {
      const [value, setValue] = useState("o3-mini");
      return <ModelSelector models={MODELS} value={value} onValueChange={setValue} />;
    }
    render(<Harness />);
    expect(screen.getByRole("button", { name: "Model" })).toHaveTextContent("o3-mini");
    await user.click(screen.getByRole("button", { name: "Model" }));
    await user.click(await screen.findByRole("option", { name: /GPT-4\.1/i }));
    expect(screen.getByRole("button", { name: "Model" })).toHaveTextContent("GPT-4.1");
  });

  it("filters models with search", async () => {
    const user = userEvent.setup();
    render(<ModelSelector models={MODELS} defaultValue="gpt-4.1" defaultOpen />);
    const search = await screen.findByPlaceholderText("Search models…");
    await user.type(search, "claude");
    expect(screen.getByRole("option", { name: /Claude Sonnet/i })).toBeInTheDocument();
    expect(screen.queryByRole("option", { name: /o3-mini/i })).not.toBeInTheDocument();
  });

  it("toggles favorites", async () => {
    const user = userEvent.setup();
    const onFavoritesChange = vi.fn();
    render(
      <ModelSelector
        models={MODELS}
        defaultValue="gpt-4.1"
        defaultOpen
        onFavoritesChange={onFavoritesChange}
      />,
    );
    const option = await screen.findByRole("option", { name: /Claude Sonnet/i });
    await user.click(within(option).getByRole("button", { name: /Add Claude Sonnet to favorites/i }));
    expect(onFavoritesChange).toHaveBeenCalledWith(["claude-sonnet"]);
  });

  it("disables unavailable models", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <ModelSelector models={MODELS} defaultValue="gpt-4.1" defaultOpen onValueChange={onValueChange} />,
    );
    const option = await screen.findByRole("option", { name: /Local Llama/i });
    expect(option).toHaveAttribute("aria-disabled", "true");
    await user.click(option);
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it("groups by provider labels", async () => {
    render(<ModelSelector models={MODELS} defaultValue="gpt-4.1" defaultOpen />);
    expect(await screen.findByText("OpenAI")).toBeInTheDocument();
    expect(screen.getByText("Anthropic")).toBeInTheDocument();
  });

  it("opens popover and dialog variants", async () => {
    const user = userEvent.setup();
    const { unmount } = render(
      <ModelSelector models={MODELS} defaultValue="gpt-4.1" variant="popover" />,
    );
    await user.click(screen.getByRole("button", { name: "Model" }));
    expect(await screen.findByRole("listbox", { name: "Models" })).toBeInTheDocument();
    unmount();

    render(<ModelSelector models={MODELS} defaultValue="gpt-4.1" variant="dialog" />);
    await user.click(screen.getByRole("button", { name: "Model" }));
    expect(await screen.findByRole("dialog")).toBeInTheDocument();
  });

  it("tracks recently used after selection", async () => {
    const user = userEvent.setup();
    const onRecentChange = vi.fn();
    render(
      <ModelSelector
        models={MODELS}
        defaultValue="gpt-4.1"
        onRecentChange={onRecentChange}
        defaultOpen
      />,
    );
    await user.click(await screen.findByRole("option", { name: /o3-mini/i }));
    expect(onRecentChange).toHaveBeenCalledWith(["o3-mini"]);
  });
});
