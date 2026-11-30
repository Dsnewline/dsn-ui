"use client";

import { useMemo, useRef, useState, type ReactNode } from "react";
import { PromptInput } from "@dsnewline/ui";
import { CodeBlock } from "@/components/code-block";
import type {
  AiModelOption,
  PromptAttachment,
  PromptSubmitPayload,
} from "@/lib/ai-composer-contract";
import type { Locale } from "@/lib/i18n";

type PromptInputStatus = "ready" | "submitted" | "streaming" | "error";

type PromptVoiceAdapter = {
  listening: boolean;
  start: (helpers?: { onTranscript: (text: string) => void }) => void | Promise<void>;
  stop: () => void | Promise<void>;
};

const MODELS: AiModelOption[] = [
  {
    id: "fast",
    name: "Fast",
    provider: "DSN",
    description: "Short answers",
    capabilities: ["text", "tools"],
  },
  {
    id: "careful",
    name: "Careful",
    provider: "DSN",
    description: "Longer reasoning",
    capabilities: ["text", "reasoning", "vision"],
  },
  {
    id: "code",
    name: "Code",
    provider: "DSN",
    description: "Repo-aware coding",
    capabilities: ["text", "code", "tools"],
  },
];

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

function LiveComposer({ locale }: { locale: Locale }) {
  const ru = locale === "ru";
  const [value, setValue] = useState("");
  const [modelId, setModelId] = useState("fast");
  const [status, setStatus] = useState<PromptInputStatus>("ready");
  const [listening, setListening] = useState(false);
  const [log, setLog] = useState<string[]>([]);
  const [lastPayload, setLastPayload] = useState<PromptSubmitPayload | null>(null);
  const timerRef = useRef<number | null>(null);

  const voiceAdapter = useMemo<PromptVoiceAdapter>(
    () => ({
      listening,
      start: ({ onTranscript } = { onTranscript: () => undefined }) => {
        setListening(true);
        if (timerRef.current) window.clearTimeout(timerRef.current);
        timerRef.current = window.setTimeout(() => {
          const sample = ru ? "Проверь кэш деплоя" : "Check the deploy cache";
          onTranscript?.(sample);
          setListening(false);
          setLog((rows) => [ru ? `Голос: ${sample}` : `Voice: ${sample}`, ...rows].slice(0, 6));
        }, 700);
      },
      stop: () => {
        if (timerRef.current) window.clearTimeout(timerRef.current);
        setListening(false);
      },
    }),
    [listening, ru],
  );

  return (
    <div className="flex flex-col gap-3">
      <PromptInput
        value={value}
        onValueChange={setValue}
        modelId={modelId}
        onModelChange={setModelId}
        models={MODELS}
        status={status}
        placeholder={ru ? "Спросите про деплой…" : "Ask about the deploy…"}
        submitLabel={ru ? "Отправить" : "Send"}
        stopLabel={ru ? "Стоп" : "Stop"}
        attachLabel={ru ? "Прикрепить" : "Attach"}
        voiceLabel={ru ? "Голос" : "Voice input"}
        toolsLabel={ru ? "Инструменты" : "Tools"}
        tools={[
          { id: "web", label: ru ? "Поиск в веб" : "Web search", description: ru ? "Свежие источники" : "Fresh sources" },
          { id: "repo", label: ru ? "Поиск в репо" : "Repo search", description: ru ? "Код и docs" : "Code and docs" },
        ]}
        onToolSelect={(id) =>
          setLog((rows) => [ru ? `Инструмент: ${id}` : `Tool: ${id}`, ...rows].slice(0, 6))
        }
        voiceAdapter={voiceAdapter}
        onVoiceTranscript={(transcript) =>
          setLog((rows) => [ru ? `Транскрипт: ${transcript}` : `Transcript: ${transcript}`, ...rows].slice(0, 6))
        }
        onSubmit={(payload) => {
          setLastPayload(payload);
          setStatus("streaming");
          setLog((rows) =>
            [
              ru
                ? `Отправлено · ${payload.modelId ?? "—"} · вложений ${payload.attachments.length}`
                : `Sent · ${payload.modelId ?? "—"} · ${payload.attachments.length} attachment(s)`,
              ...rows,
            ].slice(0, 6),
          );
          window.setTimeout(() => setStatus("ready"), 1600);
        }}
        onStop={() => {
          setStatus("ready");
          setLog((rows) => [ru ? "Генерация остановлена" : "Generation stopped", ...rows].slice(0, 6));
        }}
        header={
          <span>
            {ru ? "Модель" : "Model"}: {MODELS.find((m) => m.id === modelId)?.name}
          </span>
        }
        footer={
          <span>
            {ru
              ? "Enter — отправить · Shift+Enter — новая строка · перетащите файлы"
              : "Enter to send · Shift+Enter newline · drop files"}
          </span>
        }
      />
      {lastPayload ? (
        <pre className="dsn-scroll overflow-auto rounded-md border border-border bg-muted/40 p-3 text-xs text-foreground">
          {JSON.stringify(
            {
              text: lastPayload.text,
              modelId: lastPayload.modelId,
              attachments: lastPayload.attachments.map((item: PromptAttachment) => ({
                id: item.id,
                name: item.name,
                mimeType: item.mimeType,
                size: item.size,
              })),
            },
            null,
            2,
          )}
        </pre>
      ) : null}
      {log.length > 0 ? (
        <ul className="m-0 list-disc space-y-1 ps-5 text-sm text-muted-foreground">
          {log.map((row) => (
            <li key={row}>{row}</li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

function SlotDemo({ locale }: { locale: Locale }) {
  const ru = locale === "ru";
  const [modelId, setModelId] = useState("careful");
  return (
    <PromptInput
      defaultValue={ru ? "Сравни Fast и Careful" : "Compare Fast and Careful"}
      modelId={modelId}
      onModelChange={setModelId}
      models={MODELS}
      modelSelector={({ modelId: id, onModelChange, disabled }) => (
        <select
          className="rounded-md border border-border bg-background px-2 py-1 text-sm"
          value={id}
          disabled={disabled}
          aria-label={ru ? "Модель" : "Model"}
          onChange={(event) => onModelChange(event.target.value)}
        >
          {MODELS.map((model) => (
            <option key={model.id} value={model.id}>
              {model.name} · {model.provider}
            </option>
          ))}
        </select>
      )}
      before={<span className="text-xs text-muted-foreground">@</span>}
      after={<span className="text-xs text-muted-foreground">⌘↵</span>}
      submitLabel={ru ? "Отправить" : "Send"}
      onSubmit={() => undefined}
    />
  );
}

function Playground({ locale }: { locale: Locale }) {
  const ru = locale === "ru";
  const [status, setStatus] = useState<PromptInputStatus>("ready");
  const [disabled, setDisabled] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitMode, setSubmitMode] = useState<"enter" | "mod+enter" | "none">("enter");

  return (
    <section>
      <h2 id="playground">{ru ? "Песочница" : "Playground"}</h2>
      <div className="not-prose my-3 flex max-w-xl flex-col gap-3">
        <div className="grid gap-2 sm:grid-cols-2">
          <label className="flex flex-col gap-1 text-sm">
            <span className="text-muted-foreground">status</span>
            <select
              className="rounded-md border border-border bg-background px-2 py-1.5 text-sm"
              value={status}
              onChange={(event) => setStatus(event.target.value as PromptInputStatus)}
            >
              <option value="ready">ready</option>
              <option value="submitted">submitted</option>
              <option value="streaming">streaming</option>
              <option value="error">error</option>
            </select>
          </label>
          <label className="flex flex-col gap-1 text-sm">
            <span className="text-muted-foreground">submitMode</span>
            <select
              className="rounded-md border border-border bg-background px-2 py-1.5 text-sm"
              value={submitMode}
              onChange={(event) => setSubmitMode(event.target.value as typeof submitMode)}
            >
              <option value="enter">enter</option>
              <option value="mod+enter">mod+enter</option>
              <option value="none">none</option>
            </select>
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={disabled} onChange={(event) => setDisabled(event.target.checked)} />
            <span>disabled</span>
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={loading} onChange={(event) => setLoading(event.target.checked)} />
            <span>loading</span>
          </label>
        </div>
        <PromptInput
          defaultValue={ru ? "Черновик сообщения" : "Draft message"}
          status={status}
          disabled={disabled}
          loading={loading}
          submitMode={submitMode}
          models={MODELS}
          defaultModelId="fast"
          submitLabel={ru ? "Отправить" : "Send"}
          stopLabel={ru ? "Стоп" : "Stop"}
          onSubmit={() => undefined}
          onStop={() => setStatus("ready")}
        />
      </div>
    </section>
  );
}

const rows: Array<[string, string, string]> = [
  ["value / defaultValue", "string", "— / \"\""],
  ["onValueChange", "(value: string) => void", "—"],
  ["attachments / defaultAttachments", "PromptAttachment[]", "— / []"],
  ["onAttachmentsChange", "(attachments) => void", "—"],
  ["modelId / defaultModelId", "string", "—"],
  ["onModelChange", "(modelId: string) => void", "—"],
  ["models", "AiModelOption[]", "[]"],
  ["modelSelector", "ReactNode | (ctx) => ReactNode", "built-in select"],
  ["tools", "PromptToolOption[]", "—"],
  ["onToolSelect", "(toolId: string) => void", "—"],
  ["voiceAdapter", "{ start, stop, listening }", "—"],
  ["onVoiceTranscript", "(transcript: string) => void", "—"],
  ["onSubmit", "(payload: PromptSubmitPayload) => void", "—"],
  ["onStop", "() => void", "—"],
  ["status", "ready | submitted | streaming | error", "ready"],
  ["submitMode", "enter | mod+enter | none", "enter"],
  ["disabled / loading", "boolean", "false"],
  ["clearOnSubmit", "boolean", "true"],
  ["accept / multiple / maxAttachments", "file input opts", "— / true / —"],
  ["minRows / maxRows", "number", "1 / 8"],
  ["header / footer / before / after", "ReactNode", "—"],
  ["className", "string", "—"],
];

export function PromptInputDocs({ locale }: { locale: Locale }) {
  const ru = locale === "ru";
  return (
    <div className="prose-dsn">
      <h1>Prompt Input</h1>
      <p>
        {ru
          ? "Компактный композер в духе ChatGPT/Claude: autosize, вложения с drag-and-drop, слот модели, меню инструментов, голос через адаптер, submit/stop. Без зависимости от AI SDK — только props и колбэки."
          : "A compact ChatGPT/Claude-style composer: autosize, attachments with drag-and-drop, a model slot, tools menu, voice via adapter, and submit/stop. No AI SDK dependency — props and callbacks only."}
      </p>

      <h2 id="preview">{ru ? "Интерактивный композер" : "Interactive composer"}</h2>
      <p className="text-sm text-muted-foreground">Preview</p>
      <div className="not-prose my-3 max-w-xl">
        <LiveComposer locale={locale} />
      </div>
      <p className="text-sm text-muted-foreground">Code</p>
      <CodeBlock
        code={`<PromptInput
  value={value}
  onValueChange={setValue}
  modelId={modelId}
  onModelChange={setModelId}
  models={models}
  status={status}
  tools={[{ id: "web", label: "Web search" }]}
  onToolSelect={(id) => console.log(id)}
  voiceAdapter={voiceAdapter}
  onVoiceTranscript={setTranscript}
  onSubmit={(payload) => send(payload)}
  onStop={() => stop()}
/>`}
      />

      <Example
        id="model-slot"
        title={ru ? "Слот модели" : "Model selector slot"}
        code={`<PromptInput
  models={models}
  modelId={modelId}
  onModelChange={setModelId}
  modelSelector={({ modelId, onModelChange, disabled }) => (
    <ModelSelector value={modelId} onValueChange={onModelChange} disabled={disabled} />
  )}
/>`}
      >
        <SlotDemo locale={locale} />
      </Example>

      <Example
        id="composition"
        title={ru ? "Связка с Suggestion / Queue" : "Compose with Suggestion / Queue"}
        code={`// Suggestion fills the composer
<Suggestion onFill={(prompt) => setValue(prompt)} />

// PromptInput enqueues work
<PromptInput
  onSubmit={(payload) =>
    enqueue({
      id: crypto.randomUUID(),
      content: payload.text,
      status: "pending",
      attachments: payload.attachments,
    })
  }
/>`}
      >
        <p className="text-sm text-muted-foreground">
          {ru
            ? "Suggestion заполняет поле запроса через onFill. Передайте models для встроенного ModelSelector или используйте слот modelSelector для его настройки. queueItemFromSubmit переносит в очередь текст, вложения и идентификатор модели."
            : "Suggestion fills the prompt through onFill. Pass models to use the built-in ModelSelector, or customize it with the modelSelector slot. queueItemFromSubmit carries the text, attachments, and model ID into the queue."}
        </p>
      </Example>

      <Playground locale={locale} />

      <h2 id="api">API</h2>
      <p>
        {ru
          ? "Ограничения accept, multiple и maxAttachments действуют в диалоге выбора файлов и при перетаскивании. Локальные вложения передаются как File. Для показа изображения после отправки создайте URL из file и освободите его при удалении изображения. Для загруженных файлов можно передать готовый url."
          : "The file picker and drag and drop both use accept, multiple, and maxAttachments. Local attachments carry the original File. To display an image after submission, create a URL from file and revoke it when the image is removed. For uploaded files, supply a url."}
      </p>
      <div className="dsn-scroll not-prose overflow-x-auto">
        <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-border text-muted-foreground">
              <th className="py-2 pe-3 font-medium">Prop</th>
              <th className="py-2 pe-3 font-medium">Type</th>
              <th className="py-2 font-medium">Default</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([name, type, fallback]) => (
              <tr key={name} className="border-b border-border/70 align-top">
                <td className="py-2 pe-3 font-mono text-xs">{name}</td>
                <td className="py-2 pe-3 font-mono text-xs text-muted-foreground">{type}</td>
                <td className="py-2 font-mono text-xs text-muted-foreground">{fallback}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 id="types">Types</h2>
      <CodeBlock
        code={`type PromptSubmitPayload = {
  text: string;
  modelId?: string;
  attachments: PromptAttachment[];
};

type PromptAttachment = {
  id: string;
  name: string;
  mimeType: string;
  size: number;
  url?: string;
  file?: File;
};

type PromptVoiceAdapter = {
  listening: boolean;
  start: (helpers?: { onTranscript: (text: string) => void }) => void | Promise<void>;
  stop: () => void | Promise<void>;
};`}
      />
    </div>
  );
}
