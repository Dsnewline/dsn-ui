"use client";

import { useMemo, useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Switch,
  Textarea,
  type TextareaSize,
  type TextareaStatus,
  type TextareaVariant,
} from "@dsnewline/ui";
import { CodeBlock } from "./code-block";
import type { Locale } from "@/lib/i18n";

const SIZES: TextareaSize[] = ["xs", "sm", "md", "lg", "xl", "2xl"];
const VARIANTS: TextareaVariant[] = [
  "default",
  "outline",
  "filled",
  "ghost",
  "underline",
  "minimal",
  "floating",
];
const STATUSES: TextareaStatus[] = ["default", "success", "warning", "error", "info"];

export function TextareaPlayground({ locale }: { locale: Locale }) {
  const ru = locale === "ru";
  const [size, setSize] = useState<TextareaSize>("md");
  const [variant, setVariant] = useState<TextareaVariant>("default");
  const [status, setStatus] = useState<TextareaStatus>("default");
  const [floating, setFloating] = useState(false);
  const [autoResize, setAutoResize] = useState(true);
  const [clearable, setClearable] = useState(true);
  const [required, setRequired] = useState(false);
  const [showCount, setShowCount] = useState(true);
  const [value, setValue] = useState(ru ? "Черновик заметки" : "Draft note");

  const code = useMemo(() => {
    const props = [
      `label="${ru ? "Заметка" : "Note"}"`,
      `size="${size}"`,
      variant !== "default" ? `variant="${variant}"` : null,
      status !== "default" ? `status="${status}"` : null,
      floating || variant === "floating" ? "floating" : null,
      autoResize ? "autoResize" : null,
      clearable ? "clearable" : null,
      required ? "required" : null,
      showCount ? "showCharacterCount maxLength={240}" : null,
    ]
      .filter(Boolean)
      .join("\n  ");
    return `import { Textarea } from "@dsnewline/ui";

<Textarea
  ${props}
/>`;
  }, [autoResize, clearable, floating, required, ru, showCount, size, status, variant]);

  return (
    <div className="not-prose grid gap-6 rounded-xl border border-border bg-card p-4 md:grid-cols-[1fr_280px]">
      <div className="space-y-4">
        <Textarea
          label={ru ? "Заметка" : "Note"}
          locale={locale}
          size={size}
          variant={variant === "floating" ? "default" : variant}
          floating={floating || variant === "floating"}
          status={status}
          autoResize={autoResize}
          clearable={clearable}
          required={required}
          showCharacterCount={showCount}
          maxLength={240}
          value={value}
          onValueChange={setValue}
          description={ru ? "Поддерживает авто-высоту и счётчик." : "Supports autosize and counters."}
        />
        <CodeBlock code={code} />
      </div>
      <div className="space-y-3 text-sm">
        <label className="grid gap-1">
          <span>{ru ? "Размер" : "Size"}</span>
          <Select value={size} onValueChange={(v) => setSize(v as TextareaSize)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {SIZES.map((item) => (
                <SelectItem key={item} value={item}>
                  {item}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </label>
        <label className="grid gap-1">
          <span>{ru ? "Вариант" : "Variant"}</span>
          <Select value={variant} onValueChange={(v) => setVariant(v as TextareaVariant)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {VARIANTS.map((item) => (
                <SelectItem key={item} value={item}>
                  {item}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </label>
        <label className="grid gap-1">
          <span>{ru ? "Статус" : "Status"}</span>
          <Select value={status} onValueChange={(v) => setStatus(v as TextareaStatus)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {STATUSES.map((item) => (
                <SelectItem key={item} value={item}>
                  {item}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </label>
        <div className="flex items-center justify-between gap-2">
          <span>Floating</span>
          <Switch checked={floating} onCheckedChange={setFloating} />
        </div>
        <div className="flex items-center justify-between gap-2">
          <span>autoResize</span>
          <Switch checked={autoResize} onCheckedChange={setAutoResize} />
        </div>
        <div className="flex items-center justify-between gap-2">
          <span>clearable</span>
          <Switch checked={clearable} onCheckedChange={setClearable} />
        </div>
        <div className="flex items-center justify-between gap-2">
          <span>required</span>
          <Switch checked={required} onCheckedChange={setRequired} />
        </div>
        <div className="flex items-center justify-between gap-2">
          <span>{ru ? "Счётчик" : "Counter"}</span>
          <Switch checked={showCount} onCheckedChange={setShowCount} />
        </div>
      </div>
    </div>
  );
}
