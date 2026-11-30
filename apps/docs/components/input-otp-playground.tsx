"use client";

import { useMemo, useState } from "react";
import {
  InputOTP,
  InputOTPCountdown,
  InputOTPResend,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Switch,
  type InputOTPLayout,
  type InputOTPSize,
  type InputOTPStatus,
  type InputOTPVariant,
} from "@dsnewline/ui";
import { CodeBlock } from "./code-block";
import type { Locale } from "@/lib/i18n";

const SIZES: InputOTPSize[] = ["xs", "sm", "md", "lg", "xl"];
const VARIANTS: InputOTPVariant[] = ["default", "outline", "filled", "underline", "ghost"];
const STATUSES: InputOTPStatus[] = ["default", "success", "warning", "error", "info"];
const LAYOUTS: InputOTPLayout[] = ["segmented", "grouped", "connected", "separated"];
const LENGTHS = ["4", "6", "8"] as const;

export function InputOtpPlayground({ locale }: { locale: Locale }) {
  const ru = locale === "ru";
  const [size, setSize] = useState<InputOTPSize>("md");
  const [variant, setVariant] = useState<InputOTPVariant>("default");
  const [status, setStatus] = useState<InputOTPStatus>("default");
  const [layout, setLayout] = useState<InputOTPLayout>("segmented");
  const [length, setLength] = useState<(typeof LENGTHS)[number]>("6");
  const [mask, setMask] = useState(false);
  const [grouped, setGrouped] = useState(true);
  const [value, setValue] = useState("");
  const [complete, setComplete] = useState("");

  const len = Number(length);
  const groups = grouped && len === 6 ? [3, 3] : grouped && len === 8 ? [4, 4] : undefined;

  const code = useMemo(() => {
    const props = [
      `length={${len}}`,
      `size="${size}"`,
      variant !== "default" ? `variant="${variant}"` : null,
      status !== "default" ? `status="${status}"` : null,
      layout !== "segmented" ? `layout="${layout}"` : null,
      groups ? `groups={[${groups.join(", ")}]}` : null,
      mask ? "mask" : null,
      `pattern="numeric"`,
      `label="${ru ? "Код" : "Code"}"`,
    ]
      .filter(Boolean)
      .join("\n  ");
    return `import { InputOTP } from "@dsnewline/ui";

<InputOTP
  ${props}
/>`;
  }, [groups, layout, len, mask, ru, size, status, variant]);

  return (
    <div className="not-prose grid gap-6 rounded-xl border border-border bg-card p-4 md:grid-cols-[1fr_280px]">
      <div className="space-y-4">
        <InputOTP
          length={len}
          size={size}
          variant={variant}
          status={status}
          layout={layout}
          groups={groups}
          mask={mask}
          pattern="numeric"
          label={ru ? "Код подтверждения" : "Verification code"}
          description={
            complete
              ? ru
                ? `Готово: ${complete}`
                : `Complete: ${complete}`
              : ru
                ? "Введите код из SMS"
                : "Enter the SMS code"
          }
          value={value}
          onChange={setValue}
          onComplete={setComplete}
        />
        <div className="flex flex-wrap items-center gap-3">
          <InputOTPCountdown seconds={45} />
          <InputOTPResend
            locale={locale}
            cooldown={45}
            onResend={async () => {
              setValue("");
              setComplete("");
            }}
          />
        </div>
        <CodeBlock code={code} />
      </div>
      <div className="space-y-3 text-sm">
        <label className="grid gap-1">
          <span>{ru ? "Длина" : "Length"}</span>
          <Select value={length} onValueChange={(v) => setLength(v as (typeof LENGTHS)[number])}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {LENGTHS.map((item) => (
                <SelectItem key={item} value={item}>
                  {item}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </label>
        <label className="grid gap-1">
          <span>{ru ? "Размер" : "Size"}</span>
          <Select value={size} onValueChange={(v) => setSize(v as InputOTPSize)}>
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
          <Select value={variant} onValueChange={(v) => setVariant(v as InputOTPVariant)}>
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
          <Select value={status} onValueChange={(v) => setStatus(v as InputOTPStatus)}>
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
        <label className="grid gap-1">
          <span>{ru ? "Раскладка" : "Layout"}</span>
          <Select value={layout} onValueChange={(v) => setLayout(v as InputOTPLayout)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {LAYOUTS.map((item) => (
                <SelectItem key={item} value={item}>
                  {item}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </label>
        <div className="flex items-center justify-between gap-2">
          <span>mask</span>
          <Switch checked={mask} onCheckedChange={setMask} />
        </div>
        <div className="flex items-center justify-between gap-2">
          <span>groups</span>
          <Switch checked={grouped} onCheckedChange={setGrouped} />
        </div>
      </div>
    </div>
  );
}
