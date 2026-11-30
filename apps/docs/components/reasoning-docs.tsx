"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Button, Message, MessageContent, Reasoning, type ReasoningStatus } from "@dsnewline/ui";
import { CodeBlock } from "@/components/code-block";
import type { Locale } from "@/lib/i18n";

type Phase = "idle" | "think" | "stream" | "done" | "answer";

const PHASES: Phase[] = ["think", "stream", "done", "answer"];

const STREAM_EN = ["Scanning the docs", "Scanning the docs for checkout", "Scanning the docs for checkout failures"];
const STREAM_RU = ["Читаю документацию", "Ищу раздел checkout", "Сверяю примеры checkout"];

function ChatReplay({ locale }: { locale: Locale }) {
  const ru = locale === "ru";
  const [phase, setPhase] = useState<Phase>("idle");
  const [run, setRun] = useState(0);
  const [startedAt, setStartedAt] = useState<number | undefined>(undefined);

  useEffect(() => {
    if (phase === "idle") return;
    const delay = phase === "answer" ? 800 : 900;
    const index = PHASES.indexOf(phase);
    const timer = window.setTimeout(() => setPhase(PHASES[index + 1] ?? "idle"), delay);
    return () => window.clearTimeout(timer);
  }, [phase]);

  const playing = phase !== "idle";
  const running = phase === "think" || phase === "stream";
  const finished = phase === "idle" || phase === "answer" || phase === "done";
  const stream = ru ? STREAM_RU : STREAM_EN;
  const summary =
    phase === "think" ? stream[0] : phase === "stream" ? stream[1] : stream[2];
  const status: ReasoningStatus = running ? "running" : "complete";
  const completedAt = startedAt != null && finished && !running ? startedAt + 2400 : undefined;

  return (
    <div className="flex flex-col gap-4">
      <Message role="user">
        <MessageContent>{ru ? "Где в проекте ломается checkout?" : "Where does checkout break in this project?"}</MessageContent>
      </Message>
      <Reasoning
        key={run}
        title={running ? (ru ? "Думаю" : "Thinking") : ru ? "Думал" : "Thought"}
        summary={`- ${summary}\n- ${ru ? "Сверяю **TestResults**" : "Checking **TestResults** examples"}`}
        status={status}
        streaming={running}
        startedAt={startedAt}
        completedAt={finished ? completedAt : undefined}
        defaultOpen={running}
      />
      {finished ? (
        <Message role="assistant">
          <MessageContent>
            {ru
              ? "Ошибка в cache key: readCacheKey() возвращает undefined."
              : "The cache key test fails because readCacheKey() returns undefined."}
          </MessageContent>
        </Message>
      ) : null}
      <Button
        variant="outline"
        size="sm"
        className="self-start"
        disabled={playing && phase !== "answer"}
        onClick={() => {
          setRun((value) => value + 1);
          setStartedAt(Date.now());
          setPhase("think");
        }}
      >
        Replay
      </Button>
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

function StreamingSample({ ru }: { ru: boolean }) {
  const [startedAt, setStartedAt] = useState<number | undefined>(undefined);
  useEffect(() => {
    const timer = window.setTimeout(() => setStartedAt(Date.now()), 0);
    return () => window.clearTimeout(timer);
  }, []);
  return (
    <Reasoning
      title={ru ? "Думаю" : "Thinking"}
      summary={ru ? "Сканирую структуру репозитория" : "Scanning repository layout"}
      status="running"
      streaming
      startedAt={startedAt}
      defaultOpen
    />
  );
}

function Playground({ locale }: { locale: Locale }) {
  const ru = locale === "ru";
  const [status, setStatus] = useState<ReasoningStatus>("complete");
  const [open, setOpen] = useState(true);
  const [liveStart, setLiveStart] = useState<number | undefined>(undefined);

  return (
    <div className="not-prose flex flex-col gap-3">
      <div className="flex flex-wrap gap-3 text-sm">
        <label className="flex items-center gap-2">
          {ru ? "Статус" : "Status"}
          <select
            className="rounded-md border border-border bg-background px-2 py-1"
            value={status}
            onChange={(event) => {
              const next = event.target.value as ReasoningStatus;
              setStatus(next);
              setLiveStart(next === "running" ? Date.now() : undefined);
            }}
          >
            {["pending", "running", "complete", "error"].map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <label className="flex items-center gap-2">
          {ru ? "Открыто" : "Open"}
          <input
            type="checkbox"
            className="size-4 accent-[var(--primary)]"
            checked={open}
            onChange={(event) => setOpen(event.target.checked)}
          />
        </label>
      </div>
      <Reasoning
        title={ru ? "Думаю" : "Thinking"}
        summary={ru ? "Читаю индекс компонентов" : "Reading the component index"}
        status={status}
        streaming={status === "running"}
        startedAt={liveStart}
        duration={status === "complete" ? "1.5s" : undefined}
        open={open}
        onOpenChange={setOpen}
      />
    </div>
  );
}

const rows: Array<[string, string, string]> = [
  ["id", "string", "—"],
  ["title", "ReactNode", "—"],
  ["summary", "ReactNode", "—"],
  ["status", "pending | running | complete | error", "complete"],
  ["duration", "ReactNode", "—"],
  ["startedAt", "number | Date", "—"],
  ["completedAt", "number | Date", "—"],
  ["streaming", "boolean", "false"],
  ["open", "boolean", "—"],
  ["defaultOpen", "boolean", "false"],
  ["onOpenChange", "(open: boolean) => void", "—"],
  ["collapsible", "boolean", "true"],
  ["disabled", "boolean", "false"],
  ["autoCollapseOnComplete", "boolean", "true"],
  ["size", "sm | md | lg", "md"],
  ["variant", "default | minimal | card", "default"],
  ["className", "string", "—"],
  ["children", "ReactNode", "—"],
];

export function ReasoningDocs({ locale }: { locale: Locale }) {
  const ru = locale === "ru";
  return (
    <div className="prose-dsn">
      <h1>Reasoning</h1>
      <p>
        {ru
          ? "Поток рассуждения в стиле ChatGPT. В свёрнутом виде — одна строка: название, время и стрелка сразу после текста. В развёрнутом — краткое действие для пользователя, а не скрытая цепочка мыслей модели. Пока идёт поток, строка мерцает. Таймер живёт на startedAt и замирает после complete."
          : "ChatGPT-style reasoning. Collapsed, it is one line: name, elapsed time, and the chevron right after the text. Expanded, it shows a user-facing action summary, not hidden chain-of-thought. The title shimmers while streaming. The timer runs from startedAt and freezes on complete."}
      </p>

      <h2 id="preview">{ru ? "Чат" : "Full AI chat"}</h2>
      <p className="text-sm text-muted-foreground">Preview</p>
      <div className="not-prose my-3 max-w-md">
        <ChatReplay locale={locale} />
      </div>
      <p className="text-sm text-muted-foreground">Code</p>
      <CodeBlock
        code={`<Reasoning
  title="Thinking"
  summary="- Scanning the docs\\n- Checking **TestResults**"
  status="running"
  streaming
  startedAt={Date.now()}
  defaultOpen
/>`}
      />

      <h2 id="usage">{ru ? "Использование" : "Usage"}</h2>
      <p>
        {ru
          ? "Старый вызов с title и children по-прежнему работает. summary принимает markdown. После complete блок сворачивается сам, если autoCollapseOnComplete не выключен."
          : "The previous title and children call still works. summary accepts markdown. After complete the block collapses automatically unless autoCollapseOnComplete is turned off."}
      </p>

      <Example
        id="streaming"
        title="Streaming"
        code={`<Reasoning
  title="Thinking"
  summary="Scanning repository layout"
  status="running"
  streaming
  startedAt={Date.now()}
  defaultOpen
/>`}
      >
        <StreamingSample ru={ru} />
      </Example>

      <Example
        id="collapsed"
        title={ru ? "Свёрнуто после complete" : "Collapsed after complete"}
        code={`<Reasoning
  title="Thought"
  summary="Found checkout cache examples."
  status="complete"
  duration="2.1s"
/>`}
      >
        <Reasoning
          title={ru ? "Думал" : "Thought"}
          summary={ru ? "Нашёл примеры cache key для checkout." : "Found checkout cache examples."}
          status="complete"
          duration="2.1s"
        />
      </Example>

      <Example
        id="markdown"
        title={ru ? "Markdown в summary" : "Markdown summary"}
        code={`<Reasoning
  title="Thinking"
  summary="- Read **docs**\\n- Compare \`readCacheKey()\`"
  status="complete"
  duration="1.4s"
  defaultOpen
/>`}
      >
        <Reasoning
          title={ru ? "Думаю" : "Thinking"}
          summary={`- ${ru ? "Читаю **docs**" : "Read **docs**"}\n- Compare \`readCacheKey()\``}
          status="complete"
          duration="1.4s"
          defaultOpen
        />
      </Example>

      <Example
        id="controlled"
        title="Controlled"
        code={`const [open, setOpen] = useState(false);

<Reasoning
  title="Thinking"
  summary="Reviewing API table"
  open={open}
  onOpenChange={setOpen}
/>`}
      >
        <ControlledSample ru={ru} />
      </Example>

      <Example
        id="compact"
        title="Compact"
        code={`<Reasoning
  title="Thought"
  summary="Quick lint pass."
  size="sm"
  variant="card"
  duration="0.8s"
  status="complete"
/>`}
      >
        <Reasoning
          title={ru ? "Думал" : "Thought"}
          summary={ru ? "Быстрый прогон линтера." : "Quick lint pass."}
          size="sm"
          variant="card"
          duration="0.8s"
          status="complete"
        />
      </Example>

      <h2 id="playground">Playground</h2>
      <Playground locale={locale} />

      <h2 id="reference">API</h2>
      <p>
        {ru
          ? "Reasoning — корневой блок на AiTrace. ReasoningHeader, ReasoningContent и ReasoningTimer — составные части. Статус: pending, running, complete, error."
          : "Reasoning is the root block on AiTrace. ReasoningHeader, ReasoningContent, and ReasoningTimer are composition parts. Status is pending, running, complete, or error."}
      </p>
      <div className="dsn-scroll not-prose overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="py-2 pr-3 font-medium">Prop</th>
              <th className="py-2 pr-3 font-medium">Type</th>
              <th className="py-2 font-medium">{ru ? "По умолчанию" : "Default"}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([prop, type, fallback]) => (
              <tr key={prop} className="border-b border-border">
                <td className="py-2 pr-3 font-mono text-xs">{prop}</td>
                <td className="py-2 pr-3 text-muted-foreground">{type}</td>
                <td className="py-2 font-mono text-xs">{fallback}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ControlledSample({ ru }: { ru: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex flex-col gap-2">
      <Reasoning
        title={ru ? "Думаю" : "Thinking"}
        summary={ru ? "Сверяю таблицу API" : "Reviewing API table"}
        open={open}
        onOpenChange={setOpen}
        status="complete"
        duration="1.1s"
      />
      <Button variant="outline" size="sm" className="self-start" onClick={() => setOpen((value) => !value)}>
        {open ? (ru ? "Свернуть" : "Collapse") : ru ? "Развернуть" : "Expand"}
      </Button>
    </div>
  );
}
