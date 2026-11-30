"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Button, Message, MessageContent, StackTrace, StackTraceFrame } from "@dsnewline/ui";
import { CodeBlock } from "@/components/code-block";

const ACTIVE_SOURCE = `  40 | export function optimizeImages() {
  41 |   const key = readCacheKey()
  42 |   if (!key) throw new TypeError("cache key is undefined")
  43 |   return key
}`;

type Phase = "done" | "boot" | "error" | "f1" | "f2" | "f3" | "answer";

const PHASES: Phase[] = ["boot", "error", "f1", "f2", "f3", "answer", "done"];

function ChatReplay({ locale }: { locale: "en" | "ru" }) {
  const ru = locale === "ru";
  const [phase, setPhase] = useState<Phase>("done");
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (phase === "done") return;
    const delay = phase === "answer" ? 700 : 750;
    const index = PHASES.indexOf(phase);
    const timer = window.setTimeout(() => setPhase(PHASES[index + 1] ?? "done"), delay);
    return () => window.clearTimeout(timer);
  }, [phase]);

  const playing = phase !== "done";
  const showError = phase !== "boot";
  const showF1 = ["f1", "f2", "f3", "answer", "done"].includes(phase);
  const showF2 = ["f2", "f3", "answer", "done"].includes(phase);
  const showF3 = ["f3", "answer", "done"].includes(phase);
  const showAnswer = phase === "answer" || phase === "done";

  return (
    <div className="flex flex-col gap-4">
      <Message role="user">
        <MessageContent>
          {ru ? "Почему упал билд на optimize-images?" : "Why did the optimize-images build fail?"}
        </MessageContent>
      </Message>
      {showError ? (
        <StackTrace
          key={run}
          title="TypeError"
          message="cache key is undefined"
          file="scripts/build.ts"
          line={11}
          column={4}
          defaultOpen
          systemLabel={(count) => (ru ? `${count} системных кадра` : `${count} system frames`)}
        >
          {showF1 ? (
            <StackTraceFrame
              key={showF2 ? "source" : "name"}
              name="optimizeImages"
              file="scripts/optimize-images.ts"
              line={42}
              column={7}
              active
              source={showF2 ? ACTIVE_SOURCE : undefined}
              defaultOpen={showF2}
            />
          ) : null}
          {showF2 ? (
            <>
              <StackTraceFrame name="(anonymous)" file="node:internal/modules" line={1203} system />
              <StackTraceFrame name="(anonymous)" file="node:internal/process" line={520} system />
            </>
          ) : null}
          {showF3 ? <StackTraceFrame name="build" file="scripts/build.ts" line={11} column={4} /> : null}
        </StackTrace>
      ) : null}
      {showAnswer ? (
        <Message role="assistant">
          <MessageContent>
            {ru
              ? "readCacheKey() вернул undefined на строке 42."
              : "readCacheKey() returned undefined at line 42."}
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
          setPhase("boot");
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

const rows: Array<[string, string, string]> = [
  ["title", "ReactNode", "—"],
  ["message", "ReactNode", "—"],
  ["file", "string", "—"],
  ["line", "number", "—"],
  ["column", "number", "—"],
  ["stack", "StackTraceFrameData[]", "—"],
  ["open", "boolean", "—"],
  ["defaultOpen", "boolean", "true"],
  ["onOpenChange", "(open: boolean) => void", "—"],
  ["size", "sm | md | lg", "md"],
  ["variant", "default | minimal | card", "default"],
  ["onCopy", "() => void", "—"],
  ["name", "string", "—"],
  ["active", "boolean", "false"],
  ["system", "boolean", "false"],
  ["internal", "boolean", "false"],
  ["source", "string", "—"],
  ["source (StackTraceCode)", "string", "—"],
  ["line (StackTraceCode)", "number", "—"],
];

function Playground({ locale }: { locale: "en" | "ru" }) {
  const ru = locale === "ru";
  const [size, setSize] = useState<"sm" | "md" | "lg">("md");
  const [variant, setVariant] = useState<"default" | "minimal" | "card">("default");

  return (
    <section>
      <h2 id="playground">{ru ? "Песочница" : "Playground"}</h2>
      <div className="not-prose mb-3 flex flex-wrap gap-2">
        <Button variant={size === "sm" ? "default" : "outline"} size="sm" onClick={() => setSize("sm")}>
          sm
        </Button>
        <Button variant={size === "md" ? "default" : "outline"} size="sm" onClick={() => setSize("md")}>
          md
        </Button>
        <Button variant={size === "lg" ? "default" : "outline"} size="sm" onClick={() => setSize("lg")}>
          lg
        </Button>
        <Button variant={variant === "default" ? "default" : "outline"} size="sm" onClick={() => setVariant("default")}>
          default
        </Button>
        <Button variant={variant === "minimal" ? "default" : "outline"} size="sm" onClick={() => setVariant("minimal")}>
          minimal
        </Button>
        <Button variant={variant === "card" ? "default" : "outline"} size="sm" onClick={() => setVariant("card")}>
          card
        </Button>
      </div>
      <div className="not-prose max-w-md">
        <StackTrace
          title="TypeError"
          message="cache key is undefined"
          file="scripts/build.ts"
          line={11}
          size={size}
          variant={variant}
          defaultOpen
        >
          <StackTraceFrame
            name="optimizeImages"
            file="scripts/optimize-images.ts"
            line={42}
            active
            source={ACTIVE_SOURCE}
          />
          <StackTraceFrame name="(anonymous)" file="node:internal/modules" line={1203} system />
          <StackTraceFrame name="build" file="scripts/build.ts" line={11} />
        </StackTrace>
      </div>
    </section>
  );
}

export function StackTraceDocs({ locale }: { locale: "en" | "ru" }) {
  const ru = locale === "ru";
  return (
    <div className="prose-dsn">
      <h1>Stack Trace</h1>
      <p>
        {ru
          ? "Дерево ошибки для разработчика внутри AI-сообщения. Корень прозрачный. Заголовок ошибки красный, кадры приглушены. Каждый кадр и корень раскрываются независимо. Системные кадры сворачиваются в одну строку. Копирование — полный текст трассировки."
          : "A developer error tree inside an AI message. The root stays transparent. The error heading is red and frames stay muted. Each frame and the root open independently. System frames collapse into one row. Copy puts the full trace text on the clipboard."}
      </p>

      <h2 id="preview">{ru ? "Чат" : "Full AI chat"}</h2>
      <p className="text-sm text-muted-foreground">Preview</p>
      <div className="not-prose my-3 max-w-md">
        <ChatReplay locale={locale} />
      </div>
      <p className="text-sm text-muted-foreground">Code</p>
      <CodeBlock
        code={`<StackTrace title="TypeError" message="cache key is undefined" file="scripts/build.ts" line={11} column={4} defaultOpen>
  <StackTraceFrame name="optimizeImages" file="scripts/optimize-images.ts" line={42} active source={source} />
  <StackTraceFrame name="node" file="node:internal/process" line={520} system />
  <StackTraceFrame name="build" file="scripts/build.ts" line={11} />
</StackTrace>`}
      />

      <Example
        id="nested"
        title={ru ? "Вложенные кадры" : "Nested frames"}
        code={`<StackTrace title="TypeError" message="cache key is undefined" defaultOpen>
  <StackTraceFrame name="optimizeImages" file="scripts/optimize-images.ts" line={42} />
  <StackTraceFrame name="build" file="scripts/build.ts" line={11} />
</StackTrace>`}
      >
        <StackTrace title="TypeError" message="cache key is undefined" defaultOpen>
          <StackTraceFrame name="optimizeImages" file="scripts/optimize-images.ts" line={42} />
          <StackTraceFrame name="build" file="scripts/build.ts" line={11} />
        </StackTrace>
      </Example>

      <Example
        id="active"
        title={ru ? "Активная строка" : "Active line"}
        code={`<StackTraceFrame name="optimizeImages" file="scripts/optimize-images.ts" line={42} active source={source} />`}
      >
        <StackTrace title="TypeError" message="cache key is undefined" defaultOpen>
          <StackTraceFrame
            name="optimizeImages"
            file="scripts/optimize-images.ts"
            line={42}
            active
            source={ACTIVE_SOURCE}
          />
        </StackTrace>
      </Example>

      <Example
        id="system"
        title={ru ? "Системные кадры" : "System frames collapsed"}
        code={`<StackTraceFrame name="node" file="node:internal/modules" line={1203} system />
<StackTraceFrame name="node" file="node:internal/process" line={520} system />`}
      >
        <StackTrace
          title="TypeError"
          message="cache key is undefined"
          defaultOpen
          systemLabel={(count) => (ru ? `${count} системных кадра` : `${count} system frames`)}
        >
          <StackTraceFrame name="app" file="app.tsx" line={4} />
          <StackTraceFrame name="node" file="node:internal/modules" line={1203} system />
          <StackTraceFrame name="node" file="node:internal/process" line={520} system />
          <StackTraceFrame name="main" file="main.tsx" line={8} />
        </StackTrace>
      </Example>

      <Example
        id="copy"
        title="Copy"
        code={`<StackTrace title="TypeError" message="cache key is undefined" onCopy={() => console.log("copied")} />`}
      >
        <StackTrace title="TypeError" message="cache key is undefined" file="scripts/build.ts" line={11} defaultOpen>
          <StackTraceFrame name="optimizeImages" file="scripts/optimize-images.ts" line={42} />
        </StackTrace>
      </Example>

      <Example
        id="compact"
        title="Compact"
        code={`<StackTrace title="TypeError" message="cache key is undefined" size="sm" variant="minimal" defaultOpen />`}
      >
        <StackTrace title="TypeError" message="cache key is undefined" size="sm" variant="minimal" defaultOpen>
          <StackTraceFrame name="optimizeImages" file="scripts/optimize-images.ts" line={42} active source={ACTIVE_SOURCE} />
          <StackTraceFrame name="build" file="scripts/build.ts" line={11} />
        </StackTrace>
      </Example>

      <Playground locale={locale} />

      <h2 id="reference">API</h2>
      <p>
        {ru
          ? "StackTrace — корень с ошибкой. StackTraceFrame — кадр. StackTraceCode — блок кода с подсветкой активной строки."
          : "StackTrace is the error root. StackTraceFrame is one frame. StackTraceCode is the code block with the active line highlighted."}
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