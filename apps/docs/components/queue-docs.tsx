"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  Button,
  Message,
  MessageContent,
  PromptInput,
  Queue,
  createQueueItem,
  queueItemFromSubmit,
  type QueueHandle,
  type QueueItemData,
  type QueueItemStatus,
} from "@dsnewline/ui";
import { CodeBlock } from "@/components/code-block";
import type { Locale } from "@/lib/i18n";

type Phase = "done" | "boot" | "run" | "pause" | "resume" | "next" | "error" | "retry" | "finish";

const PHASES: Phase[] = ["boot", "run", "pause", "resume", "next", "error", "retry", "finish", "done"];
const PHASE_STATUSES: Partial<Record<Phase, Record<string, QueueItemStatus>>> = {
  pause: { "q-run": "paused" },
  resume: { "q-run": "running" },
  next: { "q-run": "completed", "q-lint": "running" },
  error: { "q-lint": "error" },
  retry: { "q-lint": "pending" },
  finish: { "q-lint": "completed", "q-docs": "running" },
  done: { "q-docs": "completed" },
};

function seed(ru: boolean): QueueItemData[] {
  return [
    createQueueItem({
      id: "q-run",
      content: ru ? "Собрать packages/ui" : "Build packages/ui",
      status: "running",
      priority: "high",
    }),
    createQueueItem({
      id: "q-lint",
      content: ru ? "Прогнать lint" : "Run lint",
      status: "pending",
    }),
    createQueueItem({
      id: "q-docs",
      content: ru ? "Обновить Queue docs" : "Update Queue docs",
      status: "pending",
      attachments: [
        { id: "att-1", name: "queue.tsx", mimeType: "text/tsx", size: 18432 },
        { id: "att-2", name: "preview.png", mimeType: "image/png", size: 90210 },
      ],
    }),
  ];
}

function ChatReplay({ locale }: { locale: Locale }) {
  const ru = locale === "ru";
  const [phase, setPhase] = useState<Phase>("done");
  const [run, setRun] = useState(0);
  const [items, setItems] = useState(() => seed(ru));
  const queueRef = useRef<QueueHandle>(null);

  useEffect(() => {
    if (phase === "done") return;
    const delay = phase === "finish" ? 700 : 850;
    const index = PHASES.indexOf(phase);
    const timer = window.setTimeout(() => {
      const next = PHASES[index + 1] ?? "done";
      const statuses = PHASE_STATUSES[next];
      if (statuses) {
        setItems((previous) =>
          previous.map((item) => {
            const status = statuses[item.id];
            return status ? { ...item, status } : item;
          }),
        );
      }
      setPhase(next);
    }, delay);
    return () => window.clearTimeout(timer);
  }, [phase]);

  const playing = phase !== "done";

  return (
    <div className="flex flex-col gap-4">
      <Message role="user">
        <MessageContent>
          {ru ? "Поставь в очередь сборку, lint и docs." : "Queue the build, lint, and docs update."}
        </MessageContent>
      </Message>
      <Queue
        key={run}
        ref={queueRef}
        title={ru ? "Очередь" : "Queue"}
        items={items}
        onItemsChange={setItems}
        onPause={(id) => setItems((prev) => prev.map((item) => (item.id === id ? { ...item, status: "paused" } : item)))}
        onResume={(id) => setItems((prev) => prev.map((item) => (item.id === id ? { ...item, status: "running" } : item)))}
        onCancel={(id) =>
          setItems((prev) => prev.map((item) => (item.id === id ? { ...item, status: "cancelled" } : item)))
        }
        onRetry={(id) => setItems((prev) => prev.map((item) => (item.id === id ? { ...item, status: "pending" } : item)))}
        emptyLabel={ru ? "Очередь пуста" : "Queue is empty"}
        addPlaceholder={ru ? "Добавить в очередь…" : "Add to queue…"}
        showAdd={!playing}
      />
      <Button
        variant="outline"
        size="sm"
        className="self-start"
        disabled={playing}
        onClick={() => {
          setRun((value) => value + 1);
          setItems(seed(ru));
          setPhase("boot");
        }}
      >
        Replay
      </Button>
    </div>
  );
}

function LiveQueue({ locale }: { locale: Locale }) {
  const ru = locale === "ru";
  const [items, setItems] = useState<QueueItemData[]>(() => seed(ru));
  const queueRef = useRef<QueueHandle>(null);
  const log = useMemo(() => items.map((item) => `${item.status}:${item.content}`).join(" · "), [items]);

  return (
    <div className="flex flex-col gap-3">
      <Queue
        ref={queueRef}
        title={ru ? "Живая очередь" : "Live queue"}
        items={items}
        onItemsChange={setItems}
        onPause={(id) => setItems((prev) => prev.map((item) => (item.id === id ? { ...item, status: "paused" } : item)))}
        onResume={(id) => setItems((prev) => prev.map((item) => (item.id === id ? { ...item, status: "running" } : item)))}
        onCancel={(id) =>
          setItems((prev) => prev.map((item) => (item.id === id ? { ...item, status: "cancelled" } : item)))
        }
        onRetry={(id) => setItems((prev) => prev.map((item) => (item.id === id ? { ...item, status: "pending" } : item)))}
        emptyLabel={ru ? "Очередь пуста" : "Queue is empty"}
        addPlaceholder={ru ? "Добавить в очередь…" : "Add to queue…"}
      />
      <div className="flex flex-wrap gap-2">
        <Button
          size="sm"
          variant="outline"
          disabled={items.filter((item) => item.status === "pending").length < 2}
          onClick={() => {
            const pending = items.filter((item) => item.status === "pending");
            if (pending.length < 2) return;
            queueRef.current?.reorder(pending[0]!.id, pending[pending.length - 1]!.id);
          }}
        >
          {ru ? "Поменять местами ожидающие задачи" : "Swap pending tasks"}
        </Button>
      </div>
      <PromptInput
        placeholder={ru ? "Сообщение для очереди" : "Message to queue"}
        submitLabel={ru ? "В очередь" : "Enqueue"}
        onSubmit={(payload) => setItems((previous) => [...previous, queueItemFromSubmit(payload)])}
      />
      <p className="text-xs text-muted-foreground">{log || (ru ? "пусто" : "empty")}</p>
    </div>
  );
}

function Example({ id, title, children, code }: { id: string; title: string; children: ReactNode; code: string }) {
  return (
    <section>
      <h2 id={id}>{title}</h2>
      <p className="text-sm text-muted-foreground">Preview</p>
      <div className="not-prose my-3 max-w-md">{children}</div>
      <p className="text-sm text-muted-foreground">Code</p>
      <CodeBlock code={code} />
    </section>
  );
}

const rows: Array<[string, string, string]> = [
  ["items", "QueueItemData[]", "controlled"],
  ["defaultItems", "QueueItemData[]", "[]"],
  ["onItemsChange", "(items) => void", "—"],
  ["onAdd / onRemove / onEdit", "callbacks", "—"],
  ["onReorder", "(items) => void", "—"],
  ["onPause / onResume / onCancel / onRetry", "(id) => void", "—"],
  ["reorderable", "boolean", "true"],
  ["editable", "boolean", "true"],
  ["showAdd", "boolean", "true"],
  ["maxHeight", "number | string", "280"],
  ["title", "ReactNode", "—"],
  ["emptyLabel", "ReactNode", "Queue is empty"],
  ["QueueItemData.modelId", "string", "—"],
  ["ref", "QueueHandle", "addItem, removeItem, updateItem, reorder, clear, getItems"],
];

export function QueueDocs({ locale }: { locale: Locale }) {
  const ru = locale === "ru";
  return (
    <div className="prose-dsn">
      <h1>Queue</h1>
      <p>
        {ru
          ? "Компактная очередь сообщений и задач в стиле Cursor: текущий running-элемент, pending-список с DnD, приоритеты, вложения, pause/resume/cancel/retry. Состояние списка controlled/uncontrolled; правка строки держится по стабильному id."
          : "A compact Cursor-style message/task queue: the running item, a pending list with DnD, priorities, attachments, and pause/resume/cancel/retry. Items are controlled or uncontrolled; edit state sticks to a stable id."}
      </p>

      <h2 id="preview">{ru ? "Чат" : "Full AI chat"}</h2>
      <p className="text-sm text-muted-foreground">Preview</p>
      <div className="not-prose my-3 max-w-md">
        <ChatReplay locale={locale} />
      </div>
      <p className="text-sm text-muted-foreground">Code</p>
      <CodeBlock
        code={`<Queue
  title="Queue"
  items={items}
  onItemsChange={setItems}
  onPause={pause}
  onResume={resume}
  onCancel={cancel}
  onRetry={retry}
/>`}
      />

      <Example
        id="live"
        title={ru ? "Live + Prompt enqueue" : "Live + Prompt enqueue"}
        code={`<PromptInput
  submitLabel="Enqueue"
  onSubmit={(payload) => setItems((prev) => [...prev, queueItemFromSubmit(payload)])}
/>`}
      >
        <LiveQueue locale={locale} />
      </Example>

      <Example
        id="uncontrolled"
        title={ru ? "Uncontrolled" : "Uncontrolled"}
        code={`<Queue
  title="Queue"
  defaultItems={[
    { id: "1", content: "Build", status: "running", priority: "high" },
    { id: "2", content: "Lint", status: "pending" },
  ]}
  onItemsChange={console.log}
/>`}
      >
        <Queue
          title={ru ? "Очередь" : "Queue"}
          defaultItems={[
            createQueueItem({ id: "u1", content: ru ? "Сборка" : "Build", status: "running", priority: "high" }),
            createQueueItem({ id: "u2", content: "Lint", status: "pending" }),
          ]}
          emptyLabel={ru ? "Очередь пуста" : "Queue is empty"}
          addPlaceholder={ru ? "Добавить…" : "Add…"}
        />
      </Example>

      <h2 id="api">API</h2>
      <p>
        {ru
          ? "Функция queueItemFromSubmit создаёт задачу из текста, вложений и идентификатора модели в PromptSubmitPayload."
          : "queueItemFromSubmit builds a task from the text, attachments, and model ID in PromptSubmitPayload."}
      </p>
      <div className="dsn-scroll not-prose overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-muted-foreground">
              <th className="py-2 pr-4 font-medium">Prop</th>
              <th className="py-2 pr-4 font-medium">Type</th>
              <th className="py-2 font-medium">Default</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([prop, type, def]) => (
              <tr key={prop} className="border-t border-border">
                <td className="py-2 pr-4 font-mono text-xs">{prop}</td>
                <td className="py-2 pr-4 font-mono text-xs text-muted-foreground">{type}</td>
                <td className="py-2 font-mono text-xs text-muted-foreground">{def}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 id="exports">Exports</h2>
      <CodeBlock
        code={`import {
  Queue,
  QueueItem,
  QueueSection,
  QueueAttachments,
  QueueEmpty,
  createQueueItem,
  queueItemFromSubmit,
  type QueueItemData,
  type QueueHandle,
} from "@dsnewline/ui";`}
      />
    </div>
  );
}
