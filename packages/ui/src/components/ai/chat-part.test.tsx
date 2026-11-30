import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { ChatMessageView } from "./chat-part";

it("preserves fenced code while highlighting TSX across partial responses", () => {
  const source = 'const enableDarkMode = () => setTheme("dark");';
  const message = { id: "reply", role: "assistant" as const, content: "```tsx\n" + source };
  const { container, rerender } = render(<ChatMessageView message={message} />);
  expect(container.querySelector("[data-code-token=keyword]")).toHaveTextContent("const");
  expect(container.querySelector("[data-code-token=string]")).toHaveTextContent('"dark"');
  expect(container.querySelector("code")?.textContent).toBe(source);
  rerender(<ChatMessageView message={{ ...message, content: message.content + "\n```" }} />);
  expect(container.querySelector("code")?.textContent).toBe(source);
  expect(screen.getByRole("button", { name: "Copy" })).toBeInTheDocument();
});

it("routes confirmation actions and custom tool output to the consumer", () => {
  const onDecision = vi.fn();
  render(
    <ChatMessageView
      message={{
        id: "actions",
        role: "assistant",
        content: "",
        data: [
          { type: "tool", name: "lookup" },
          { type: "confirmation", id: "save", title: "Save the file?" },
        ],
      }}
      renderTool={(tool) => <p>Result from {tool.name}</p>}
      onDecision={onDecision}
    />,
  );
  expect(screen.getByText("Result from lookup")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Approve" }));
  expect(onDecision).toHaveBeenCalledWith("save", true);
});
