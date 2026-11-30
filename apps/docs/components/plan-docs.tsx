"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Button, Message, MessageContent, Plan, PlanStep, type PlanStepChange, type PlanStepData } from "@dsnewline/ui";
import { CodeBlock } from "@/components/code-block";
import type { Locale } from "@/lib/i18n";

type PlanStepStatus = "pending" | "running" | "completed" | "complete" | "error" | "cancelled" | "skipped";
type PlanVariant = "default" | "minimal" | "timeline" | "card";
type Phase = "done" | "draft" | "confirm" | "s1" | "s1d" | "s2" | "s2d" | "s3" | "s3d" | "answer" | "cancelled";

const PHASES: Phase[] = ["draft", "confirm", "s1", "s1d", "s2", "s2d", "s3", "s3d", "answer", "done"];

type StepState = {
  status: PlanStepStatus;
  open?: boolean;
};

function ChatReplay({ locale }: { locale: Locale }) {
  const ru = locale === "ru";
  const [phase, setPhase] = useState<Phase>("done");
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (phase === "done" || phase === "confirm" || phase === "cancelled") return;
    const delay = phase === "draft" ? 700 : phase === "answer" ? 650 : 850;
    const index = PHASES.indexOf(phase);
    const timer = window.setTimeout(() => setPhase(PHASES[index + 1] ?? "done"), delay);
    return () => window.clearTimeout(timer);
  }, [phase]);

  const playing = phase !== "done" && phase !== "cancelled";
  const showPlan = phase !== "draft";
  const executing = ["s1", "s1d", "s2", "s2d", "s3", "s3d"].includes(phase);
  const showAnswer = phase === "answer" || phase === "done";
  const confirmed = executing || showAnswer;

  const steps: Record<"read" | "key" | "rebuild", StepState> = {
    read: {
      status: phase === "s1" ? "running" : confirmed ? "completed" : "pending",
    },
    key: {
      status:
        phase === "s2"
          ? "running"
          : ["s2d", "s3", "s3d", "answer", "done"].includes(phase)
            ? "completed"
            : "pending",
    },
    rebuild: {
      status: phase === "s3" ? "running" : phase === "s3d" || showAnswer ? "completed" : "pending",
    },
  };

  return (
    <div className="flex flex-col gap-4">
      <Message role="user">
        <MessageContent>{ru ? "Почини кэш картинок" : "Fix the image cache"}</MessageContent>
      </Message>
      {showPlan ? (
        <Plan
          key={run}
          title={ru ? "План: кэш картинок" : "Plan: image cache"}
          description={ru ? "Три шага до зелёной сборки" : "Three steps to a green build"}
          status={executing ? "executing" : showAnswer ? "completed" : confirmed ? "ready" : "draft"}
          confirmed={confirmed}
          cancelled={phase === "cancelled"}
          variant="timeline"
          defaultOpen
          onConfirm={phase === "confirm" ? () => setPhase("s1") : undefined}
          onCancel={phase === "confirm" ? () => setPhase("cancelled") : undefined}
          confirmLabel={ru ? "Подтвердить" : "Confirm"}
          cancelLabel={ru ? "Отмена" : "Cancel"}
        >
          <PlanStep
            id="read"
            title={ru ? "Прочитать лог сборки" : "Read the build log"}
            description={ru ? "Найти miss по ключу кэша" : "Find the cache-key miss"}
            status={steps.read.status}
            dependsOn={[]}
            defaultOpen
          />
          <PlanStep
            id="key"
            title={ru ? "Сменить ключ кэша" : "Change the cache key"}
            description={ru ? "Добавить hash коммита" : "Include the commit hash"}
            status={steps.key.status}
            dependsOn={["read"]}
            defaultOpen={steps.key.status === "running" || steps.key.status === "completed"}
          />
          <PlanStep
            id="rebuild"
            title={ru ? "Пересобрать" : "Rebuild"}
            description={ru ? "pnpm build" : "pnpm build"}
            status={steps.rebuild.status}
            dependsOn={["key"]}
            defaultOpen={steps.rebuild.status === "running" || steps.rebuild.status === "completed"}
          />
        </Plan>
      ) : null}
      {showAnswer ? (
        <p className="text-sm text-foreground">
          {ru
            ? "Ключ кэша теперь включает hash коммита — сборка зелёная."
            : "The cache key now includes the commit hash — the build is green."}
        </p>
      ) : null}
      <Button
        variant="outline"
        size="sm"
        className="self-start"
        disabled={playing && phase !== "answer"}
        onClick={() => {
          setRun((value) => value + 1);
          setPhase("draft");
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

function applyStepChange(steps: PlanStepData[], change: PlanStepChange): PlanStepData[] {
  if (change.type === "add" && !change.parentId) return [...steps, change.step];
  if (change.type === "replace") return change.steps;
  return steps.flatMap((step) => {
    if (change.type === "remove" && step.id === change.id) return [];
    if (change.type === "add" && step.id === change.parentId) {
      return [{ ...step, children: [...(step.children ?? []), change.step] }];
    }
    if (change.type === "rename" && step.id === change.id) return [{ ...step, title: change.title }];
    if (change.type === "checked" && step.id === change.id) {
      return [{ ...step, checked: change.checked, status: change.checked ? "completed" : "pending" }];
    }
    return [step.children ? { ...step, children: applyStepChange(step.children, change) } : step];
  });
}

function renderStep(step: PlanStepData): ReactNode {
  return (
    <PlanStep key={step.id} {...step} defaultOpen>
      {step.children?.map(renderStep)}
    </PlanStep>
  );
}

function EditableExample({ locale }: { locale: Locale }) {
  const ru = locale === "ru";
  const [steps, setSteps] = useState<PlanStepData[]>([
    { id: "a", title: ru ? "Анализ" : "Analyze", status: "pending" },
    { id: "b", title: ru ? "Патч" : "Patch", status: "pending" },
  ]);
  return (
    <Plan
      title={ru ? "Редактируемый план" : "Editable plan"}
      editable
      variant="timeline"
      defaultOpen
      onStepChange={(change) => setSteps((current) => applyStepChange(current, change))}
    >
      {steps.map(renderStep)}
    </Plan>
  );
}

function ConfirmExample({ locale }: { locale: Locale }) {
  const ru = locale === "ru";
  const [status, setStatus] = useState<"draft" | "completed" | "cancelled">("draft");
  return (
    <div className="flex flex-col gap-2">
      <Plan
        title={ru ? "Применить план" : "Apply plan"}
        variant="timeline"
        status={status}
        confirmed={status === "completed"}
        onConfirm={status === "draft" ? () => setStatus("completed") : undefined}
        onCancel={status === "draft" ? () => setStatus("cancelled") : undefined}
        confirmLabel={ru ? "Подтвердить" : "Confirm"}
        cancelLabel={ru ? "Отмена" : "Cancel"}
      >
        <PlanStep
          title={ru ? "Патч кэша" : "Patch cache"}
          status={status === "draft" ? "pending" : status}
          description={ru ? "Один файл" : "One file"}
        />
      </Plan>
      {status !== "draft" ? (
        <Button size="sm" variant="outline" className="self-start" onClick={() => setStatus("draft")}>
          {ru ? "Сбросить" : "Reset"}
        </Button>
      ) : null}
    </div>
  );
}

function Playground({ locale }: { locale: Locale }) {
  const ru = locale === "ru";
  const [status, setStatus] = useState<PlanStepStatus>("running");
  const [variant, setVariant] = useState<PlanVariant>("timeline");
  const [open, setOpen] = useState(true);
  return (
    <div className="not-prose flex flex-col gap-3">
      <div className="flex flex-wrap gap-3 text-sm">
        <label className="flex items-center gap-2">
          {ru ? "Статус шага" : "Step status"}
          <select
            className="rounded-md border border-border bg-background px-2 py-1"
            value={status}
            onChange={(event) => setStatus(event.target.value as PlanStepStatus)}
          >
            {["pending", "running", "completed", "error", "cancelled", "skipped"].map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <label className="flex items-center gap-2">
          Variant
          <select
            className="rounded-md border border-border bg-background px-2 py-1"
            value={variant}
            onChange={(event) => setVariant(event.target.value as PlanVariant)}
          >
            {["default", "minimal", "timeline", "card"].map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
      </div>
      <Plan
        title={ru ? "Песочница" : "Playground"}
        variant={variant}
        status={status === "running" ? "executing" : status === "completed" ? "completed" : "ready"}
        open={open}
        onOpenChange={setOpen}
        onConfirm={() => setStatus("completed")}
        onCancel={() => setStatus("cancelled")}
      >
        <PlanStep id="play" title={ru ? "Активный шаг" : "Active step"} status={status} description="Details" defaultOpen />
        <PlanStep id="next" title={ru ? "Следующий" : "Next"} status="pending" dependsOn={["play"]} />
      </Plan>
    </div>
  );
}

const rows: Array<[string, string, string]> = [
  ["title", "ReactNode", "—"],
  ["description", "ReactNode", "—"],
  ["status", "pending | running | completed | complete | error | cancelled | skipped | draft | ready | executing", "ready"],
  ["progress", "number 0–100", "from steps"],
  ["completedCount / totalCount", "number", "—"],
  ["open / defaultOpen", "boolean", "true"],
  ["onOpenChange", "(open: boolean) => void", "—"],
  ["collapsible", "boolean", "true"],
  ["disabled", "boolean", "false"],
  ["size", "sm | md | lg", "md"],
  ["variant", "default | minimal | timeline | card", "default"],
  ["showProgress / showStatus", "boolean", "true"],
  ["editable", "boolean", "false"],
  ["onConfirm / onCancel", "() => void", "—"],
  ["confirmLabel / cancelLabel", "string", "Confirm / Cancel"],
  ["confirmed / cancelled", "boolean", "false"],
  ["onStepChange", "(change: PlanStepChange) => void", "—"],
  ["onAddStep", "(parentId?: string) => void", "—"],
  ["onToggle", "(id: string, open: boolean) => void", "—"],
  ["PlanStep.id", "string", "stable open/checked store"],
  ["PlanStep.status", "PlanStepStatus", "pending"],
  ["PlanStep.checked / defaultChecked", "boolean", "from status"],
  ["PlanStep.onCheckedChange", "(checked: boolean) => void", "—"],
  ["PlanStep.onToggle / onOpenChange", "(open: boolean) => void", "—"],
  ["PlanStep.dependsOn", "string[]", "—"],
  ["PlanStep.description", "ReactNode", "—"],
  ["PlanStep.onRename / onRemove / onAddChild", "callbacks", "—"],
];

export function PlanDocs({ locale }: { locale: Locale }) {
  const ru = locale === "ru";
  return (
    <div className="prose-dsn">
      <h1>Plan</h1>
      <p>
        {ru
          ? "Интерактивный план агента внутри сообщения: вложенные шаги, чекбоксы, прогресс, статусы и подтверждение. Контейнер прозрачный, шкала как у Tool/Test Results. Без привязки к AI SDK — состояние держит приложение."
          : "An interactive agent plan inside a message: nested steps, checkboxes, progress, statuses, and confirm/cancel. The root stays transparent with a Tool/Test Results-style timeline. No AI SDK coupling — the app owns the state."}
      </p>

      <h2 id="preview">{ru ? "Чат" : "Full AI chat"}</h2>
      <p className="text-sm text-muted-foreground">Preview</p>
      <div className="not-prose my-3 max-w-md">
        <ChatReplay locale={locale} />
      </div>
      <p className="text-sm text-muted-foreground">Code</p>
      <CodeBlock
        code={`<Plan title="Plan: image cache" status="executing" variant="timeline" onConfirm={...} onCancel={...} defaultOpen>
  <PlanStep id="read" title="Read the build log" status="completed" description="Find the cache-key miss" />
  <PlanStep id="key" title="Change the cache key" status="running" dependsOn={["read"]} />
  <PlanStep id="rebuild" title="Rebuild" status="pending" dependsOn={["key"]} />
</Plan>`}
      />

      <h2 id="usage">{ru ? "Использование" : "Usage"}</h2>
      <p>
        {ru
          ? "Старый вызов Plan + PlanStep с status=\"complete\" остаётся рабочим (синоним completed). Держите id стабильными, чтобы открытие и чекбоксы не сбрасывались при стриминге статусов."
          : "The previous Plan + PlanStep call with status=\"complete\" still works (alias of completed). Keep ids stable so open and checked state survive status streaming."}
      </p>
      <CodeBlock
        code={`import { Plan, PlanStep } from "@dsnewline/ui";

<Plan title="Fix the image cache" onConfirm={run} onCancel={abort}>
  <PlanStep id="read" title="Read the build log" status="complete" />
  <PlanStep id="key" title="Change the cache key" status="running" dependsOn={["read"]} />
</Plan>`}
      />

      <Example
        id="statuses"
        title={ru ? "Статусы" : "Statuses"}
        code={`<Plan title="Statuses" variant="timeline">
  <PlanStep title="Pending" status="pending" />
  <PlanStep title="Running" status="running" />
  <PlanStep title="Done" status="completed" />
  <PlanStep title="Error" status="error" description="cache miss" />
  <PlanStep title="Skipped" status="skipped" />
  <PlanStep title="Cancelled" status="cancelled" />
</Plan>`}
      >
        <Plan title={ru ? "Статусы" : "Statuses"} variant="timeline" defaultOpen showStatus={false}>
          <PlanStep title="Pending" status="pending" />
          <PlanStep title="Running" status="running" />
          <PlanStep title="Done" status="completed" />
          <PlanStep title="Error" status="error" description="cache miss" defaultOpen />
          <PlanStep title="Skipped" status="skipped" />
          <PlanStep title="Cancelled" status="cancelled" />
        </Plan>
      </Example>

      <Example
        id="nested"
        title={ru ? "Вложенность" : "Nested"}
        code={`<PlanStep id="parent" title="Parent" status="running" defaultOpen>
  <PlanStep id="child" title="Child" status="pending" dependsOn={["parent"]} />
</PlanStep>`}
      >
        <Plan title={ru ? "Вложенный план" : "Nested plan"} variant="timeline" defaultOpen>
          <PlanStep id="parent" title="Parent" status="running" description="Owns two children" defaultOpen>
            <PlanStep id="child-a" title="Child A" status="completed" dependsOn={["parent"]} />
            <PlanStep id="child-b" title="Child B" status="pending" dependsOn={["child-a"]} />
          </PlanStep>
        </Plan>
      </Example>

      <Example
        id="confirm"
        title={ru ? "Подтверждение" : "Confirm"}
        code={`<Plan title="Apply" onConfirm={run} onCancel={abort} confirmLabel="Confirm" cancelLabel="Cancel">...</Plan>`}
      >
        <ConfirmExample locale={locale} />
      </Example>

      <Example id="editable" title={ru ? "Редактирование" : "Editable"} code={`<Plan editable onStepChange={...}>...</Plan>`}>
        <EditableExample locale={locale} />
      </Example>

      <Example
        id="compact"
        title="Compact"
        code={`<Plan title="3 steps" size="sm" variant="timeline" status="executing" />`}
      >
        <Plan title="3 steps" size="sm" variant="timeline" status="executing" defaultOpen>
          <PlanStep title="Read" status="completed" />
          <PlanStep title="Patch" status="running" />
          <PlanStep title="Build" status="pending" />
        </Plan>
      </Example>

      <Example
        id="card"
        title="Card"
        code={`<Plan title="Card plan" variant="card">...</Plan>`}
      >
        <Plan title={ru ? "Карточка" : "Card plan"} variant="card" defaultOpen>
          <PlanStep title="One" status="completed" />
          <PlanStep title="Two" status="pending" />
        </Plan>
      </Example>

      <h2 id="playground">Playground</h2>
      <Playground locale={locale} />

      <h2 id="reference">API</h2>
      <p>
        {ru
          ? "Plan — корень. PlanStep — шаг (можно вкладывать). PlanProgress / PlanActions — прогресс и кнопки. status=\"complete\" = completed. Стабильный id сохраняет open и checked при обновлениях."
          : "Plan is the root. PlanStep is a step (nestable). PlanProgress / PlanActions cover the bar and buttons. status=\"complete\" matches completed. A stable id keeps open and checked across updates."}
      </p>
      <div className="dsn-scroll not-prose overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr>
              <th className="border-b border-border py-2 pr-4">Prop</th>
              <th className="border-b border-border py-2 pr-4">Type</th>
              <th className="border-b border-border py-2">Default</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([prop, type, fallback]) => (
              <tr key={prop}>
                <td className="border-b border-border py-2 pr-4 font-mono text-xs">{prop}</td>
                <td className="border-b border-border py-2 pr-4 font-mono text-xs">{type}</td>
                <td className="border-b border-border py-2 font-mono text-xs">{fallback}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
