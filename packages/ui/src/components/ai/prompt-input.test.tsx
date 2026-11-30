import { describe, expect, it, vi } from "vitest";
import { useState } from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  PromptInput,
  type PromptAttachment,
  type PromptSubmitPayload,
  type PromptVoiceAdapter,
} from "./prompt-input";

describe("PromptInput", () => {
  it("submits text and attachments via onSubmit payload", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn<(payload: PromptSubmitPayload) => void>();
    const attachment: PromptAttachment = {
      id: "a1",
      name: "note.txt",
      mimeType: "text/plain",
      size: 12,
    };

    function Harness() {
      const [value, setValue] = useState("Hello deploy");
      return (
        <PromptInput
          value={value}
          onValueChange={setValue}
          defaultAttachments={[attachment]}
          modelId="gpt-fast"
          onSubmit={onSubmit}
          submitLabel="Send"
        />
      );
    }

    render(<Harness />);
    await user.click(screen.getByRole("button", { name: "Send" }));
    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(onSubmit.mock.calls[0]?.[0]).toEqual({
      text: "Hello deploy",
      modelId: "gpt-fast",
      attachments: [attachment],
    });
    expect(screen.getByRole("textbox", { name: "Prompt" })).toHaveValue("");
    expect(screen.queryByText("note.txt")).not.toBeInTheDocument();
  });

  it("calls onStop while streaming instead of submit", async () => {
    const user = userEvent.setup();
    const onStop = vi.fn();
    const onSubmit = vi.fn();
    render(
      <PromptInput
        defaultValue="still generating"
        status="streaming"
        onStop={onStop}
        onSubmit={onSubmit}
        stopLabel="Stop"
      />,
    );
    await user.click(screen.getByRole("button", { name: "Stop" }));
    expect(onStop).toHaveBeenCalledTimes(1);
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("attaches files from the picker and removes them", async () => {
    const user = userEvent.setup();
    const onAttachmentsChange = vi.fn<(items: PromptAttachment[]) => void>();

    function Harness() {
      const [attachments, setAttachments] = useState<PromptAttachment[]>([]);
      return (
        <PromptInput
          attachments={attachments}
          onAttachmentsChange={(next) => {
            onAttachmentsChange(next);
            setAttachments(next);
          }}
          attachLabel="Attach"
        />
      );
    }

    render(<Harness />);

    const file = new File(["hello"], "hello.png", { type: "image/png" });
    const input = document.querySelector('input[type="file"]') as HTMLInputElement;
    expect(input).toBeTruthy();
    await user.upload(input, file);

    await waitFor(() => {
      expect(screen.getByText("hello.png")).toBeInTheDocument();
    });
    expect(onAttachmentsChange.mock.calls.at(-1)?.[0]?.[0]?.name).toBe("hello.png");

    await user.click(screen.getByRole("button", { name: /Remove: hello\.png/i }));
    await waitFor(() => {
      expect(screen.queryByText("hello.png")).not.toBeInTheDocument();
    });
    expect(onAttachmentsChange.mock.calls.at(-1)?.[0]).toEqual([]);
  });

  it("applies file picker restrictions to drops and sends the original File", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    const image = new File(["image"], "first.png", { type: "image/png" });
    const { container } = render(<PromptInput accept="image/*" multiple={false} onSubmit={onSubmit} />);
    fireEvent.drop(container.querySelector("form")!, {
      dataTransfer: { files: [
        new File(["log"], "server.txt", { type: "text/plain" }),
        image,
        new File(["image"], "second.png", { type: "image/png" }),
      ] },
    });
    expect(screen.getByText("first.png")).toBeInTheDocument();
    expect(screen.queryByText("second.png")).not.toBeInTheDocument();
    expect(screen.queryByText("server.txt")).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Send" }));
    expect(onSubmit.mock.calls[0]?.[0].attachments[0].file).toBe(image);
  });

  it("selects a tool from the menu", async () => {
    const user = userEvent.setup();
    const onToolSelect = vi.fn();
    render(
      <PromptInput
        toolsLabel="Tools"
        tools={[
          { id: "web", label: "Web search" },
          { id: "code", label: "Code interpreter" },
        ]}
        onToolSelect={onToolSelect}
      />,
    );
    await user.click(screen.getByRole("button", { name: "Tools" }));
    await user.click(screen.getByRole("menuitem", { name: /Web search/i }));
    expect(onToolSelect).toHaveBeenCalledWith("web");
  });

  it("toggles the voice adapter and appends transcripts", async () => {
    const user = userEvent.setup();
    const onVoiceTranscript = vi.fn();
    const stop = vi.fn();
    let listening = false;

    function Harness() {
      const [, setTick] = useState(0);
      const adapter: PromptVoiceAdapter = {
        get listening() {
          return listening;
        },
        start: ({ onTranscript } = { onTranscript: () => undefined }) => {
          listening = true;
          setTick((n) => n + 1);
          onTranscript?.("spoken words");
        },
        stop: () => {
          listening = false;
          stop();
          setTick((n) => n + 1);
        },
      };
      return (
        <PromptInput
          defaultValue=""
          voiceAdapter={adapter}
          onVoiceTranscript={onVoiceTranscript}
          voiceLabel="Voice input"
        />
      );
    }

    render(<Harness />);
    await user.click(screen.getByRole("button", { name: "Voice input" }));
    expect(onVoiceTranscript).toHaveBeenCalledWith("spoken words");
    expect(screen.getByRole("textbox", { name: "Prompt" })).toHaveValue("spoken words");
    await user.click(screen.getByRole("button", { name: "Voice input" }));
    expect(stop).toHaveBeenCalledTimes(1);
  });

  it("submits on Enter and keeps Shift+Enter as newline", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<PromptInput defaultValue="line" onSubmit={onSubmit} submitMode="enter" />);
    const field = screen.getByRole("textbox", { name: "Prompt" });
    await user.type(field, "{Shift>}{Enter}{/Shift}");
    expect(onSubmit).not.toHaveBeenCalled();
    await user.type(field, "{Enter}");
    expect(onSubmit).toHaveBeenCalledTimes(1);
  });
});
