import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ChatComposer } from "./chat-composer";

describe("ChatComposer", () => {
  it("submits the selected modes and model with the draft", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    const onWebSearchChange = vi.fn();
    render(
      <ChatComposer
        defaultValue="Compare search results"
        defaultModelId="example"
        webSearch={false}
        onWebSearchChange={onWebSearchChange}
        onSubmit={onSubmit}
      />,
    );
    const webSearch = screen.getByRole("button", { name: "Web search" });
    await user.click(webSearch);
    expect(onWebSearchChange).toHaveBeenCalledWith(true);
    expect(webSearch).toHaveAttribute("aria-pressed", "false");
    await user.click(screen.getByRole("button", { name: "Deep research" }));
    await user.click(screen.getByRole("button", { name: "Send" }));
    expect(onSubmit).toHaveBeenCalledWith({
      text: "Compare search results",
      attachments: [],
      modelId: "example",
      webSearch: false,
      deepResearch: true,
    });
  });

  it("attaches a clipboard file and allows removal", async () => {
    const user = userEvent.setup();
    const onAttachmentsChange = vi.fn();
    render(<ChatComposer accept="image/*" onAttachmentsChange={onAttachmentsChange} />);
    const image = new File(["image"], "snapshot.png", { type: "image/png" });
    const log = new File(["log"], "server.log", { type: "text/plain" });
    fireEvent.paste(screen.getByRole("textbox", { name: "Prompt" }), {
      clipboardData: { files: [image, log], getData: () => "" },
    });
    expect(screen.getByText("snapshot.png")).toBeInTheDocument();
    expect(screen.queryByText("server.log")).not.toBeInTheDocument();
    expect(onAttachmentsChange).toHaveBeenCalledWith([expect.objectContaining({ file: image })]);
    await user.click(screen.getByRole("button", { name: "Remove: snapshot.png" }));
    expect(screen.queryByText("snapshot.png")).not.toBeInTheDocument();
    expect(onAttachmentsChange).toHaveBeenLastCalledWith([]);
  });

  it("exposes stop during streaming and reports errors while preserving the draft", async () => {
    const user = userEvent.setup();
    const onStop = vi.fn();
    const { rerender } = render(
      <ChatComposer status="streaming" onStop={onStop} defaultValue="Try this" />,
    );
    expect(screen.getByRole("button", { name: "Web search" })).toBeDisabled();
    await user.click(screen.getByRole("button", { name: "Stop" }));
    expect(onStop).toHaveBeenCalledOnce();
    rerender(<ChatComposer status="error" errorMessage="Connection lost" />);
    expect(screen.getByRole("alert")).toHaveTextContent("Connection lost");
    const draft = screen.getByRole("textbox", { name: "Prompt" });
    expect(draft).toHaveValue("Try this");
    expect(draft).toHaveAccessibleDescription("Connection lost");
  });
});
