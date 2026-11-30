import { describe, expect, it, vi } from "vitest";
import { useRef, useState } from "react";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  Queue,
  createQueueItem,
  queueItemFromSubmit,
  type QueueHandle,
  type QueueItemData,
} from "./queue";

const sample: QueueItemData[] = [
  createQueueItem({ id: "run-1", content: "Compile packages", status: "running", priority: "high" }),
  createQueueItem({ id: "pend-1", content: "Run lint", status: "pending" }),
  createQueueItem({
    id: "pend-2",
    content: "Typecheck",
    status: "pending",
    attachments: [{ id: "a1", name: "log.txt", mimeType: "text/plain", size: 2048 }],
  }),
];

describe("Queue", () => {
  it("renders running and pending sections with attachments", () => {
    render(<Queue title="Queue" defaultItems={sample} showAdd={false} />);
    expect(screen.getByText("Compile packages")).toBeInTheDocument();
    expect(screen.getByText("Run lint")).toBeInTheDocument();
    expect(screen.getByText("log.txt")).toBeInTheDocument();
    expect(screen.getByText("Running")).toBeInTheDocument();
    expect(screen.getByText("Pending")).toBeInTheDocument();
  });

  it("adds an item through the form and onAdd", async () => {
    const user = userEvent.setup();
    const onAdd = vi.fn();
    const onItemsChange = vi.fn();
    render(
      <Queue title="Queue" defaultItems={[]} onAdd={onAdd} onItemsChange={onItemsChange} addPlaceholder="Add to queue…" />,
    );
    await user.type(screen.getByPlaceholderText("Add to queue…"), "Ship docs");
    await user.click(screen.getByRole("button", { name: "Add" }));
    expect(onAdd).toHaveBeenCalledTimes(1);
    expect(onAdd.mock.calls[0]![0].content).toBe("Ship docs");
    expect(onItemsChange).toHaveBeenCalled();
    expect(screen.getByText("Ship docs")).toBeInTheDocument();
  });

  it("removes a pending item via callback", async () => {
    const user = userEvent.setup();
    const onRemove = vi.fn();
    render(<Queue title="Queue" defaultItems={sample} onRemove={onRemove} showAdd={false} />);
    const row = screen.getByText("Run lint").closest("[data-slot='queue-item']")!;
    await user.click(within(row).getByRole("button", { name: "Remove" }));
    expect(onRemove).toHaveBeenCalledWith("pend-1");
    expect(screen.queryByText("Run lint")).not.toBeInTheDocument();
  });

  it("pauses and resumes the running task", async () => {
    const user = userEvent.setup();
    const onPause = vi.fn();
    const onResume = vi.fn();
    render(
      <Queue title="Queue" defaultItems={sample} onPause={onPause} onResume={onResume} showAdd={false} />,
    );
    const running = screen.getByText("Compile packages").closest("[data-slot='queue-item']")!;
    await user.click(within(running).getByRole("button", { name: "Pause" }));
    expect(onPause).toHaveBeenCalledWith("run-1");
    const paused = screen.getByText("Compile packages").closest("[data-slot='queue-item']")!;
    expect(paused).toHaveAttribute("data-status", "paused");
    await user.click(within(paused).getByRole("button", { name: "Resume" }));
    expect(onResume).toHaveBeenCalledWith("run-1");
    expect(screen.getByText("Compile packages").closest("[data-slot='queue-item']")).toHaveAttribute(
      "data-status",
      "running",
    );
  });

  it("cancels and retries through callbacks", async () => {
    const user = userEvent.setup();
    const onCancel = vi.fn();
    const onRetry = vi.fn();
    render(
      <Queue title="Queue" defaultItems={sample} onCancel={onCancel} onRetry={onRetry} showAdd={false} />,
    );
    const running = screen.getByText("Compile packages").closest("[data-slot='queue-item']")!;
    await user.click(within(running).getByRole("button", { name: "Cancel" }));
    expect(onCancel).toHaveBeenCalledWith("run-1");
    const cancelled = screen.getByText("Compile packages").closest("[data-slot='queue-item']")!;
    expect(cancelled).toHaveAttribute("data-status", "cancelled");
    await user.click(within(cancelled).getByRole("button", { name: "Retry" }));
    expect(onRetry).toHaveBeenCalledWith("run-1");
    expect(screen.getByText("Compile packages").closest("[data-slot='queue-item']")).toHaveAttribute(
      "data-status",
      "pending",
    );
  });

  it("edits pending content and calls onEdit", async () => {
    const user = userEvent.setup();
    const onEdit = vi.fn();
    render(<Queue title="Queue" defaultItems={sample} onEdit={onEdit} showAdd={false} />);
    const row = screen.getByText("Run lint").closest("[data-slot='queue-item']")!;
    await user.click(within(row).getByRole("button", { name: "Edit" }));
    const input = within(row).getByRole("textbox", { name: "Edit" });
    await user.clear(input);
    await user.type(input, "Run eslint");
    await user.click(within(row).getByRole("button", { name: "Save" }));
    expect(onEdit).toHaveBeenCalledWith("pend-1", "Run eslint");
    expect(screen.getByText("Run eslint")).toBeInTheDocument();
  });

  it("reorders pending items via imperative helper and onReorder", () => {
    const onReorder = vi.fn();
    const onItemsChange = vi.fn();

    function Harness() {
      const ref = useRef<QueueHandle>(null);
      return (
        <div>
          <Queue
            ref={ref}
            title="Queue"
            defaultItems={sample}
            onReorder={onReorder}
            onItemsChange={onItemsChange}
            showAdd={false}
          />
          <button type="button" onClick={() => ref.current?.reorder("pend-2", "pend-1")}>
            Swap
          </button>
        </div>
      );
    }

    render(<Harness />);
    screen.getByRole("button", { name: "Swap" }).click();
    expect(onReorder).toHaveBeenCalledTimes(1);
    const next = onReorder.mock.calls[0]![0] as QueueItemData[];
    const pending = next.filter((item) => item.status === "pending");
    expect(pending.map((item) => item.id)).toEqual(["pend-2", "pend-1"]);
  });

  it("keeps edit mode for a stable id across list updates", async () => {
    const user = userEvent.setup();

    function Harness() {
      const [items, setItems] = useState(sample);
      return (
        <div>
          <Queue title="Queue" items={items} onItemsChange={setItems} showAdd={false} />
          <button
            type="button"
            onClick={() =>
              setItems((prev) =>
                prev.map((item) =>
                  item.id === "pend-1" ? { ...item, priority: item.priority === "high" ? "normal" : "high" } : item,
                ),
              )
            }
          >
            Bump
          </button>
        </div>
      );
    }

    render(<Harness />);
    const row = screen.getByText("Run lint").closest("[data-slot='queue-item']")!;
    await user.click(within(row).getByRole("button", { name: "Edit" }));
    expect(screen.getByRole("textbox", { name: "Edit" })).toHaveValue("Run lint");
    await user.click(screen.getByRole("button", { name: "Bump" }));
    expect(screen.getByRole("textbox", { name: "Edit" })).toHaveValue("Run lint");
  });

  it("maps prompt submit payloads without an AI SDK", () => {
    const item = queueItemFromSubmit({
      text: "Explain cache miss",
      modelId: "local-model",
      attachments: [{ id: "f1", name: "trace.json", mimeType: "application/json", size: 12 }],
      priority: "high",
    });
    expect(item.content).toBe("Explain cache miss");
    expect(item.modelId).toBe("local-model");
    expect(item.status).toBe("pending");
    expect(item.priority).toBe("high");
    expect(item.attachments?.[0]?.name).toBe("trace.json");
    expect(item.id).toBeTruthy();
  });

  it("retains consecutive imperative edits made in one event", async () => {
    const user = userEvent.setup();
    function Harness() {
      const queue = useRef<QueueHandle>(null);
      return (
        <>
          <Queue ref={queue} />
          <button type="button" onClick={() => {
            queue.current?.addItem(createQueueItem({ content: "First" }));
            queue.current?.addItem(createQueueItem({ content: "Second" }));
          }}>Add batch</button>
        </>
      );
    }
    render(<Harness />);
    await user.click(screen.getByRole("button", { name: "Add batch" }));
    expect(screen.getByText("First")).toBeInTheDocument();
    expect(screen.getByText("Second")).toBeInTheDocument();
  });
});
