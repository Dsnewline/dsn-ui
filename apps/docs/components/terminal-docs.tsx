"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import {
  Button,
  Message,
  MessageContent,
  Terminal,
  TerminalGroup,
  type TerminalStatus,
} from "@dsnewline/ui";
import { CodeBlock } from "@/components/code-block";
import type { Locale } from "@/lib/i18n";

const LINT = [
  "> acme-chat@0.1.0 lint",
  "> eslint .",
  "",
  "✔ No ESLint warnings or errors",
].join("\n");

const TEST = [
  "> acme-chat@0.1.0 test",
  "> vitest run",
  "",
  " \u001b[32m✓\u001b[0m lib/ai.test.ts (6 tests) 41ms",
  " \u001b[32m✓\u001b[0m components/chat.test.tsx (9 tests) 212ms",
  "",
  " Test Files  2 passed (2)",
  "      Tests  15 passed (15)",
].join("\n");

const BUILD = [
  "> acme-chat@0.1.0 build",
  "> next build",
  "",
  "   ▲ Next.js 16.3.0",
  "   Creating an optimized production build ...",
  " \u001b[32m✓\u001b[0m Compiled successfully in 4.2s",
  " \u001b[32m✓\u001b[0m Generating static pages (12/12)",
  "",
  "Route (app)                Size  First Load JS",
  "┌ ○ /                     1.9 kB       112 kB",
  "└ ƒ /api/chat              141 B       102 kB",
].join("\n");

const LINT_ERROR = `> acme-chat@0.1.0 lint
> eslint .

app/api/chat/route.ts
  14:7  error  'model' is assigned a value but never used  no-unused-vars

components/chat.tsx
  42:5  error  React Hook useEffect has a missing dependency: 'messages'  react-hooks/exhaustive-deps

✖ 2 problems (2 errors, 0 warnings)

\u001b[31m ELIFECYCLE  Command failed with exit code 1.\u001b[0m`;

type CmdId = "lint" | "test" | "build";

type CmdState = {
  status: TerminalStatus;
  output: string;
  duration?: string;
  exitCode?: number;
};

const COMMANDS: Array<{ id: CmdId; command: string; full: string; duration: string }> = [
  { id: "lint", command: "pnpm lint", full: LINT, duration: "1.1s" },
  { id: "test", command: "pnpm test", full: TEST, duration: "0.9s" },
  { id: "build", command: "pnpm build", full: BUILD, duration: "4.8s" },
];

function sliceOutput(full: string, progress: number) {
  if (progress >= 1) return full;
  const cut = Math.max(1, Math.floor(full.length * progress));
  return full.slice(0, cut);
}

function ChatReplay({ locale }: { locale: Locale }) {
  const ru = locale === "ru";
  const [run, setRun] = useState(0);
  const [phase, setPhase] = useState(0);
  const [progress, setProgress] = useState(0);
  const playing = phase < COMMANDS.length * 2 + 1;

  useEffect(() => {
    if (!playing) return;

    // Even phases stream the current command; odd phases settle it.
    if (phase % 2 === 0 && phase < COMMANDS.length * 2) {
      if (progress >= 1) {
        const timer = window.setTimeout(() => setPhase(phase + 1), 70);
        return () => window.clearTimeout(timer);
      }
      const timer = window.setTimeout(() => {
        setProgress((value) => Math.min(1, value + 0.08));
      }, 70);
      return () => window.clearTimeout(timer);
    }

    const timer = window.setTimeout(() => {
      setProgress(0);
      setPhase((p) => p + 1);
    }, phase === COMMANDS.length * 2 ? 500 : 280);
    return () => window.clearTimeout(timer);
  }, [phase, playing, progress]);

  const states = useMemo(() => {
    const map: Record<CmdId, CmdState | null> = { lint: null, test: null, build: null };
    COMMANDS.forEach((cmd, index) => {
      const start = index * 2;
      if (phase < start) return;
      if (phase === start) {
        map[cmd.id] = {
          status: "running",
          output: sliceOutput(cmd.full, progress),
        };
        return;
      }
      map[cmd.id] = {
        status: "success",
        output: cmd.full,
        duration: cmd.duration,
        exitCode: 0,
      };
    });
    return map;
  }, [phase, progress]);

  const showAnswer = phase >= COMMANDS.length * 2;

  return (
    <div className="flex min-h-72 w-full max-w-sm flex-col gap-4 py-2 text-sm">
      <Message role="user">
        <MessageContent>
          {ru ? "Прогони проверки, потом собери приложение." : "Run the checks, then build the app."}
        </MessageContent>
      </Message>

      <div key={run} className="flex flex-col gap-3">
        <TerminalGroup>
          {COMMANDS.map((cmd) => {
            const state = states[cmd.id];
            if (!state) return null;
            return (
              <Terminal
                key={cmd.id}
                command={cmd.command}
                status={state.status}
                output={state.output}
                streaming={state.status === "running"}
                duration={state.duration}
                exitCode={state.exitCode}
                defaultOpen={state.status === "running"}
                copyable
              />
            );
          })}
        </TerminalGroup>
        {showAnswer ? (
          <p className="text-sm text-foreground">
            {ru
              ? "Lint и тесты прошли, сборка собрала оба маршрута."
              : "Lint and tests pass, and the build compiled both routes."}
          </p>
        ) : null}
      </div>

      {!playing ? (
        <Button
          variant="outline"
          size="sm"
          className="mt-auto self-start"
          onClick={() => {
            setRun((value) => value + 1);
            setPhase(0);
            setProgress(0);
          }}
        >
          Replay
        </Button>
      ) : null}
    </div>
  );
}

function Example({
  id,
  title,
  code,
  children,
}: {
  id: string;
  title: string;
  code: string;
  children: ReactNode;
}) {
  return (
    <section className="my-8">
      <h2 id={id}>{title}</h2>
      <div className="not-prose my-3 max-w-md">{children}</div>
      <CodeBlock code={code} />
    </section>
  );
}

const rows: Array<[string, string, string]> = [
  ["command", "string", "—"],
  ["output", "string", "—"],
  ["status", "running | success | error | cancelled", "success / from exitCode"],
  ["open", "boolean", "—"],
  ["defaultOpen", "boolean", "—"],
  ["onOpenChange", "(open: boolean) => void", "—"],
  ["streaming", "boolean", "false"],
  ["autoScroll", "boolean", "true"],
  ["maxHeight", "number | string", "256"],
  ["copyable", "boolean", "true"],
  ["exitCode", "number", "—"],
  ["duration", "ReactNode", "—"],
  ["title", "ReactNode", "—"],
  ["className", "string", "—"],
  ["children", "ReactNode", "—"],
  ["ref", "Ref<HTMLDivElement>", "—"],
];

export function TerminalDocs({ locale }: { locale: Locale }) {
  const ru = locale === "ru";

  return (
    <div className="prose-dsn">
      <h1>Terminal</h1>
      <p>
        {ru
          ? "Команда, которую запускает агент: lint, тест или сборка. Строка показывает команду, вывод стримится в скруглённом моноширинном блоке. Построен на Trace, Collapsible и CodeBlock."
          : "A shell command the agent runs — lint, tests, or a build. The line shows the command; output streams into a rounded monospace block. Built with Trace, Collapsible, and CodeBlock."}
      </p>

      <h2 id="preview">{ru ? "Чат" : "Full AI chat"}</h2>
      <p className="text-sm text-muted-foreground">Preview</p>
      <div className="not-prose my-3 max-w-md rounded-[var(--radius-lg)] border border-border bg-background px-4 py-3">
        <ChatReplay locale={locale} />
      </div>
      <p className="text-sm text-muted-foreground">Code</p>
      <CodeBlock
        code={`<TerminalGroup>
  <Terminal command="pnpm lint" status="success" output={lint} duration="1.1s" exitCode={0} />
  <Terminal command="pnpm test" status="success" output={test} duration="0.9s" exitCode={0} />
  <Terminal command="pnpm build" status="success" output={build} duration="4.8s" exitCode={0} defaultOpen />
</TerminalGroup>`}
      />

      <h2 id="usage">{ru ? "Использование" : "Usage"}</h2>
      <CodeBlock
        code={`import {
  Terminal,
  TerminalGroup,
  Trace,
  CodeBlock,
  CodeBlockContent,
} from "@dsnewline/ui";

<TerminalGroup>
  <Terminal
    command="pnpm build"
    status="success"
    output={output}
    streaming={false}
    autoScroll
    maxHeight={256}
    copyable
    exitCode={0}
    duration="4.2s"
    defaultOpen
  />
</TerminalGroup>`}
      />

      <Example
        id="success"
        title={ru ? "Успех" : "Success"}
        code={`<Terminal command="pnpm build" status="success" output={output} exitCode={0} duration="4.2s" defaultOpen />`}
      >
        <Terminal command="pnpm build" status="success" output={BUILD} exitCode={0} duration="4.2s" defaultOpen />
      </Example>

      <Example
        id="error"
        title={ru ? "Ошибка / exit code" : "Error / exit code"}
        code={`<Terminal command="pnpm lint" status="error" exitCode={1} output={lintError} defaultOpen />`}
      >
        <TerminalGroup>
          <Terminal command="pnpm install" status="success" output="Packages: +128\nDone in 3.4s" exitCode={0} />
          <Terminal command="pnpm lint" status="error" exitCode={1} output={LINT_ERROR} defaultOpen />
        </TerminalGroup>
      </Example>

      <Example
        id="running"
        title={ru ? "Выполнение" : "Running"}
        code={`<Terminal command="pnpm test" status="running" streaming output={partial} />`}
      >
        <Terminal command="pnpm test" status="running" streaming output={TEST.slice(0, 120)} />
      </Example>

      <Example
        id="statuses"
        title={ru ? "Статусы" : "Statuses"}
        code={`<Terminal command="pnpm lint" status="cancelled" />`}
      >
        <TerminalGroup>
          {(
            [
              ["running", "pnpm lint"],
              ["success", "pnpm test"],
              ["error", "pnpm build"],
              ["cancelled", "pnpm deploy"],
            ] as const
          ).map(([status, command]) => (
            <Terminal
              key={status}
              command={command}
              status={status}
              exitCode={status === "error" ? 1 : status === "success" ? 0 : undefined}
              output={status === "running" ? "…" : `${status} output`}
              duration={status === "success" ? "820ms" : undefined}
            />
          ))}
        </TerminalGroup>
      </Example>

      <Example
        id="scroll-output"
        title={ru ? "Длинный вывод" : "Long output"}
        code={`<Terminal command="pnpm build" output={buildLog} maxHeight={128} autoScroll={false} defaultOpen />`}
      >
        <Terminal
          command="pnpm build"
          output={Array.from({ length: 4 }, () => BUILD).join("\n\n")}
          maxHeight={128}
          autoScroll={false}
          defaultOpen
        />
      </Example>

      <Example
        id="ansi"
        title="ANSI"
        code={`<Terminal command="pnpm test" output={"\\u001b[32m✓\\u001b[0m 15 passed"} defaultOpen />`}
      >
        <Terminal
          command="pnpm test"
          status="success"
          output={" \u001b[32m✓\u001b[0m 15 passed\n \u001b[31m✗\u001b[0m 1 failed"}
          defaultOpen
        />
      </Example>

      <h2 id="reference">API</h2>
      <p>
        {ru
          ? "Каждый Terminal — независимая строка TraceCollapsible. TerminalGroup (Trace) группирует команды. Вывод рендерится через CodeBlock с ANSI, копированием, maxHeight и автопрокруткой."
          : "Each Terminal is an independent TraceCollapsible row. TerminalGroup (Trace) groups commands. Output renders through CodeBlock with ANSI, copy, maxHeight, and auto-scroll."}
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
