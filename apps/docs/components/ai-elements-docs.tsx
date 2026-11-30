"use client";

import { aiElementPages as pages, isAiElementsSlug, type AiElementSlug as PageSlug } from "@/lib/ai-elements-meta";
import { useState } from "react";
import Link from "next/link";
import {
  Button,
  Checkpoint,
  Confirmation,
  Context,
  FileTree,
  FileTreeFile,
  FileTreeFolder,
  InlineCitation,
  Input,
  Message,
  MessageContent,
  Reasoning,
  Source,
  Sources,
  StackTrace,
  StackTraceFrame,
  Subagent,
  Task,
  TaskItem,
  Terminal,
  TerminalGroup,
  TestGroup,
  TestResult,
  TestResults,
  Tool,
  ToolInput,
  ToolOutput,
  type ConfirmationState,
} from "@dsnewline/ui";
import { ChatDocs } from "@/components/chat-docs";
import { ComponentPreview } from "@/components/component-preview";
import { ChainOfThoughtDocs } from "@/components/chain-of-thought-docs";
import { ReasoningDocs } from "@/components/reasoning-docs";
import { SourcesDocs } from "@/components/sources-docs";
import { StackTraceDocs } from "@/components/stack-trace-docs";
import { SubagentDocs } from "@/components/subagent-docs";
import { TestResultsDocs } from "@/components/test-results-docs";
import { ToolDocs } from "@/components/tool-docs";
import { TerminalDocs } from "@/components/terminal-docs";
import { SuggestionDocs } from "@/components/suggestion-docs";
import { PromptInputDocs } from "@/components/prompt-input-docs";
import { QueueDocs } from "@/components/queue-docs";
import { PlanDocs } from "@/components/plan-docs";
import { ModelSelectorDocs } from "@/components/model-selector-docs";
import type { Locale } from "@/lib/i18n";

function ConfirmationDemo({ locale }: { locale: Locale }) {
  const ru = locale === "ru";
  const [state, setState] = useState<ConfirmationState>("pending");
  const result =
    state === "approved"
      ? ru
        ? "Удаление разрешено"
        : "Delete approved"
      : ru
        ? "Превью оставлено"
        : "Preview kept";

  return (
    <Confirmation
      title={ru ? "Удалить превью-деплой?" : "Delete the preview deployment?"}
      description={ru ? "Это действие нельзя отменить." : "This cannot be undone."}
      approveLabel={ru ? "Удалить" : "Delete"}
      rejectLabel={ru ? "Оставить" : "Keep"}
      state={state}
      result={state === "pending" ? undefined : result}
      onApprove={() => setState("approved")}
      onReject={() => setState("rejected")}
    />
  );
}

function CheckpointDemo({ locale }: { locale: Locale }) {
  const ru = locale === "ru";
  const [restored, setRestored] = useState(false);
  return (
    <>
      <Checkpoint
        label={ru ? "Сохранено после плана" : "Saved after the plan"}
        timestamp={<time dateTime="14:30">14:30</time>}
        actionLabel={ru ? "Вернуть" : "Restore"}
        onRestore={() => setRestored(true)}
        confirmation={{
          title: ru ? "Восстановить контрольную точку?" : "Restore this checkpoint?",
          description: ru ? "Демонстрация вернётся к сохранённой версии." : "The demo will return to the saved version.",
          cancelLabel: ru ? "Отмена" : "Cancel",
        }}
        details={{
          label: ru ? "Изменённые файлы" : "Changed files",
          content: <FileTree label={ru ? "Изменённые файлы" : "Changed files"}><FileTreeFile name="next.config.ts" status="M" /></FileTree>,
        }}
      />
      <span role="status">{restored ? (ru ? "Версия восстановлена" : "Version restored") : null}</span>
    </>
  );
}

function FileTreeDemo({ locale }: { locale: Locale }) {
  const ru = locale === "ru";
  type DemoFile = { id: number; name: string; folder: "root" | "app" | "checkout"; status?: "M" | "A" | "R" };
  const [files, setFiles] = useState<DemoFile[]>([
    { id: 1, name: "page.tsx", folder: "app", status: "M" },
    { id: 2, name: "cache.ts", folder: "checkout" },
    { id: 3, name: "next.config.ts", folder: "root" },
  ]);
  const [selected, setSelected] = useState<number[]>([]);
  const [editing, setEditing] = useState<Pick<DemoFile, "name" | "folder"> & { id?: number }>();
  const labels = ru ? { M: "Изменён", A: "Добавлен", R: "Переименован" } : { M: "Modified", A: "Added", R: "Renamed" };
  const renderFiles = (folder: DemoFile["folder"]) => files.filter((file) => file.folder === folder).map((file) => (
    <FileTreeFile key={file.id} name={file.name} selected={selected.includes(file.id)}
      gitStatus={file.status ? { code: file.status, label: labels[file.status] } : undefined}
      onSelect={() => setSelected((current) => current.includes(file.id) ? current.filter((id) => id !== file.id) : [...current, file.id])}
      actions={[
        { id: "rename", label: ru ? "Переименовать" : "Rename", onSelect: () => setEditing(file) },
        { id: "delete", label: ru ? "Удалить из примера" : "Delete from demo", destructive: true, onSelect: () => {
          setFiles((current) => current.filter((item) => item.id !== file.id));
          setSelected((current) => current.filter((id) => id !== file.id));
        } },
      ]}
    />
  ));
  const addFile = (folder: DemoFile["folder"]) => ({
    id: "add",
    label: ru ? "Добавить файл" : "Add file",
    onSelect: () => setEditing({ folder, name: "" }),
  });
  const trimmed = editing?.name.trim();
  const canSave = Boolean(trimmed && !/[\\/]/.test(trimmed) && trimmed !== "." && trimmed !== ".." && !files.some(
    (item) => item.folder === editing?.folder && item.name === trimmed && item.id !== editing?.id,
  ));
  return (
    <div className="flex flex-col gap-2">
      <p className="text-muted-foreground text-xs">
        {ru ? "Для работы с файлами откройте контекстное меню правой кнопкой или Shift+F10." : "Right-click or press Shift+F10 to open file actions."}
      </p>
      <FileTree label={ru ? "Файлы" : "Files"} multiple
        searchLabel={ru ? "Поиск файлов" : "Search files"}
        searchPlaceholder={ru ? "Поиск файлов" : "Search files"}
        emptyLabel={ru ? "Файлы не найдены" : "No matching files"}
      >
        <FileTreeFolder name="app" actions={[addFile("app")]}>
          {renderFiles("app")}
          <FileTreeFolder name="checkout" defaultOpen={false} actions={[addFile("checkout")]}>
            {renderFiles("checkout")}
          </FileTreeFolder>
        </FileTreeFolder>
        {renderFiles("root")}
      </FileTree>
      {editing && <form className="flex flex-wrap items-center gap-2" onSubmit={(event) => {
        event.preventDefault();
        if (!canSave || !trimmed) return;
        setFiles((current) => editing.id === undefined ? [
          ...current,
          { ...editing, id: Math.max(0, ...current.map((item) => item.id)) + 1, name: trimmed, status: "A" },
        ] : current.map((item) => item.id === editing.id && item.name !== trimmed
          ? { ...item, name: trimmed, status: item.status === "A" ? "A" : "R" }
          : item));
        setEditing(undefined);
      }}>
        <Input aria-label={ru ? "Имя файла" : "File name"} placeholder={ru ? "Имя файла" : "File name"} value={editing.name}
          onChange={(event) => setEditing({ ...editing, name: event.currentTarget.value })} />
        <Button type="submit" size="sm" disabled={!canSave}>{ru ? "Сохранить" : "Save"}</Button>
        <Button type="button" size="sm" variant="ghost" onClick={() => setEditing(undefined)}>{ru ? "Отмена" : "Cancel"}</Button>
      </form>}
    </div>
  );
}

function PreviewFor({ slug, locale }: { slug: PageSlug; locale: Locale }) {
  const ru = locale === "ru";

  if (slug === "ai-elements/checkpoint") {
    return <CheckpointDemo locale={locale} />;
  }

  if (slug === "ai-elements/confirmation") return <ConfirmationDemo locale={locale} />;

  if (slug === "ai-elements/context") {
    return <Context label={ru ? "Контекст" : "Context"} used={18400} max={32000} locale={locale} variant="ring" details={{
      label: ru ? "Использование токенов" : "Token usage",
      breakdown: [
        { id: "messages", label: ru ? "Сообщения" : "Messages", tokens: 12400 },
        { id: "tools", label: ru ? "Инструменты" : "Tools", tokens: 6000 },
      ],
    }} />;
  }

  if (slug === "ai-elements/file-tree") {
    return <FileTreeDemo locale={locale} />;
  }

  if (slug === "ai-elements/inline-citation") {
    return (
      <p className="text-sm leading-6">
        {ru ? "Кэшируйте каталог картинок, а не хеш коммита" : "Cache the image directory, not the commit hash"}
        <InlineCitation index={1} href="https://nextjs.org/docs/app/api-reference/components/image" title="Image component" description={ru ? "Настройка оптимизации изображений" : "Image optimization configuration"} />
        .
      </p>
    );
  }

  if (slug === "ai-elements/message") {
    return (
      <div className="flex flex-col gap-3">
        <Message role="user">
          <MessageContent>{ru ? "Почему деплой долгий?" : "Why is the deploy slow?"}</MessageContent>
        </Message>
        <Message role="assistant">
          <MessageContent markdown={ru ? "Почти всё время уходит на **оптимизацию изображений**." : "Almost all of the time is **image optimization**."} />
        </Message>
      </div>
    );
  }

  if (slug === "ai-elements/reasoning") {
    return (
      <Reasoning title={ru ? "Рассуждение" : "Reasoning"} status="complete" defaultOpen>
        {ru
          ? "Шаг картинок занимает почти всю сборку, потому что ключ кэша включает хеш коммита."
          : "The image step dominates the build because the cache key includes the commit hash."}
      </Reasoning>
    );
  }

  if (slug === "ai-elements/sources") {
    return (
      <Sources title={ru ? "2 источника" : "2 sources"} defaultOpen>
        <Source href="https://nextjs.org/docs/app/api-reference/components/image" title="Image component" description="nextjs.org" />
        <Source href="https://vercel.com/docs/deployments/troubleshoot-a-build" title="Build cache" description="vercel.com" />
      </Sources>
    );
  }

  if (slug === "ai-elements/stack-trace") {
    return (
      <StackTrace title="TypeError: cache key is undefined">
        <StackTraceFrame name="optimizeImages" file="scripts/optimize-images.ts" line={42} active />
        <StackTraceFrame name="build" file="scripts/build.ts" line={11} />
      </StackTrace>
    );
  }

  if (slug === "ai-elements/subagent") {
    return (
      <Subagent name={ru ? "Агент документации" : "Docs agent"} status="running" defaultOpen>
        {ru ? "Читает страницу компонента Image." : "Reading the Image component page."}
      </Subagent>
    );
  }

  if (slug === "ai-elements/task") {
    return (
      <Task title={ru ? "Разобрать деплой checkout" : "Review the checkout deploy"} status="running" defaultOpen>
        <TaskItem title={ru ? "Прочитать лог" : "Read the log"} status="complete" />
        <TaskItem title={ru ? "Найти ключ кэша" : "Find the cache key"} status="running" />
        <TaskItem title={ru ? "Предложить патч" : "Suggest a patch"} status="pending" />
      </Task>
    );
  }

  if (slug === "ai-elements/terminal") {
    return (
      <TerminalGroup>
        <Terminal
          command="pnpm test"
          status="success"
          output={" \u001b[32m✓\u001b[0m 12 passed\n \u001b[31m✗\u001b[0m cache key is undefined"}
          exitCode={0}
          duration="820ms"
          defaultOpen
        />
      </TerminalGroup>
    );
  }

  if (slug === "ai-elements/test-results") {
    return (
      <TestResults title={ru ? "4 теста, 1 ошибка" : "4 tests, 1 failed"} status="failed" defaultOpen>
        <TestGroup name="checkout" status="failed">
          <TestResult name="button renders" status="passed" duration="12ms" />
          <TestResult name="cache key" status="failed" duration="40ms" error="expected undefined to be checkout" stack="components/cache.test.tsx:18" />
        </TestGroup>
      </TestResults>
    );
  }

  if (slug === "ai-elements/tool") {
    return (
      <Tool name="readBuildLog" status="complete" defaultOpen>
        <ToolInput>{'{ "deployment": "dpl_8Kx2" }'}</ToolInput>
        <ToolOutput>{ru ? "картинки 3 мин 52 с" : "images 3m 52s"}</ToolOutput>
      </Tool>
    );
  }

  return null;
}

export function AiElementsDocs({ slug, locale }: { slug: string; locale: Locale }) {
  if (!isAiElementsSlug(slug)) return null;
  if (slug === "ai-elements/chat") return <ChatDocs locale={locale} />;
  if (slug === "ai-elements/chain-of-thought") return <ChainOfThoughtDocs locale={locale} />;
  if (slug === "ai-elements/reasoning") return <ReasoningDocs locale={locale} />;
  if (slug === "ai-elements/sources") return <SourcesDocs locale={locale} />;
  if (slug === "ai-elements/stack-trace") return <StackTraceDocs locale={locale} />;
  if (slug === "ai-elements/subagent") return <SubagentDocs locale={locale} />;
  if (slug === "ai-elements/test-results") return <TestResultsDocs locale={locale} />;
  if (slug === "ai-elements/tool") return <ToolDocs locale={locale} />;
  if (slug === "ai-elements/terminal") return <TerminalDocs locale={locale} />;
  if (slug === "ai-elements/suggestion") return <SuggestionDocs locale={locale} />;
  if (slug === "ai-elements/prompt-input") return <PromptInputDocs locale={locale} />;
  if (slug === "ai-elements/queue") return <QueueDocs locale={locale} />;
  if (slug === "ai-elements/plan") return <PlanDocs locale={locale} />;
  if (slug === "ai-elements/model-selector") return <ModelSelectorDocs locale={locale} />;
  const page = pages[slug];
  const ru = locale === "ru";
  const description = ru ? page.ru : page.en;

  if (slug === "ai-elements") {
    return (
      <div className="prose-dsn">
        <h1>{page.title}</h1>
        <p>{description}</p>
        <p>
          {ru
            ? "Каждый компонент — клиентский модуль с директивой use client. Импортируйте его из @dsnewline/ui. Состояние диалога, модель и вызовы инструментов остаются в вашем приложении."
            : "Each component is a client module marked use client. Import it from @dsnewline/ui. Conversation state, the model, and tool calls stay in your app."}
        </p>
        <h2 id="components">{ru ? "Компоненты" : "Components"}</h2>
        <ul>
          {Object.entries(pages)
            .filter(([key]) => key !== "ai-elements")
            .map(([key, item]) => (
              <li key={key}>
                <Link href={`/${locale}/docs/${key}`}>{item.title}</Link>
              </li>
            ))}
        </ul>
      </div>
    );
  }

  return (
    <div className="prose-dsn">
      <h1>{page.title}</h1>
      <p>{description}</p>
      <h2 id="preview">{ru ? "Превью" : "Preview"}</h2>
      {"code" in page ? (
        <ComponentPreview
          locale={locale}
          code={page.code}
          preview={<div className="not-prose w-full"><PreviewFor slug={slug} locale={locale} /></div>}
        />
      ) : <PreviewFor slug={slug} locale={locale} />}
    </div>
  );
}
