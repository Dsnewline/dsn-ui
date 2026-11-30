"use client";

import { useMemo, useState, type ReactNode } from "react";
import { Button, Checkbox, Message, MessageContent, ModelSelector, Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@dsnewline/ui";
import { CodeBlock } from "@/components/code-block";
import type { AiModelOption } from "@/lib/ai-composer-contract";
import type { Locale } from "@/lib/i18n";

type ModelSelectorVariant = "dropdown" | "popover" | "dialog";

const DEMO_MODELS: AiModelOption[] = [
  {
    id: "gpt-4.1",
    name: "GPT-4.1",
    provider: "OpenAI",
    description: "Strong general model with tools",
    contextWindow: 1_048_576,
    inputPricePer1M: 2,
    outputPricePer1M: 8,
    capabilities: ["text", "vision", "tools", "reasoning", "code"],
    logoUrl: "https://cdn.jsdelivr.net/gh/lobehub/lobe-icons@latest/packages/static-png/light/openai.png",
  },
  {
    id: "o3-mini",
    name: "o3-mini",
    provider: "OpenAI",
    description: "Fast reasoning for coding agents",
    contextWindow: 200_000,
    inputPricePer1M: 1.1,
    outputPricePer1M: 4.4,
    capabilities: ["text", "reasoning", "code", "tools"],
    logoUrl: "https://cdn.jsdelivr.net/gh/lobehub/lobe-icons@latest/packages/static-png/light/openai.png",
  },
  {
    id: "claude-sonnet",
    name: "Claude Sonnet 4",
    provider: "Anthropic",
    description: "Balanced coding and long context",
    contextWindow: 200_000,
    inputPricePer1M: 3,
    outputPricePer1M: 15,
    capabilities: ["text", "vision", "tools", "code", "reasoning"],
    logoUrl: "https://cdn.jsdelivr.net/gh/lobehub/lobe-icons@latest/packages/static-png/light/anthropic.png",
  },
  {
    id: "claude-haiku",
    name: "Claude Haiku",
    provider: "Anthropic",
    description: "Low latency replies",
    contextWindow: 200_000,
    inputPricePer1M: 0.8,
    outputPricePer1M: 4,
    capabilities: ["text", "vision", "tools"],
    logoUrl: "https://cdn.jsdelivr.net/gh/lobehub/lobe-icons@latest/packages/static-png/light/anthropic.png",
  },
  {
    id: "gemini-2.5",
    name: "Gemini 2.5 Pro",
    provider: "Google",
    description: "Multimodal research model",
    contextWindow: 1_000_000,
    inputPricePer1M: 1.25,
    outputPricePer1M: 10,
    capabilities: ["text", "vision", "audio", "video", "tools", "reasoning"],
    logoUrl: "https://cdn.jsdelivr.net/gh/lobehub/lobe-icons@latest/packages/static-png/light/gemini-color.png",
  },
  {
    id: "local-llama",
    name: "Local Llama 70B",
    provider: "Custom",
    description: "Self-hosted checkpoint",
    contextWindow: 128_000,
    custom: true,
    available: false,
    capabilities: ["text", "code"],
  },
];

function Example({ id, title, children, code }: { id: string; title: string; children: ReactNode; code: string }) {
  return (
    <section>
      <h2 id={id}>{title}</h2>
      <p className="text-sm text-muted-foreground">Preview</p>
      <div className="not-prose my-3 max-w-lg">{children}</div>
      <p className="text-sm text-muted-foreground">Code</p>
      <CodeBlock code={code} />
    </section>
  );
}

function ChatDemo({ locale }: { locale: Locale }) {
  const ru = locale === "ru";
  const [modelId, setModelId] = useState("claude-sonnet");
  const modelName = DEMO_MODELS.find((item) => item.id === modelId)?.name ?? modelId;

  return (
    <div className="flex flex-col gap-4 rounded-lg border border-border bg-background p-3">
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs text-muted-foreground">{ru ? "Ассистент" : "Assistant"}</span>
        <ModelSelector
          models={DEMO_MODELS}
          value={modelId}
          onValueChange={setModelId}
          variant="popover"
          label={ru ? "Модель" : "Model"}
          searchPlaceholder={ru ? "Поиск моделей…" : "Search models…"}
          favoritesLabel={ru ? "Избранное" : "Favorites"}
          recentLabel={ru ? "Недавние" : "Recently used"}
          emptyText={ru ? "Ничего не найдено" : "No models found"}
          defaultFavorites={["claude-sonnet"]}
          persistKey="dsn-docs-model-selector"
        />
      </div>
      <Message role="user">
        <MessageContent>
          {ru ? "Сравни подходы к кэшу изображений в Next.js." : "Compare image cache strategies in Next.js."}
        </MessageContent>
      </Message>
      <Message role="assistant">
        <MessageContent>
          {ru
            ? `Отвечаю через ${modelName}: начни с remotePatterns и отдельного cache key на билд.`
            : `Answering with ${modelName}: start with remotePatterns and a build-scoped cache key.`}
        </MessageContent>
      </Message>
    </div>
  );
}

function Playground({ locale }: { locale: Locale }) {
  const ru = locale === "ru";
  const [variant, setVariant] = useState<ModelSelectorVariant>("dropdown");
  const [value, setValue] = useState("gpt-4.1");
  const [groupByProvider, setGroupByProvider] = useState(true);
  const [showPricing, setShowPricing] = useState(true);
  const [showCapabilities, setShowCapabilities] = useState(true);
  const selected = useMemo(
    () => DEMO_MODELS.find((model) => model.id === value)?.name ?? value,
    [value],
  );

  return (
    <div className="not-prose flex flex-col gap-3">
      <div className="flex flex-wrap gap-3 text-sm">
        <label className="flex items-center gap-2">
          {ru ? "Вариант" : "Variant"}
          <Select value={variant} onValueChange={(next) => setVariant(next as ModelSelectorVariant)}>
            <SelectTrigger size="sm"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="dropdown">Dropdown</SelectItem>
              <SelectItem value="popover">Popover</SelectItem>
              <SelectItem value="dialog">Dialog</SelectItem>
            </SelectContent>
          </Select>
        </label>
        <label className="flex items-center gap-2">
          <Checkbox
            size="sm"
            checked={groupByProvider}
            onCheckedChange={(checked) => setGroupByProvider(checked === true)}
          />
          {ru ? "Группы" : "Groups"}
        </label>
        <label className="flex items-center gap-2">
          <Checkbox size="sm" checked={showPricing} onCheckedChange={(checked) => setShowPricing(checked === true)} />
          {ru ? "Цены" : "Pricing"}
        </label>
        <label className="flex items-center gap-2">
          <Checkbox
            size="sm"
            checked={showCapabilities}
            onCheckedChange={(checked) => setShowCapabilities(checked === true)}
          />
          {ru ? "Возможности" : "Capabilities"}
        </label>
      </div>
      <ModelSelector
        models={DEMO_MODELS}
        value={value}
        onValueChange={setValue}
        variant={variant}
        groupByProvider={groupByProvider}
        showPricing={showPricing}
        showCapabilities={showCapabilities}
        label={ru ? "Модель" : "Model"}
        searchPlaceholder={ru ? "Поиск моделей…" : "Search models…"}
        favoritesLabel={ru ? "Избранное" : "Favorites"}
        recentLabel={ru ? "Недавние" : "Recently used"}
      />
      <p className="text-sm text-muted-foreground">
        {ru ? "Выбрано:" : "Selected:"} <span className="text-foreground">{selected}</span>
      </p>
    </div>
  );
}

const rows: Array<[string, string, string]> = [
  ["models", "AiModelOption[]", "—"],
  ["value", "string", "—"],
  ["defaultValue", "string", "first available"],
  ["onValueChange", "(id: string) => void", "—"],
  ["onModelSelect", "(model: AiModelOption) => void", "—"],
  ["open", "boolean", "—"],
  ["defaultOpen", "boolean", "false"],
  ["onOpenChange", "(open: boolean) => void", "—"],
  ["variant", '"dropdown" | "popover" | "dialog"', "dropdown"],
  ["label", "string", "Model"],
  ["placeholder", "string", "Select model"],
  ["searchPlaceholder", "string", "Search models…"],
  ["favoritesLabel / recentLabel", "string", "Favorites / Recently used"],
  ["emptyText", "string", "No models found"],
  ["favorites / defaultFavorites", "string[]", "[]"],
  ["onFavoritesChange", "(ids: string[]) => void", "—"],
  ["recent / defaultRecent", "string[]", "[]"],
  ["onRecentChange", "(ids: string[]) => void", "—"],
  ["recentLimit", "number", "5"],
  ["groupByProvider", "boolean", "true"],
  ["showSearch", "boolean", "true"],
  ["showFavorites", "boolean", "true"],
  ["showRecent", "boolean", "true"],
  ["showPricing", "boolean", "true"],
  ["showCapabilities", "boolean", "true"],
  ["showContextWindow", "boolean", "true"],
  ["showUnavailable", "boolean", "true"],
  ["persistKey", "string", "—"],
  ["disabled", "boolean", "false"],
  ["align / side", "start | center | end / top | right | bottom | left", "start / bottom"],
  ["renderLogo", "(model) => ReactNode", "—"],
  ["renderMeta", "(model) => ReactNode", "—"],
  ["filterFn", "(model, query) => boolean", "modelMatchesQuery"],
  ["className / triggerClassName / contentClassName", "string", "—"],
];

export function ModelSelectorDocs({ locale }: { locale: Locale }) {
  const ru = locale === "ru";

  return (
    <div className="prose-dsn">
      <h1>Model Selector</h1>
      <p>
        {ru
          ? "Селектор AI-моделей в стиле ChatGPT и Cursor: группы провайдеров, логотипы, поиск, избранное, недавние, контекст, цены, возможности, custom и unavailable. Варианты Dropdown, Popover и Dialog. Не зависит от AI SDK."
          : "ChatGPT/Cursor-style AI model picker: provider groups, logos, search, favorites, recent, context window, pricing, capabilities, custom and unavailable states. Dropdown, Popover, and Dialog variants. No AI SDK dependency."}
      </p>

      <h2 id="preview">{ru ? "Чат" : "Full AI chat"}</h2>
      <p className="text-sm text-muted-foreground">Preview</p>
      <div className="not-prose my-3 max-w-lg">
        <ChatDemo locale={locale} />
      </div>
      <p className="text-sm text-muted-foreground">Code</p>
      <CodeBlock
        code={`const [modelId, setModelId] = useState("claude-sonnet");

<ModelSelector
  models={models}
  value={modelId}
  onValueChange={setModelId}
  variant="popover"
  defaultFavorites={["claude-sonnet"]}
/>`}
      />

      <Example
        id="dropdown"
        title={ru ? "Компактный Dropdown" : "Compact Dropdown"}
        code={`<ModelSelector models={models} defaultValue="gpt-4.1" variant="dropdown" />`}
      >
        <ModelSelector models={DEMO_MODELS} defaultValue="gpt-4.1" variant="dropdown" />
      </Example>

      <Example
        id="popover"
        title="Popover"
        code={`<ModelSelector models={models} defaultValue="claude-sonnet" variant="popover" />`}
      >
        <ModelSelector models={DEMO_MODELS} defaultValue="claude-sonnet" variant="popover" />
      </Example>

      <Example
        id="dialog"
        title="Dialog"
        code={`<ModelSelector models={models} defaultValue="gemini-2.5" variant="dialog" />`}
      >
        <ModelSelector models={DEMO_MODELS} defaultValue="gemini-2.5" variant="dialog" />
      </Example>

      <Example
        id="favorites"
        title={ru ? "Избранное и недавние" : "Favorites and recent"}
        code={`<ModelSelector
  models={models}
  defaultValue="gpt-4.1"
  defaultFavorites={["gpt-4.1", "claude-sonnet"]}
  defaultRecent={["o3-mini"]}
/>`}
      >
        <ModelSelector
          models={DEMO_MODELS}
          defaultValue="gpt-4.1"
          defaultFavorites={["gpt-4.1", "claude-sonnet"]}
          defaultRecent={["o3-mini"]}
        />
      </Example>

      <Example
        id="controlled"
        title="Controlled"
        code={`const [value, setValue] = useState("o3-mini");

<ModelSelector models={models} value={value} onValueChange={setValue} />`}
      >
        <ControlledSample />
      </Example>

      <Example
        id="custom-meta"
        title={ru ? "Без цен / только имена" : "Compact meta"}
        code={`<ModelSelector
  models={models}
  defaultValue="claude-haiku"
  showPricing={false}
  showCapabilities={false}
  showContextWindow={false}
/>`}
      >
        <ModelSelector
          models={DEMO_MODELS}
          defaultValue="claude-haiku"
          showPricing={false}
          showCapabilities={false}
          showContextWindow={false}
        />
      </Example>

      <h2 id="playground">{ru ? "Песочница" : "Playground"}</h2>
      <Playground locale={locale} />

      <h2 id="reference">API</h2>
      <p>
        {ru
          ? "AiModelOption совпадает с apps/docs/lib/ai-composer-contract.ts. ModelOption — legacy-алиас (label → name). Хелперы: normalizeModelOption, formatContextWindow, formatModelPrice, modelMatchesQuery, groupModelsByProvider."
          : "AiModelOption matches apps/docs/lib/ai-composer-contract.ts. ModelOption is a legacy alias (label → name). Helpers: normalizeModelOption, formatContextWindow, formatModelPrice, modelMatchesQuery, groupModelsByProvider."}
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

      <h2 id="contract">{ru ? "Контракт модели" : "Model contract"}</h2>
      <CodeBlock
        code={`type AiModelCapability =
  | "text" | "vision" | "audio" | "video"
  | "tools" | "reasoning" | "code" | "json";

type AiModelOption = {
  id: string;
  name: string;
  provider: string;
  description?: string;
  contextWindow?: number;
  inputPricePer1M?: number;
  outputPricePer1M?: number;
  capabilities?: AiModelCapability[];
  available?: boolean;
  custom?: boolean;
  logoUrl?: string;
  logo?: string;
};`}
      />

      <div className="not-prose mt-4">
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            setTimeout(() => document.getElementById("playground")?.scrollIntoView({ behavior: "smooth" }), 0);
          }}
        >
          {ru ? "К песочнице" : "Jump to playground"}
        </Button>
      </div>
    </div>
  );
}

function ControlledSample() {
  const [value, setValue] = useState("o3-mini");
  return <ModelSelector models={DEMO_MODELS} value={value} onValueChange={setValue} />;
}
