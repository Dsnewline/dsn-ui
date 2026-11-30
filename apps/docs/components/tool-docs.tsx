"use client";

import { useEffect, useState, type ReactNode } from "react";
import {
  Button,
  Message,
  MessageContent,
  Tool,
  ToolGroup,
  toolPropsFromAiSdk,
  type ToolCallStatus,
  type ToolType,
} from "@dsnewline/ui";
import { CodeBlock } from "@/components/code-block";
import type { Locale } from "@/lib/i18n";

type Phase = "done" | "n1" | "n1done" | "n2" | "n2done" | "n3" | "n3done" | "answer";

const PHASES: Phase[] = ["n1", "n1done", "n2", "n2done", "n3", "n3done", "answer", "done"];

const chart =
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="88"><rect width="320" height="88" fill="#e7e5e4"/><rect x="20" y="48" width="28" height="24" fill="#78716c"/><rect x="56" y="32" width="28" height="40" fill="#a8a29e"/><rect x="92" y="18" width="28" height="54" fill="#57534e"/></svg>`,
  );

function ChatReplay({ locale }: { locale: Locale }) {
  const ru = locale === "ru";
  const [phase, setPhase] = useState<Phase>("done");
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (phase === "done") return;
    const delay = phase === "answer" ? 700 : 900;
    const index = PHASES.indexOf(phase);
    const timer = window.setTimeout(() => setPhase(PHASES[index + 1] ?? "done"), delay);
    return () => window.clearTimeout(timer);
  }, [phase]);

  const playing = phase !== "done";
  const showNpm = phase === "done" || phase === "answer" || ["n2", "n2done", "n3", "n3done"].includes(phase);
  const showPnpm = phase === "done" || phase === "answer" || phase === "n3" || phase === "n3done";
  const showAnswer = phase === "done" || phase === "answer";

  return (
    <div className="flex flex-col gap-4">
      <Message role="user">
        <MessageContent>{ru ? "Какие версии установлены?" : "Which versions are installed?"}</MessageContent>
      </Message>
      <ToolGroup key={run}>
        <Tool
          id="node"
          type="terminal"
          name="node --version"
          status={phase === "n1" ? "running" : "success"}
          input="node --version"
          output={phase === "n1" ? undefined : "v22.14.0"}
          duration={phase === "n1" ? undefined : "120ms"}
          defaultOpen
        />
        {showNpm ? (
          <Tool
            id="npm"
            type="terminal"
            name="npm --version"
            status={phase === "n2" ? "running" : "success"}
            input="npm --version"
            output={phase === "n2" ? undefined : "10.9.2"}
            duration={phase === "n2" ? undefined : "180ms"}
            defaultOpen={phase !== "n2"}
          />
        ) : null}
        {showPnpm ? (
          <Tool
            id="pnpm"
            type="terminal"
            name="pnpm --version"
            status={phase === "n3" ? "running" : "error"}
            input="pnpm --version"
            error={phase === "n3" ? undefined : "command not found: pnpm"}
            defaultOpen
          />
        ) : null}
      </ToolGroup>
      {showAnswer ? (
        <p className="text-sm text-foreground">
          {ru
            ? "Node v22.14.0 и npm 10.9.2 установлены. pnpm нет в PATH."
            : "Node v22.14.0 and npm 10.9.2 are installed. pnpm is not on PATH."}
        </p>
      ) : null}
      <Button
        variant="outline"
        size="sm"
        className="self-start"
        disabled={playing && phase !== "answer"}
        onClick={() => {
          setRun((value) => value + 1);
          setPhase("n1");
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

function ApprovalExample() {
  const [status, setStatus] = useState<ToolCallStatus>("approval-required");
  return (
    <Tool
      id="deploy"
      type="terminal"
      name="npm publish"
      description="Publishes the package to the registry."
      status={status}
      input="npm publish"
      output={status === "approved" ? "Published @dsnewline/ui@0.1.0" : undefined}
      onApprove={() => setStatus("approved")}
      onReject={() => setStatus("rejected")}
      defaultOpen
    />
  );
}

function StreamingExample() {
  const [output, setOutput] = useState("");
  useEffect(() => {
    const chunks = ["v", "22", ".", "14", ".0"];
    let index = 0;
    const timer = window.setInterval(() => {
      setOutput((current) => current + (chunks[index] ?? ""));
      index += 1;
      if (index >= chunks.length) window.clearInterval(timer);
    }, 280);
    return () => window.clearInterval(timer);
  }, []);
  return (
    <Tool
      id="stream-node"
      type="terminal"
      name="node --version"
      status={output.length < 7 ? "streaming" : "success"}
      streaming={output.length < 7}
      input="node --version"
      output={output}
      defaultOpen
    />
  );
}

function Playground({ locale }: { locale: Locale }) {
  const ru = locale === "ru";
  const [status, setStatus] = useState<ToolCallStatus>("running");
  const [type, setType] = useState<ToolType>("terminal");
  const [open, setOpen] = useState(true);
  return (
    <div className="not-prose flex flex-col gap-3">
      <div className="flex flex-wrap gap-3 text-sm">
        <label className="flex items-center gap-2">
          {ru ? "Статус" : "Status"}
          <select className="rounded-md border border-border bg-background px-2 py-1" value={status} onChange={(event) => setStatus(event.target.value as ToolCallStatus)}>
            {["pending", "running", "streaming", "success", "error", "cancelled", "retrying", "approval-required", "approved", "rejected"].map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <label className="flex items-center gap-2">
          {ru ? "Тип" : "Type"}
          <select className="rounded-md border border-border bg-background px-2 py-1" value={type} onChange={(event) => setType(event.target.value as ToolType)}>
            {["terminal", "web-search", "file", "api", "database", "code", "image", "mcp", "browser", "custom"].map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
      </div>
      <Tool
        id="playground"
        type={type}
        status={status}
        name={type === "terminal" ? "node --version" : "lookup"}
        input={type === "terminal" ? "node --version" : '{ "q": "cache key" }'}
        output={status === "error" || status === "approval-required" ? undefined : "v22.14.0"}
        error={status === "error" ? "command not found" : undefined}
        open={open}
        onOpenChange={setOpen}
        copyable
        retryable
        cancellable
        onRetry={() => setStatus("retrying")}
        onCancel={() => setStatus("cancelled")}
        onApprove={() => setStatus("approved")}
        onReject={() => setStatus("rejected")}
      />
    </div>
  );
}

const rows: Array<[string, string, string]> = [
  ["id", "string", "—"],
  ["name", "ReactNode", "—"],
  ["title", "ReactNode", "—"],
  ["description", "ReactNode", "—"],
  ["type", "terminal | web-search | file | api | database | code | image | mcp | browser | custom", "custom"],
  ["status", "pending | running | streaming | success | complete | error | cancelled | retrying | approval-required | approved | rejected", "success"],
  ["input", "unknown", "—"],
  ["output", "unknown", "—"],
  ["error", "ReactNode", "—"],
  ["icon", "ReactNode", "—"],
  ["size", "sm | md | lg", "md"],
  ["variant", "default | minimal | timeline | card", "default"],
  ["open", "boolean", "—"],
  ["defaultOpen", "boolean", "false"],
  ["onOpenChange", "(open: boolean) => void", "—"],
  ["collapsible", "boolean", "true"],
  ["disabled", "boolean", "false"],
  ["streaming", "boolean", "false"],
  ["duration", "ReactNode", "—"],
  ["startedAt", "number | Date", "—"],
  ["completedAt", "number | Date", "—"],
  ["showInput", "boolean", "true"],
  ["showOutput", "boolean", "true"],
  ["showStatus", "boolean", "true"],
  ["showDuration", "boolean", "true"],
  ["autoExpandOnError", "boolean", "true"],
  ["autoCollapseOnComplete", "boolean", "false"],
  ["copyable", "boolean", "false"],
  ["retryable", "boolean", "false"],
  ["cancellable", "boolean", "false"],
  ["onRetry", "() => void", "—"],
  ["onCancel", "() => void", "—"],
  ["onApprove", "() => void", "—"],
  ["onReject", "() => void", "—"],
  ["renderInput", "(input: unknown) => ReactNode", "—"],
  ["renderOutput", "(output: unknown) => ReactNode", "—"],
  ["renderError", "(error: ReactNode) => ReactNode", "—"],
  ["className", "string", "—"],
  ["children", "ReactNode", "—"],
  ["ref", "Ref<HTMLDivElement>", "—"],
];

export function ToolDocs({ locale }: { locale: Locale }) {
  const ru = locale === "ru";
  const sdk = toolPropsFromAiSdk({
    type: "tool-readFile",
    toolCallId: "call_1",
    state: "output-available",
    input: { path: "package.json" },
    output: '{ "name": "@dsnewline/ui" }',
  });

  return (
    <div className="prose-dsn">
      <h1>Tool</h1>
      <p>
        {ru
          ? "Вызовы инструментов агента внутри сообщения. Контейнер прозрачный, каждый вызов раскрывается отдельно, линия тянется по высоте результата. Компонент не зависит от AI SDK: состояние передаёт приложение."
          : "Agent tool calls inside a message. The container is transparent, each call opens on its own, and the line follows the result. The component does not depend on an AI SDK: the app owns the state."}
      </p>

      <h2 id="preview">{ru ? "Чат" : "Full AI chat"}</h2>
      <p className="text-sm text-muted-foreground">Preview</p>
      <div className="not-prose my-3 max-w-md">
        <ChatReplay locale={locale} />
      </div>
      <p className="text-sm text-muted-foreground">Code</p>
      <CodeBlock
        code={`<ToolGroup>
  <Tool id="node" type="terminal" name="node --version" status="success" input="node --version" output="v22.14.0" duration="120ms" defaultOpen />
  <Tool id="npm" type="terminal" name="npm --version" status="success" input="npm --version" output="10.9.2" duration="180ms" />
  <Tool id="pnpm" type="terminal" name="pnpm --version" status="error" input="pnpm --version" error="command not found: pnpm" />
</ToolGroup>`}
      />

      <h2 id="usage">{ru ? "Использование" : "Usage"}</h2>
      <p>
        {ru
          ? "Старый вызов с name, ToolInput и ToolOutput по-прежнему работает. status=\"complete\" совпадает с success. Несколько вызовов кладите в ToolGroup и храните открытие по id."
          : "The previous name, ToolInput, and ToolOutput call still works. status=\"complete\" matches success. Put several calls in ToolGroup and keep open state on a stable id."}
      </p>
      <CodeBlock
        code={`import { Tool, ToolGroup, toolPropsFromAiSdk } from "@dsnewline/ui";

const props = toolPropsFromAiSdk(part);
<ToolGroup>
  <Tool {...props} type="file" defaultOpen />
</ToolGroup>`}
      />

      <Example
        id="terminal"
        title="Terminal"
        code={`<Tool id="node" type="terminal" name="node --version" status="success" input="node --version" output="v22.14.0" defaultOpen />`}
      >
        <Tool id="node-ex" type="terminal" name="node --version" status="success" input="node --version" output="v22.14.0" duration="120ms" defaultOpen />
      </Example>

      <Example
        id="web-search"
        title="Web search"
        code={`<Tool type="web-search" name="Search next.js image cache" status="success" input="next.js image cache key" output="Cache key includes the commit hash." defaultOpen />`}
      >
        <Tool type="web-search" name="Search next.js image cache" status="success" input="next.js image cache key" output="Cache key includes the commit hash." defaultOpen />
      </Example>

      <Example
        id="file"
        title="File"
        code={`<Tool type="file" name="Read package.json" status="success" input="package.json" output='{ "name": "@dsnewline/ui" }' defaultOpen />`}
      >
        <Tool type="file" name="Read package.json" status="success" input="package.json" output='{ "name": "@dsnewline/ui" }' defaultOpen />
      </Example>

      <Example
        id="api"
        title="API"
        code={`<Tool type="api" name="GET /registry.json" status="success" input="GET /registry.json" output="200 OK" defaultOpen />`}
      >
        <Tool type="api" name="GET /registry.json" status="success" input="GET /registry.json" output="200 OK" duration="86ms" defaultOpen />
      </Example>

      <Example
        id="database"
        title="Database"
        code={`<Tool type="database" name="Select versions" status="success" input="select name, version from tools" output="node | 22.14.0" defaultOpen />`}
      >
        <Tool type="database" name="Select versions" status="success" input="select name, version from tools" output="node | 22.14.0" defaultOpen />
      </Example>

      <Example
        id="code"
        title="Code"
        code={`<Tool type="code" name="Run snippet" status="success" input="console.log(process.version)" output="v22.14.0" defaultOpen />`}
      >
        <Tool type="code" name="Run snippet" status="success" input="console.log(process.version)" output="v22.14.0" defaultOpen />
      </Example>

      <Example
        id="image"
        title="Image"
        code={`<Tool type="image" name="Generate build chart" status="success" defaultOpen><img alt="Build chart" src={chart} /></Tool>`}
      >
        <Tool type="image" name="Generate build chart" status="success" input="bar chart of install, compile, images" defaultOpen>
          <img alt="Build chart" src={chart} className="mt-2 max-w-full rounded-md" />
        </Tool>
      </Example>

      <Example
        id="mcp"
        title="MCP"
        code={`<Tool type="mcp" name="search_files" status="success" input='{ "query": "cacheKey" }' output="next.config.ts" defaultOpen />`}
      >
        <Tool type="mcp" name="search_files" status="success" input='{ "query": "cacheKey" }' output="next.config.ts" defaultOpen />
      </Example>

      <Example
        id="browser"
        title="Browser"
        code={`<Tool type="browser" name="Click Deploy" status="success" input="button[name=Deploy]" output="Clicked Deploy" defaultOpen />`}
      >
        <Tool type="browser" name="Click Deploy" status="success" input="button[name=Deploy]" output="Clicked Deploy" defaultOpen />
      </Example>

      <Example
        id="custom"
        title="Custom"
        code={`<Tool type="custom" name="lookupOrder" status="success" input='{ "id": "ord_1" }' output="paid" defaultOpen />`}
      >
        <Tool type="custom" name="lookupOrder" status="success" input={{ id: "ord_1" }} output="paid" defaultOpen />
      </Example>

      <Example
        id="multiple"
        title="Multiple"
        code={`<ToolGroup>
  <Tool id="node" type="terminal" name="node --version" output="v22.14.0" input="node --version" />
  <Tool id="npm" type="terminal" name="npm --version" output="10.9.2" input="npm --version" />
</ToolGroup>`}
      >
        <ToolGroup>
          <Tool id="multi-node" type="terminal" name="node --version" status="success" input="node --version" output="v22.14.0" />
          <Tool id="multi-npm" type="terminal" name="npm --version" status="success" input="npm --version" output="10.9.2" />
          <Tool id="multi-pnpm" type="terminal" name="pnpm --version" status="error" input="pnpm --version" error="command not found: pnpm" />
        </ToolGroup>
      </Example>

      <Example
        id="parallel"
        title="Parallel"
        code={`<ToolGroup parallel>
  <Tool id="node" type="terminal" name="node --version" status="running" input="node --version" />
  <Tool id="npm" type="terminal" name="npm --version" status="running" input="npm --version" />
</ToolGroup>`}
      >
        <ToolGroup parallel>
          <Tool id="par-node" type="terminal" name="node --version" status="running" input="node --version" defaultOpen />
          <Tool id="par-npm" type="terminal" name="npm --version" status="running" input="npm --version" defaultOpen />
        </ToolGroup>
      </Example>

      <Example
        id="approval"
        title="Approval"
        code={`<Tool type="terminal" name="npm publish" status="approval-required" input="npm publish" onApprove={approve} onReject={reject} defaultOpen />`}
      >
        <ApprovalExample />
      </Example>

      <Example
        id="streaming"
        title="Streaming"
        code={`<Tool id="node" type="terminal" name="node --version" status="streaming" streaming input="node --version" output={output} defaultOpen />`}
      >
        <StreamingExample />
      </Example>

      <Example
        id="statuses"
        title={ru ? "Статусы" : "Statuses"}
        code={`<Tool name="node --version" status="error" input="node --version" error="command not found" />`}
      >
        <ToolGroup>
          {(["pending", "running", "streaming", "success", "error", "cancelled", "retrying", "approved", "rejected"] as ToolCallStatus[]).map((status) => (
            <Tool key={status} id={status} type="terminal" name={`node --version · ${status}`} status={status} input="node --version" output={status === "error" ? undefined : "v22.14.0"} error={status === "error" ? "command not found" : undefined} />
          ))}
        </ToolGroup>
      </Example>

      <h2 id="playground">Playground</h2>
      <Playground locale={locale} />

      <h2 id="reference">API</h2>
      <p>
        {ru
          ? "Тип статуса — ToolCallStatus. Компонент ToolStatus показывает подпись. toolPropsFromAiSdk читает часть tool из Vercel AI SDK (state, toolCallId, input, output, errorText) и не импортирует сам SDK."
          : "The status union is ToolCallStatus. ToolStatus renders the label. toolPropsFromAiSdk reads a Vercel AI SDK tool part (state, toolCallId, input, output, errorText) and does not import the SDK."}
      </p>
      <div className="not-prose my-3 max-w-md">
        <Tool {...sdk} type="file" defaultOpen />
      </div>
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
