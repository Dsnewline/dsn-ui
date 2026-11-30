"use client";

import { useEffect, useState, type ReactNode } from "react";
import {
  Button,
  Message,
  MessageContent,
  Subagent,
  SubagentActions,
  SubagentGroup,
  SubagentTask,
  Tool,
  type SubagentStatus,
} from "@dsnewline/ui";
import { CodeBlock } from "@/components/code-block";

type Phase = "done" | "boot" | "a-run" | "a-done" | "b-run" | "b-err" | "answer";

const PHASES: Phase[] = ["boot", "a-run", "a-done", "b-run", "b-err", "answer", "done"];

const RESEARCH_START = Date.UTC(2026, 0, 15, 10, 0, 0);
const RESEARCH_END = Date.UTC(2026, 0, 15, 10, 0, 4, 800);
const TEST_START = Date.UTC(2026, 0, 15, 10, 0, 5, 0);
const TEST_END = Date.UTC(2026, 0, 15, 10, 0, 8, 100);

function ChatReplay({ locale }: { locale: "en" | "ru" }) {
  const ru = locale === "ru";
  const [phase, setPhase] = useState<Phase>("done");
  const [run, setRun] = useState(0);
  const [phaseStartedAt, setPhaseStartedAt] = useState<number>();

  useEffect(() => {
    if (phase === "done") return;
    const delay = phase === "answer" ? 650 : 900;
    const index = PHASES.indexOf(phase);
    const timer = window.setTimeout(() => {
      setPhaseStartedAt(Date.now());
      setPhase(PHASES[index + 1] ?? "done");
    }, delay);
    return () => window.clearTimeout(timer);
  }, [phase]);

  const playing = phase !== "done";
  const showGroup = phase !== "boot";
  const researchStatus = phase === "a-run" ? "running" : phase === "boot" ? "pending" : "complete";
  const testStatus = phase === "b-run" ? "running" : phase === "b-err" || phase === "answer" || phase === "done" ? "error" : "pending";
  const showAnswer = phase === "answer" || phase === "done";

  return (
    <div className="flex flex-col gap-4">
      <Message role="user">
        <MessageContent>{ru ? "Разберись, почему тормозит checkout." : "Investigate why checkout is slow."}</MessageContent>
      </Message>
      {showGroup ? (
        <SubagentGroup key={run} parallel>
          <Subagent
            name={ru ? "Агент исследования" : "Research agent"}
            task={ru ? "Ищу узкие места в API и кэше." : "Find API and cache bottlenecks."}
            status={researchStatus}
            streaming={researchStatus === "running"}
            startedAt={researchStatus === "running" ? phaseStartedAt : RESEARCH_START}
            completedAt={researchStatus === "complete" ? RESEARCH_END : undefined}
            defaultOpen
          >
            <SubagentActions>
              <p>{ru ? "Сверяю метрики Redis и логи checkout." : "Comparing Redis metrics with checkout logs."}</p>
            </SubagentActions>
          </Subagent>
          {["a-done", "b-run", "b-err", "answer", "done"].includes(phase) ? (
            <Subagent
              name={ru ? "Агент тестов" : "Test agent"}
              task={ru ? "Гоняю профильные тесты checkout." : "Run checkout performance tests."}
              status={testStatus}
              streaming={testStatus === "running"}
              startedAt={testStatus === "running" ? phaseStartedAt : TEST_START}
              completedAt={testStatus === "error" ? TEST_END : undefined}
              defaultOpen={testStatus === "error"}
            >
              <SubagentActions>
                <p>
                  {testStatus === "error"
                    ? ru
                      ? "p95 выше порога: 4.2s > 2s"
                      : "p95 exceeds threshold: 4.2s > 2s"
                    : ru
                      ? "Запускаю vitest --run checkout..."
                      : "Running vitest --run checkout..."}
                </p>
              </SubagentActions>
            </Subagent>
          ) : null}
        </SubagentGroup>
      ) : null}
      {showAnswer ? (
        <p className="text-sm text-foreground">
          {ru
            ? "Основная задержка — повторные запросы к Redis в validateCart."
            : "The main delay comes from repeated Redis calls in validateCart."}
        </p>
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

function Playground({ locale }: { locale: "en" | "ru" }) {
  const ru = locale === "ru";
  const [status, setStatus] = useState<"pending" | "running" | "complete" | "error">("running");
  return (
    <section>
      <h2 id="playground">{ru ? "Песочница" : "Playground"}</h2>
      <div className="not-prose my-3 flex max-w-md flex-col gap-3">
        <label className="flex flex-col gap-1 text-sm">
          <span className="text-muted-foreground">status</span>
          <select
            className="rounded-md border border-border bg-background px-2 py-1.5 text-sm"
            value={status}
            onChange={(event) => setStatus(event.target.value as typeof status)}
          >
            <option value="pending">pending</option>
            <option value="running">running</option>
            <option value="complete">complete</option>
            <option value="error">error</option>
          </select>
        </label>
        <Subagent
          name={ru ? "Документация" : "Docs agent"}
          task={ru ? "Сверяю API Subagent." : "Cross-checking the Subagent API."}
          status={status}
          streaming={status === "running"}
          defaultOpen
          duration={status === "complete" ? "2.4s" : undefined}
        >
          <SubagentActions>
            <p>{ru ? "Читаю registry и примеры." : "Reading the registry and examples."}</p>
          </SubagentActions>
        </Subagent>
      </div>
    </section>
  );
}

const rows: Array<[string, string, string]> = [
  ["id", "string", "—"],
  ["name", "ReactNode", "—"],
  ["task", "ReactNode", "—"],
  ["status", "pending | running | complete | error | cancelled", "complete"],
  ["duration", "ReactNode", "—"],
  ["startedAt", "number | Date", "—"],
  ["completedAt", "number | Date", "—"],
  ["progress", "number (0–100)", "—"],
  ["streaming", "boolean", "false"],
  ["open", "boolean", "—"],
  ["defaultOpen", "boolean", "false"],
  ["onOpenChange", "(open: boolean) => void", "—"],
  ["collapsible", "boolean", "true"],
  ["disabled", "boolean", "false"],
  ["onCancel", "() => void", "—"],
  ["onRetry", "() => void", "—"],
  ["cancelLabel", "string", "Cancel"],
  ["retryLabel", "string", "Retry"],
  ["size", "sm | md | lg", "md"],
  ["variant", "default | minimal | card", "default"],
  ["parallel", "boolean (SubagentGroup)", "false"],
  ["className", "string", "—"],
  ["children", "ReactNode", "—"],
];

export function SubagentDocs({ locale }: { locale: "en" | "ru" }) {
  const ru = locale === "ru";
  const [deployStatus, setDeployStatus] = useState<SubagentStatus>("error");
  const [profilerStatus, setProfilerStatus] = useState<SubagentStatus>("running");

  useEffect(() => {
    if (deployStatus !== "running") return;
    const timer = window.setTimeout(() => setDeployStatus("complete"), 1000);
    return () => window.clearTimeout(timer);
  }, [deployStatus]);

  return (
    <div className="prose-dsn">
      <h1>Subagent</h1>
      <p>
        {ru
          ? "Дочерние AI-агенты внутри ответа чата. Каждая строка прозрачная, со своей историей действий. Стрелка сразу после имени. Ошибка подсвечивается красным, running — shimmer trace."
          : "Child AI agents inside a chat reply. Each row stays transparent with its own action history. The chevron sits right after the name. Errors turn red; running uses the trace shimmer."}
      </p>

      <h2 id="preview">{ru ? "Чат" : "Full AI chat"}</h2>
      <p className="text-sm text-muted-foreground">Preview</p>
      <div className="not-prose my-3 max-w-md">
        <ChatReplay locale={locale} />
      </div>
      <p className="text-sm text-muted-foreground">Code</p>
      <CodeBlock
        code={`<SubagentGroup parallel>
  <Subagent name="Research agent" task="Find bottlenecks" status="complete" startedAt={t0} completedAt={t1} defaultOpen>
    <SubagentActions>Comparing Redis metrics…</SubagentActions>
  </Subagent>
  <Subagent name="Test agent" task="Run checkout tests" status="error" startedAt={t2} completedAt={t3} defaultOpen>
    <SubagentActions>p95 exceeds threshold</SubagentActions>
  </Subagent>
</SubagentGroup>`}
      />

      <h2 id="usage">{ru ? "Использование" : "Usage"}</h2>
      <p>
        {ru
          ? "Старый вызов <Subagent name status defaultOpen>{children}</Subagent> остаётся. Внутрь истории можно передать Tool, Terminal, Sources, Task или обычный текст."
          : "The legacy <Subagent name status defaultOpen>{children}</Subagent> call still works. Pass Tool, Terminal, Sources, Task, or plain text inside the action history."}
      </p>

      <Example
        id="single"
        title={ru ? "Один агент" : "Single agent"}
        code={`<Subagent name="Research agent" status="complete" duration="1.8s" defaultOpen>
  <SubagentActions>Reviewed CDN cache headers.</SubagentActions>
</Subagent>`}
      >
        <Subagent name={ru ? "Агент исследования" : "Research agent"} status="complete" duration="1.8s" defaultOpen>
          <SubagentActions>{ru ? "Проверил заголовки CDN." : "Reviewed CDN cache headers."}</SubagentActions>
        </Subagent>
      </Example>

      <Example
        id="parallel"
        title={ru ? "Параллельно" : "Parallel"}
        code={`<SubagentGroup parallel>
  <Subagent name="Research agent" status="running" streaming />
  <Subagent name="Test agent" status="pending" />
</SubagentGroup>`}
      >
        <SubagentGroup parallel>
          <Subagent name={ru ? "Агент исследования" : "Research agent"} status="running" streaming task={ru ? "Сканирую логи" : "Scanning logs"} />
          <Subagent name={ru ? "Агент тестов" : "Test agent"} status="pending" task={ru ? "Ждёт очередь" : "Waiting in queue"} />
        </SubagentGroup>
      </Example>

      <Example
        id="streaming"
        title="Streaming"
        code={`<Subagent name="Docs agent" status="running" streaming defaultOpen progress={62}>
  <SubagentActions>Reading changelog…</SubagentActions>
</Subagent>`}
      >
        <Subagent name={ru ? "Агент документации" : "Docs agent"} status="running" streaming defaultOpen progress={62}>
          <SubagentActions>{ru ? "Читаю changelog…" : "Reading changelog…"}</SubagentActions>
        </Subagent>
      </Example>

      <Example
        id="retry"
        title={ru ? "Ошибка и повтор" : "Error with retry"}
        code={`<Subagent name="Deploy agent" status={status} onRetry={status === "error" ? retryDeployment : undefined} defaultOpen />`}
      >
        <Subagent
          name={ru ? "Агент деплоя" : "Deploy agent"}
          status={deployStatus}
          task={ru ? "Публикация preview" : "Preview deploy"}
          onRetry={deployStatus === "error" ? () => setDeployStatus("running") : undefined}
          retryLabel={ru ? "Повторить" : "Retry"}
          defaultOpen
        >
          <SubagentTask>
            {deployStatus === "error"
              ? (ru ? "Контейнер не успел запуститься." : "The container did not start in time.")
              : deployStatus === "running"
                ? (ru ? "Повторяю развёртывание…" : "Retrying deployment…")
                : (ru ? "Контейнер запущен." : "The container is running.")}
          </SubagentTask>
        </Subagent>
      </Example>

      <Example
        id="cancel"
        title={ru ? "Отмена" : "Cancel"}
        code={`<Subagent name="Profiler" status={status} onCancel={status === "running" ? stopProfiler : undefined} />`}
      >
        <Subagent
          name={ru ? "Профайлер" : "Profiler"}
          status={profilerStatus}
          onCancel={profilerStatus === "running" ? () => setProfilerStatus("cancelled") : undefined}
          onRetry={profilerStatus === "cancelled" ? () => setProfilerStatus("running") : undefined}
          cancelLabel={ru ? "Отменить" : "Cancel"}
          retryLabel={ru ? "Снова запустить" : "Restart"}
          task={profilerStatus === "running"
            ? (ru ? "Записываю профиль CPU" : "Capturing CPU profile")
            : (ru ? "Запись остановлена" : "Capture stopped")}
          defaultOpen
        />
      </Example>

      <Example
        id="nested"
        title={ru ? "Вложенный Tool" : "Nested tool"}
        code={`<Subagent name="Research agent" status="complete" defaultOpen>
  <SubagentActions>
    <Tool name="grep validateCart" type="code" status="success" input="grep validateCart" output="checkout/api.ts:88" defaultOpen />
  </SubagentActions>
</Subagent>`}
      >
        <Subagent name={ru ? "Агент исследования" : "Research agent"} status="complete" defaultOpen>
          <SubagentActions>
            <Tool
              name="grep validateCart"
              type="code"
              status="success"
              input="grep validateCart"
              output="checkout/api.ts:88"
              defaultOpen
            />
          </SubagentActions>
        </Subagent>
      </Example>

      <Playground locale={locale} />

      <h2 id="reference">API</h2>
      <p>
        {ru
          ? "Subagent — один агент. SubagentGroup — список. SubagentTask — описание задачи. SubagentActions — оболочка истории. Статусы: pending, running, complete, error."
          : "Subagent is one agent. SubagentGroup lists several. SubagentTask shows the assignment. SubagentActions wraps the history. Status values are pending, running, complete, and error."}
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
