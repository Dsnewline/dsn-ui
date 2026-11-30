"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Button, Message, MessageContent, TestGroup, TestResult, TestResults } from "@dsnewline/ui";
import { CodeBlock } from "@/components/code-block";
import type { Locale } from "@/lib/i18n";

type Phase = "done" | "boot" | "t1" | "t1d" | "t2" | "t2d" | "t3" | "t4" | "answer";

const PHASES: Phase[] = ["boot", "t1", "t1d", "t2", "t2d", "t3", "t4", "answer", "done"];

const STACK = `AssertionError: expected undefined to be "checkout"

components/cache.test.tsx:18
  16 | const key = readCacheKey()
  17 | expect(key).toBe("checkout")`;

function ChatReplay({ locale }: { locale: Locale }) {
  const ru = locale === "ru";
  const [phase, setPhase] = useState<Phase>("done");
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (phase === "done") return;
    const delay = phase === "answer" ? 700 : 850;
    const index = PHASES.indexOf(phase);
    const timer = window.setTimeout(() => setPhase(PHASES[index + 1] ?? "done"), delay);
    return () => window.clearTimeout(timer);
  }, [phase]);

  const playing = phase !== "done";
  const running = phase === "boot" || phase === "t1" || phase === "t2";
  const showGroup = phase !== "boot";
  const show1 = showGroup;
  const show2 = ["t2", "t2d", "t3", "t4", "answer", "done"].includes(phase);
  const show3 = ["t3", "t4", "answer", "done"].includes(phase);
  const show4 = ["t4", "answer", "done"].includes(phase);
  const showAnswer = phase === "answer" || phase === "done";
  const failed = ["t2d", "t3", "t4", "answer", "done"].includes(phase);

  return (
    <div className="flex flex-col gap-4">
      <Message role="user">
        <MessageContent>{ru ? "Почему упали тесты checkout?" : "Why did the checkout tests fail?"}</MessageContent>
      </Message>
      <TestResults
        key={run}
        title={running ? (ru ? "Запускаю тесты" : "Running tests") : ru ? "4 теста, 1 ошибка" : "4 tests, 1 failed"}
        status={running ? "running" : failed ? "failed" : "passed"}
        duration={running ? undefined : "1.2s"}
        defaultOpen
      >
        {showGroup ? (
          <TestGroup name="checkout" status={phase === "t1" || phase === "t2" ? "running" : failed ? "failed" : "passed"}>
            {show1 ? (
              <TestResult name="button renders" status={phase === "t1" ? "running" : "passed"} duration={phase === "t1" ? undefined : "12ms"} />
            ) : null}
            {show2 ? (
              <TestResult
                name="cache key"
                status={phase === "t2" ? "running" : "failed"}
                duration={phase === "t2" ? undefined : "40ms"}
                error={phase === "t2" ? undefined : 'expected undefined to be "checkout"'}
                stack={phase === "t2" ? undefined : STACK}
              />
            ) : null}
            {show3 ? <TestResult name="input focus" status="passed" duration="9ms" /> : null}
            {show4 ? <TestResult name="theme slate" status="skipped" duration="1ms" /> : null}
          </TestGroup>
        ) : null}
      </TestResults>
      {showAnswer ? (
        <p className="text-sm text-foreground">
          {ru
            ? "Тест cache key падает: readCacheKey() возвращает undefined."
            : "The cache key test fails because readCacheKey() returns undefined."}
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

const rows: Array<[string, string, string]> = [
  ["title", "ReactNode", "—"],
  ["summary", "ReactNode", "—"],
  ["status", "pending | running | passed | failed | skipped", "passed, or failed when failed > 0"],
  ["passed", "number", "—"],
  ["failed", "number", "—"],
  ["skipped", "number", "—"],
  ["duration", "ReactNode", "—"],
  ["open", "boolean", "—"],
  ["defaultOpen", "boolean", "true"],
  ["onOpenChange", "(open: boolean) => void", "—"],
  ["collapsible", "boolean", "true"],
  ["disabled", "boolean", "false"],
  ["size", "sm | md | lg", "md"],
  ["variant", "default | minimal | timeline | card", "default"],
  ["name", "ReactNode", "—"],
  ["error", "ReactNode", "—"],
  ["stack", "ReactNode", "—"],
  ["label", "ReactNode", "screen reader only"],
];

export function TestResultsDocs({ locale }: { locale: Locale }) {
  const ru = locale === "ru";
  return (
    <div className="prose-dsn">
      <h1>Test Results</h1>
      <p>
        {ru
          ? "Шкала прогона внутри сообщения. Корневой контейнер прозрачный. Итог, группы и отдельные ошибки раскрываются независимо. Стрелка стоит сразу после названия. Успех приглушён, ошибка красная. Трассировка лежит в скруглённом блоке кода."
          : "A test trace inside a message. The root is transparent. The run, each group, and each failure open on their own. The chevron sits directly after the name. Passing tests stay muted and failures stay red. The stack trace sits in a rounded code block."}
      </p>

      <h2 id="preview">{ru ? "Чат" : "Full AI chat"}</h2>
      <p className="text-sm text-muted-foreground">Preview</p>
      <div className="not-prose my-3 max-w-md">
        <ChatReplay locale={locale} />
      </div>
      <p className="text-sm text-muted-foreground">Code</p>
      <CodeBlock
        code={`<TestResults title="4 tests, 1 failed" status="failed" duration="1.2s" defaultOpen>
  <TestGroup name="checkout" status="failed">
    <TestResult name="button renders" status="passed" duration="12ms" />
    <TestResult name="cache key" status="failed" duration="40ms" error="expected undefined to be checkout" stack={stack} />
    <TestResult name="input focus" status="passed" duration="9ms" />
    <TestResult name="theme slate" status="skipped" />
  </TestGroup>
</TestResults>`}
      />

      <h2 id="usage">{ru ? "Использование" : "Usage"}</h2>
      <p>
        {ru
          ? "Старый вызов с title, summary и TestResult остаётся рабочим. label больше не рисуется текстом «ПРОЙДЕН» или «ОШИБКА» — его слышит только скринридер. Ошибка раскрыта по умолчанию."
          : "The previous title, summary, and TestResult call still works. label is no longer painted as PASSED or FAILED text. A screen reader can still hear it. A failure opens by default."}
      </p>

      <Example
        id="passed"
        title={ru ? "Успех" : "Passed"}
        code={`<TestResults title="2 passed" status="passed">
  <TestResult name="button renders" status="passed" duration="12ms" />
  <TestResult name="input focus" status="passed" duration="9ms" />
</TestResults>`}
      >
        <TestResults title="2 passed" status="passed">
          <TestResult name="button renders" status="passed" duration="12ms" />
          <TestResult name="input focus" status="passed" duration="9ms" />
        </TestResults>
      </Example>

      <Example
        id="failed"
        title={ru ? "Ошибка" : "Failed"}
        code={`<TestResult name="cache key" status="failed" error="expected undefined to be checkout" stack="components/cache.test.tsx:18" />`}
      >
        <TestResults title="1 failed" status="failed">
          <TestResult name="cache key" status="failed" duration="40ms" error='expected undefined to be "checkout"' stack={STACK} />
        </TestResults>
      </Example>

      <Example
        id="groups"
        title={ru ? "Группы" : "Groups"}
        code={`<TestResults title="checkout" status="failed">
  <TestGroup name="components" status="failed">
    <TestResult name="cache key" status="failed" error="expected undefined" />
  </TestGroup>
  <TestGroup name="theme" status="passed">
    <TestResult name="slate" status="passed" />
  </TestGroup>
</TestResults>`}
      >
        <TestResults title="checkout" status="failed">
          <TestGroup name="components" status="failed">
            <TestResult name="cache key" status="failed" error="expected undefined to be checkout" />
          </TestGroup>
          <TestGroup name="theme" status="passed" defaultOpen={false}>
            <TestResult name="slate" status="passed" duration="8ms" />
          </TestGroup>
        </TestResults>
      </Example>

      <Example
        id="running"
        title="Running"
        code={`<TestResults title="Running tests" status="running">
  <TestResult name="button renders" status="running" />
</TestResults>`}
      >
        <TestResults title={ru ? "Запускаю тесты" : "Running tests"} status="running">
          <TestResult name="button renders" status="running" />
          <TestResult name="cache key" status="pending" />
        </TestResults>
      </Example>

      <Example
        id="skipped"
        title={ru ? "Пропуск" : "Skipped"}
        code={`<TestResult name="theme slate" status="skipped" />`}
      >
        <TestResults title="1 skipped" status="skipped">
          <TestResult name="theme slate" status="skipped" duration="1ms" />
        </TestResults>
      </Example>

      <Example
        id="compact"
        title="Compact"
        code={`<TestResults title="4 tests, 1 failed" size="sm" variant="timeline" status="failed" />`}
      >
        <TestResults title="4 tests, 1 failed" size="sm" variant="timeline" status="failed" duration="1.2s">
          <TestResult name="button renders" status="passed" duration="12ms" />
          <TestResult name="cache key" status="failed" error="expected undefined to be checkout" />
        </TestResults>
      </Example>

      <h2 id="reference">API</h2>
      <p>
        {ru
          ? "TestResults — итог. TestGroup — группа. TestResult — один тест. TestError — скруглённый блок с текстом ошибки и stack. Статус TestStatus: pending, running, passed, failed, skipped."
          : "TestResults is the run. TestGroup is a suite. TestResult is one test. TestError is the rounded block for the message and stack. TestStatus is pending, running, passed, failed, or skipped."}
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
