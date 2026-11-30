"use client";

import { useMemo, useState } from "react";
import {
  Button,
  Input,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Switch,
  type LabelSize,
  type LabelStatus,
  type LabelVariant,
  type LabelWeight,
} from "@dsnewline/ui";
import { Mail } from "@dsnewline/icons";
import { CodeBlock } from "./code-block";
import type { Locale } from "@/lib/i18n";

const SIZES: LabelSize[] = ["xs", "sm", "md", "lg", "xl", "2xl"];
const WEIGHTS: LabelWeight[] = ["normal", "medium", "semibold", "bold"];
const VARIANTS: LabelVariant[] = ["default", "muted", "subtle", "strong", "uppercase"];
const STATUSES: LabelStatus[] = ["default", "success", "warning", "error", "info"];

export function LabelPlayground({ locale }: { locale: Locale }) {
  const ru = locale === "ru";
  const [size, setSize] = useState<LabelSize>("md");
  const [weight, setWeight] = useState<LabelWeight>("medium");
  const [variant, setVariant] = useState<LabelVariant>("default");
  const [status, setStatus] = useState<LabelStatus>("default");
  const [required, setRequired] = useState(true);
  const [optional, setOptional] = useState(false);
  const [withIcon, setWithIcon] = useState(true);
  const [withTooltip, setWithTooltip] = useState(true);
  const [withBadge, setWithBadge] = useState(false);
  const [withAction, setWithAction] = useState(false);
  const [withDescription, setWithDescription] = useState(true);
  const [text, setText] = useState(ru ? "Эл. почта" : "Email");

  const code = useMemo(() => {
    const props = [
      `htmlFor="email"`,
      `size="${size}"`,
      `weight="${weight}"`,
      `variant="${variant}"`,
      status !== "default" ? `status="${status}"` : null,
      required ? "required" : null,
      optional ? "optional" : null,
      `locale="${locale}"`,
      withIcon ? "icon={<Mail />}" : null,
      withTooltip ? `tooltip="${ru ? "Рабочая почта" : "Work email"}"` : null,
      withBadge ? 'badge="New"' : null,
      withAction ? "action={<Button size=\"sm\" variant=\"link\">Edit</Button>}" : null,
      withDescription
        ? `description="${ru ? "Мы не передаём адрес третьим лицам." : "We never share your address."}"`
        : null,
    ]
      .filter(Boolean)
      .join("\n      ");

    return `import { Label, Input } from "@dsnewline/ui";
import { Mail } from "@dsnewline/icons";

export function Example() {
  return (
    <>
      <Label
      ${props}
      >
        ${text}
      </Label>
      <Input id="email" type="email" />
    </>
  );
}`;
  }, [
    size,
    weight,
    variant,
    status,
    required,
    optional,
    withIcon,
    withTooltip,
    withBadge,
    withAction,
    withDescription,
    text,
    locale,
    ru,
  ]);

  return (
    <div className="overflow-hidden rounded-[var(--radius-lg)] border border-border">
      <div className="grid gap-0 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="flex min-h-[220px] items-center justify-center bg-[var(--docs-preview-bg)] p-6">
          <div className="w-full max-w-sm space-y-2">
            <Label
              htmlFor="label-playground-email"
              size={size}
              weight={weight}
              variant={variant}
              status={status}
              required={required}
              optional={optional}
              locale={locale}
              icon={withIcon ? <Mail /> : undefined}
              tooltip={withTooltip ? (ru ? "Рабочая почта" : "Work email") : undefined}
              badge={withBadge ? "New" : undefined}
              action={
                withAction ? (
                  <Button size="sm" variant="link">
                    {ru ? "Изменить" : "Edit"}
                  </Button>
                ) : undefined
              }
              description={
                withDescription
                  ? ru
                    ? "Мы не передаём адрес третьим лицам."
                    : "We never share your address."
                  : undefined
              }
            >
              {text}
            </Label>
            <Input id="label-playground-email" type="email" placeholder="ada@lovelace.dev" />
          </div>
        </div>
        <div className="space-y-3 border-t border-border bg-[var(--docs-surface)] p-4 lg:border-t-0 lg:border-l">
          <div className="grid gap-2">
            <Label htmlFor="lp-text">{ru ? "Текст" : "Text"}</Label>
            <Input id="lp-text" value={text} onChange={(e) => setText(e.target.value)} />
          </div>
          <FieldSelect
            label={ru ? "Размер" : "Size"}
            value={size}
            onValueChange={(v) => setSize(v as LabelSize)}
            options={SIZES}
          />
          <FieldSelect
            label={ru ? "Насыщенность" : "Weight"}
            value={weight}
            onValueChange={(v) => setWeight(v as LabelWeight)}
            options={WEIGHTS}
          />
          <FieldSelect
            label={ru ? "Вариант" : "Variant"}
            value={variant}
            onValueChange={(v) => setVariant(v as LabelVariant)}
            options={VARIANTS}
          />
          <FieldSelect
            label={ru ? "Статус" : "Status"}
            value={status}
            onValueChange={(v) => setStatus(v as LabelStatus)}
            options={STATUSES}
          />
          <ToggleRow label={ru ? "Обязательное" : "Required"} checked={required} onCheckedChange={setRequired} />
          <ToggleRow label={ru ? "Необязательное" : "Optional"} checked={optional} onCheckedChange={setOptional} />
          <ToggleRow label={ru ? "Иконка" : "Icon"} checked={withIcon} onCheckedChange={setWithIcon} />
          <ToggleRow label="Tooltip" checked={withTooltip} onCheckedChange={setWithTooltip} />
          <ToggleRow label="Badge" checked={withBadge} onCheckedChange={setWithBadge} />
          <ToggleRow label="Action" checked={withAction} onCheckedChange={setWithAction} />
          <ToggleRow
            label={ru ? "Описание" : "Description"}
            checked={withDescription}
            onCheckedChange={setWithDescription}
          />
        </div>
      </div>
      <div className="border-t border-border p-3">
        <CodeBlock code={code} />
      </div>
    </div>
  );
}

function FieldSelect({
  label,
  value,
  onValueChange,
  options,
}: {
  label: string;
  value: string;
  onValueChange: (v: string) => void;
  options: string[];
}) {
  const id = `lp-${label}`;
  return (
    <div className="grid gap-1.5">
      <Label htmlFor={id} size="sm">
        {label}
      </Label>
      <Select value={value} onValueChange={onValueChange}>
        <SelectTrigger id={id} size="sm">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {options.map((opt) => (
            <SelectItem key={opt} value={opt}>
              {opt}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

function ToggleRow({
  label,
  checked,
  onCheckedChange,
}: {
  label: string;
  checked: boolean;
  onCheckedChange: (v: boolean) => void;
}) {
  const id = `lp-toggle-${label}`;
  return (
    <div className="flex items-center justify-between gap-3">
      <Label htmlFor={id} size="sm">
        {label}
      </Label>
      <Switch id={id} checked={checked} onCheckedChange={onCheckedChange} />
    </div>
  );
}
