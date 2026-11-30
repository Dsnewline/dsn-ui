"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Button, Message, MessageContent, Suggestion, Suggestions } from "@dsnewline/ui";
import { CodeBlock } from "@/components/code-block";
import type { SuggestionItem } from "@/lib/ai-composer-contract";
import type { Locale } from "@/lib/i18n";

type SuggestionAction = "fill" | "send" | "select";
type SuggestionsAppearance = "button" | "card" | "chip";
type SuggestionsLayout = "wrap" | "scroll" | "grid";
type SuggestionsVariant = "empty" | "chips";

/** Local docs mirror of Prompt Input — Suggestion only talks via callbacks. */
function PromptPreview({
  value,
  onChange,
  lastSent,
  placeholder,
  sendLabel,
}: {
  value: string;
  onChange: (next: string) => void;
  lastSent: string | null;
  placeholder: string;
  sendLabel: string;
}) {
  return (
    <div className="flex flex-col gap-2 rounded-lg border border-border bg-background p-3">
      <textarea
        className="min-h-16 w-full resize-y rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        aria-label={placeholder}
      />
      <div className="flex items-center justify-between gap-2">
        <p className="truncate text-xs text-muted-foreground">
          {lastSent ? `Sent: ${lastSent}` : "—"}
        </p>
        <Button
          size="sm"
          disabled={!value.trim()}
          onClick={() => {
            /* parent owns send; this preview only shows local state */
          }}
        >
          {sendLabel}
        </Button>
      </div>
    </div>
  );
}

function emptyItems(ru: boolean): SuggestionItem[] {
  return [
    {
      id: "diff",
      label: ru ? "Объясни diff" : "Explain the diff",
      description: ru ? "Кратко и по делу" : "Plain-language summary",
      category: ru ? "Код" : "Code",
      icon: "search",
      prompt: ru ? "Объясни этот diff простым языком" : "Explain this diff in plain language",
    },
    {
      id: "perf",
      label: ru ? "Найди узкое место" : "Find the bottleneck",
      description: ru ? "Где тратится время" : "Where time is spent",
      category: ru ? "Код" : "Code",
      icon: "terminal",
      prompt: ru ? "Найди самый медленный шаг в этом пайплайне" : "Find the slowest step in this pipeline",
    },
    {
      id: "docs",
      label: ru ? "Подбери документацию" : "Pull relevant docs",
      description: ru ? "Ссылки и цитаты" : "Links and quotes",
      category: ru ? "Исследование" : "Research",
      icon: "book",
      prompt: ru ? "Найди релевантную документацию по этому API" : "Find relevant documentation for this API",
    },
    {
      id: "patch",
      label: ru ? "Предложи патч" : "Suggest a patch",
      description: ru ? "Минимальный фикс" : "Minimal fix",
      category: ru ? "Код" : "Code",
      icon: "pencil",
      prompt: ru ? "Предложи минимальный патч для этой ошибки" : "Suggest a minimal patch for this bug",
    },
  ];
}

function chipItems(ru: boolean): SuggestionItem[] {
  return [
    {
      id: "deeper",
      label: ru ? "Разверни подробнее" : "Go deeper",
      prompt: ru ? "Разверни ответ подробнее с примерами" : "Expand the answer with concrete examples",
      icon: "star",
    },
    {
      id: "tests",
      label: ru ? "Напиши тесты" : "Write tests",
      prompt: ru ? "Напиши unit-тесты для этого решения" : "Write unit tests for this solution",
      icon: "command",
    },
    {
      id: "alt",
      label: ru ? "Другой подход" : "Another approach",
      prompt: ru ? "Предложи альтернативный подход" : "Suggest an alternative approach",
      icon: "globe",
    },
    {
      id: "risks",
      label: ru ? "Какие риски?" : "What are the risks?",
      prompt: ru ? "Какие риски у этого решения?" : "What risks does this approach have?",
      icon: "file",
    },
    {
      id: "summary",
      label: ru ? "Суммируй в 3 пункта" : "Summarize in 3 bullets",
      prompt: ru ? "Суммируй ответ в три коротких пункта" : "Summarize the answer in three short bullets",
      icon: "book",
    },
  ];
}

function Example({ id, title, children, code }: { id: string; title: string; children: ReactNode; code: string }) {
  return (
    <section>
      <h2 id={id}>{title}</h2>
      <p className="text-sm text-muted-foreground">Preview</p>
      <div className="not-prose my-3 max-w-xl">{children}</div>
      <p className="text-sm text-muted-foreground">Code</p>
      <CodeBlock code={code} />
    </section>
  );
}

function EmptyStateDemo({ locale }: { locale: Locale }) {
  const ru = locale === "ru";
  const [prompt, setPrompt] = useState("");
  const [lastSent, setLastSent] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const items = useMemo(() => emptyItems(ru), [ru]);

  return (
    <div className="flex flex-col gap-3">
      <Suggestions
        variant="empty"
        appearance="card"
        layout="grid"
        groupByCategory
        label={ru ? "С чего начать" : "Get started"}
        title={ru ? "С чего начать" : "Get started"}
        items={items}
        value={selected}
        onValueChange={setSelected}
        action="fill"
        onSelect={(item) => setSelected(item.id)}
        onFill={(text) => setPrompt(text)}
      />
      <PromptPreview
        value={prompt}
        onChange={setPrompt}
        lastSent={lastSent}
        placeholder={ru ? "Сообщение…" : "Message…"}
        sendLabel={ru ? "Отправить" : "Send"}
      />
      <Button
        size="sm"
        variant="outline"
        className="self-start"
        disabled={!prompt.trim()}
        onClick={() => {
          setLastSent(prompt.trim());
          setPrompt("");
        }}
      >
        {ru ? "Симулировать fill → submit" : "Simulate fill → submit"}
      </Button>
    </div>
  );
}

function AfterAnswerDemo({ locale }: { locale: Locale }) {
  const ru = locale === "ru";
  const [prompt, setPrompt] = useState("");
  const [lastSent, setLastSent] = useState<string | null>(null);
  const items = useMemo(() => chipItems(ru), [ru]);

  return (
    <div className="flex flex-col gap-3">
      <Message role="assistant">
        <MessageContent>
          {ru
            ? "Кэш ключ стоит собирать из OS, Node и lockfile — иначе CI будет мисфитить."
            : "Build the cache key from OS, Node, and the lockfile — otherwise CI will miss."}
        </MessageContent>
      </Message>
      <Suggestions
        variant="chips"
        appearance="chip"
        layout="scroll"
        label={ru ? "Продолжить" : "Follow up"}
        items={items}
        action="send"
        onSelect={() => {}}
        onSend={(item) => {
          const text = item.prompt ?? item.label;
          setLastSent(text);
          setPrompt("");
        }}
        onFill={(text) => setPrompt(text)}
      />
      <PromptPreview
        value={prompt}
        onChange={setPrompt}
        lastSent={lastSent}
        placeholder={ru ? "Сообщение…" : "Message…"}
        sendLabel={ru ? "Отправить" : "Send"}
      />
      <p className="text-xs text-muted-foreground">
        {ru
          ? "Чипы вызывают onSend(item) — как «отправить сразу» в Prompt Input."
          : "Chips call onSend(item) — the Prompt Input “send immediately” path."}
      </p>
    </div>
  );
}

function FillVsSendDemo({ locale }: { locale: Locale }) {
  const ru = locale === "ru";
  const [prompt, setPrompt] = useState("");
  const [lastSent, setLastSent] = useState<string | null>(null);
  const [mode, setMode] = useState<SuggestionAction>("fill");
  const items = useMemo(() => chipItems(ru).slice(0, 3), [ru]);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap gap-2">
        <Button size="sm" variant={mode === "fill" ? "default" : "outline"} onClick={() => setMode("fill")}>
          onFill
        </Button>
        <Button size="sm" variant={mode === "send" ? "default" : "outline"} onClick={() => setMode("send")}>
          onSend
        </Button>
      </div>
      <Suggestions
        variant="chips"
        layout="wrap"
        items={items}
        action={mode}
        onSelect={() => {}}
        onFill={(text) => setPrompt(text)}
        onSend={(item) => {
          setLastSent(item.prompt ?? item.label);
          setPrompt("");
        }}
      />
      <PromptPreview
        value={prompt}
        onChange={setPrompt}
        lastSent={lastSent}
        placeholder={ru ? "Сообщение…" : "Message…"}
        sendLabel={ru ? "Отправить" : "Send"}
      />
    </div>
  );
}

function LoadingDemo({ locale }: { locale: Locale }) {
  const ru = locale === "ru";
  const [loading, setLoading] = useState(true);
  const [selectedPrompt, setSelectedPrompt] = useState("");
  const items = useMemo(() => emptyItems(ru).slice(0, 4), [ru]);

  useEffect(() => {
    if (!loading) return;
    const timer = window.setTimeout(() => setLoading(false), 1400);
    return () => window.clearTimeout(timer);
  }, [loading]);

  return (
    <div className="flex flex-col gap-3">
      <Suggestions
        variant="empty"
        appearance="card"
        layout="grid"
        items={items}
        loading={loading}
        skeletonCount={4}
        label={ru ? "Рекомендации" : "Recommendations"}
        onFill={setSelectedPrompt}
      />
      {selectedPrompt ? <p role="status" className="text-sm">{selectedPrompt}</p> : null}
      <Button size="sm" variant="outline" className="self-start" disabled={loading} onClick={() => {
        setSelectedPrompt("");
        setLoading(true);
      }}>
        Replay
      </Button>
    </div>
  );
}

function Playground({ locale }: { locale: Locale }) {
  const ru = locale === "ru";
  const [variant, setVariant] = useState<SuggestionsVariant>("empty");
  const [appearance, setAppearance] = useState<SuggestionsAppearance>("card");
  const [layout, setLayout] = useState<SuggestionsLayout>("grid");
  const [action, setAction] = useState<SuggestionAction>("fill");
  const [loading, setLoading] = useState(false);
  const [group, setGroup] = useState(true);
  const [prompt, setPrompt] = useState("");
  const [lastSent, setLastSent] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);

  const items = useMemo(
    () => (variant === "empty" ? emptyItems(ru) : chipItems(ru)),
    [ru, variant],
  );

  return (
    <div className="not-prose flex flex-col gap-3">
      <div className="flex flex-wrap gap-3 text-sm">
        <label className="flex items-center gap-2">
          variant
          <select
            className="rounded-md border border-border bg-background px-2 py-1"
            value={variant}
            onChange={(event) => {
              const next = event.target.value as SuggestionsVariant;
              setVariant(next);
              setAppearance(next === "empty" ? "card" : "chip");
              setLayout(next === "empty" ? "grid" : "scroll");
            }}
          >
            <option value="empty">empty</option>
            <option value="chips">chips</option>
          </select>
        </label>
        <label className="flex items-center gap-2">
          appearance
          <select
            className="rounded-md border border-border bg-background px-2 py-1"
            value={appearance}
            onChange={(event) => setAppearance(event.target.value as SuggestionsAppearance)}
          >
            <option value="card">card</option>
            <option value="chip">chip</option>
            <option value="button">button</option>
          </select>
        </label>
        <label className="flex items-center gap-2">
          layout
          <select
            className="rounded-md border border-border bg-background px-2 py-1"
            value={layout}
            onChange={(event) => setLayout(event.target.value as SuggestionsLayout)}
          >
            <option value="grid">grid</option>
            <option value="scroll">scroll</option>
            <option value="wrap">wrap</option>
          </select>
        </label>
        <label className="flex items-center gap-2">
          action
          <select
            className="rounded-md border border-border bg-background px-2 py-1"
            value={action}
            onChange={(event) => setAction(event.target.value as SuggestionAction)}
          >
            <option value="fill">fill</option>
            <option value="send">send</option>
            <option value="select">select</option>
          </select>
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={group} onChange={(event) => setGroup(event.target.checked)} />
          groupByCategory
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={loading} onChange={(event) => setLoading(event.target.checked)} />
          loading
        </label>
      </div>
      <Suggestions
        variant={variant}
        appearance={appearance}
        layout={layout}
        groupByCategory={group}
        loading={loading}
        items={items}
        value={selected}
        onValueChange={setSelected}
        action={action}
        label={ru ? "Подсказки" : "Suggestions"}
        onSelect={(item) => setSelected(item.id)}
        onFill={(text) => setPrompt(text)}
        onSend={(item) => {
          setLastSent(item.prompt ?? item.label);
          setPrompt("");
        }}
      />
      <PromptPreview
        value={prompt}
        onChange={setPrompt}
        lastSent={lastSent}
        placeholder={ru ? "Сообщение…" : "Message…"}
        sendLabel={ru ? "Отправить" : "Send"}
      />
    </div>
  );
}

const rows: Array<[string, string, string]> = [
  ["items", "SuggestionItem[]", "—"],
  ["label", "string", "—"],
  ["title", "ReactNode", "—"],
  ["variant", "empty | chips", "chips"],
  ["appearance", "button | card | chip", "from variant"],
  ["layout", "wrap | scroll | grid", "from variant"],
  ["groupByCategory", "boolean", "false"],
  ["loading", "boolean", "false"],
  ["skeletonCount", "number", "4"],
  ["value", "string | null", "—"],
  ["defaultValue", "string | null", "—"],
  ["onValueChange", "(id: string | null) => void", "—"],
  ["onSelect", "(item: SuggestionItem) => void", "—"],
  ["onFill", "(prompt: string) => void", "—"],
  ["onSend", "(item: SuggestionItem) => void", "—"],
  ["action", "fill | send | select", "fill"],
  ["disabled", "boolean", "false"],
  ["SuggestionItem.id", "string", "—"],
  ["SuggestionItem.label", "string", "—"],
  ["SuggestionItem.description", "string", "—"],
  ["SuggestionItem.category", "string", "—"],
  ["SuggestionItem.icon", "string", "—"],
  ["SuggestionItem.prompt", "string", "—"],
];

export function SuggestionDocs({ locale }: { locale: Locale }) {
  const ru = locale === "ru";

  return (
    <div className="prose-dsn">
      <h1>Suggestion</h1>
      <p>
        {ru
          ? "Интерактивные подсказки для пустого чата и follow-up чипы после ответа. Клик либо заполняет Prompt Input через onFill/onSelect, либо сразу отправляет через onSend — без привязки к AI SDK."
          : "Interactive empty-state prompts and post-answer follow-up chips. A click either fills Prompt Input via onFill/onSelect or sends immediately via onSend — no AI SDK coupling."}
      </p>

      <Example
        id="empty-state"
        title={ru ? "Пустой чат" : "Empty state"}
        code={`const [prompt, setPrompt] = useState("");

<Suggestions
  variant="empty"
  appearance="card"
  layout="grid"
  groupByCategory
  items={items}
  action="fill"
  onSelect={(item) => {}}
  onFill={(text) => setPrompt(text)}
/>`}
      >
        <EmptyStateDemo locale={locale} />
      </Example>

      <Example
        id="after-answer"
        title={ru ? "После ответа" : "After answer"}
        code={`<Suggestions
  variant="chips"
  layout="scroll"
  items={followUps}
  action="send"
  onSelect={() => {}}
  onSend={(item) => sendMessage(item.prompt ?? item.label)}
/>`}
      >
        <AfterAnswerDemo locale={locale} />
      </Example>

      <Example
        id="fill-send"
        title={ru ? "Fill vs Send" : "Fill vs Send"}
        code={`<Suggestions
  action={mode} // "fill" | "send"
  onFill={(prompt) => setInput(prompt)}
  onSend={(item) => submit(item.prompt ?? item.label)}
  items={items}
/>`}
      >
        <FillVsSendDemo locale={locale} />
      </Example>

      <Example
        id="loading"
        title={ru ? "Загрузка" : "Loading"}
        code={`<Suggestions items={items} loading skeletonCount={4} variant="empty" />`}
      >
        <LoadingDemo locale={locale} />
      </Example>

      <Example
        id="composition"
        title={ru ? "Композиция" : "Composition"}
        code={`<Suggestions label="Tips" layout="wrap" onFill={setPrompt} onSelect={() => {}}>
  <Suggestion item={{ id: "a", label: "Explain the diff", prompt: "Explain this diff" }} />
  <Suggestion>Find the bottleneck</Suggestion>
</Suggestions>`}
      >
        <CompositionDemo locale={locale} />
      </Example>

      <h2 id="playground">Playground</h2>
      <Playground locale={locale} />

      <h2 id="reference">API</h2>
      <p>
        {ru
          ? "Suggestions задаёт раскладку и действие по умолчанию. Вложенный Suggestion может задать свои action и обработчики. Передайте текст из onFill(prompt) в value компонента Prompt Input или обработайте отправку через onSend(item)."
          : "Suggestions sets the layout and default action. A nested Suggestion can supply its own action and callbacks. Use onFill(prompt) to set the Prompt Input value or handle submission with onSend(item)."}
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

function CompositionDemo({ locale }: { locale: Locale }) {
  const ru = locale === "ru";
  const [prompt, setPrompt] = useState("");
  return (
    <div className="flex flex-col gap-3">
      <Suggestions
        label={ru ? "Подсказки" : "Tips"}
        layout="wrap"
        action="fill"
        onSelect={() => {}}
        onFill={setPrompt}
      >
        <Suggestion
          item={{
            id: "a",
            label: ru ? "Объясни diff" : "Explain the diff",
            prompt: ru ? "Объясни этот diff" : "Explain this diff",
            icon: "search",
          }}
        />
        <Suggestion appearance="button">{ru ? "Найди узкое место" : "Find the bottleneck"}</Suggestion>
      </Suggestions>
      <p className="text-sm text-muted-foreground">{prompt || "—"}</p>
    </div>
  );
}
