"use client";

import { useMemo, useState, type ReactNode } from "react";
import { PhoneInput, type PhoneInputValue } from "@dsnewline/ui";
import { CodeBlock } from "./code-block";
import type { Locale } from "@/lib/i18n";

const layouts = ["default", "compact", "minimal", "separated"] as const;
const variants = ["default", "outline", "filled", "ghost", "floating"] as const;
const sizes = ["xs", "sm", "md", "lg"] as const;
const formats = ["international", "national"] as const;
const modes = ["blur", "change", "submit"] as const;

export function PhoneInputPlayground({ locale }: { locale: Locale }) {
  const ru = locale === "ru";
  const [layout, setLayout] = useState<(typeof layouts)[number]>("default");
  const [variant, setVariant] = useState<(typeof variants)[number]>("default");
  const [size, setSize] = useState<(typeof sizes)[number]>("md");
  const [format, setFormat] = useState<(typeof formats)[number]>("international");
  const [country, setCountry] = useState("RU");
  const [showFlag, setShowFlag] = useState(true);
  const [showCountryName, setShowCountryName] = useState(true);
  const [showDialCode, setShowDialCode] = useState(true);
  const [clearable, setClearable] = useState(false);
  const [showExtension, setShowExtension] = useState(false);
  const [showValidation, setShowValidation] = useState(true);
  const [autoDetectCountry, setAutoDetectCountry] = useState(false);
  const [fixed, setFixed] = useState(false);
  const [validationMode, setValidationMode] = useState<(typeof modes)[number]>("blur");
  const [value, setValue] = useState<PhoneInputValue | null>(null);

  const code = useMemo(() => {
    const props = [
      `layout="${layout}"`,
      `variant="${variant}"`,
      `size="${size}"`,
      `format="${format}"`,
      `defaultCountry="${country}"`,
      `locale="${ru ? "ru" : "en"}"`,
      showFlag ? null : "showFlag={false}",
      showCountryName ? null : "showCountryName={false}",
      showDialCode ? null : "showDialCode={false}",
      clearable ? "clearable" : null,
      showExtension ? "showExtension" : null,
      showValidation ? "showValidation" : null,
      autoDetectCountry ? "autoDetectCountry" : null,
      fixed ? "fixedCountry" : null,
      `validationMode="${validationMode}"`,
      variant === "floating" ? `label="${ru ? "Телефон" : "Phone"}"` : null,
    ]
      .filter(Boolean)
      .join("\n      ");

    return `import { PhoneInput } from "@dsnewline/ui";

export function Example() {
  return (
    <PhoneInput
      ${props}
      onValueChange={(value) => console.log(value.e164)}
    />
  );
}`;
  }, [
    layout,
    variant,
    size,
    format,
    country,
    ru,
    showFlag,
    showCountryName,
    showDialCode,
    clearable,
    showExtension,
    showValidation,
    autoDetectCountry,
    fixed,
    validationMode,
  ]);

  return (
    <div className="not-prose grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
      <div className="space-y-3 rounded-[var(--radius)] border border-border p-3 text-sm">
        <Field label="layout">
          <Select value={layout} options={layouts} onChange={setLayout} />
        </Field>
        <Field label="variant">
          <Select value={variant} options={variants} onChange={setVariant} />
        </Field>
        <Field label="size">
          <Select value={size} options={sizes} onChange={setSize} />
        </Field>
        <Field label="format">
          <Select value={format} options={formats} onChange={setFormat} />
        </Field>
        <Field label={ru ? "Страна" : "Country"}>
          <Select value={country} options={["RU", "KZ", "US", "GB", "DE", "FR", "JP"]} onChange={setCountry} />
        </Field>
        <Field label="validationMode">
          <Select value={validationMode} options={modes} onChange={setValidationMode} />
        </Field>
        <Toggle label="showFlag" checked={showFlag} onChange={setShowFlag} />
        <Toggle label="showCountryName" checked={showCountryName} onChange={setShowCountryName} />
        <Toggle label="showDialCode" checked={showDialCode} onChange={setShowDialCode} />
        <Toggle label="clearable" checked={clearable} onChange={setClearable} />
        <Toggle label="showExtension" checked={showExtension} onChange={setShowExtension} />
        <Toggle label="showValidation" checked={showValidation} onChange={setShowValidation} />
        <Toggle label="autoDetectCountry" checked={autoDetectCountry} onChange={setAutoDetectCountry} />
        <Toggle label="fixedCountry" checked={fixed} onChange={setFixed} />
      </div>
      <div className="space-y-4">
        <PhoneInput
          key={`${layout}-${variant}-${format}-${country}-${showDialCode}-${autoDetectCountry}-${fixed}`}
          layout={layout}
          variant={variant}
          size={size}
          format={format}
          defaultCountry={country}
          locale={ru ? "ru" : "en"}
          label={variant === "floating" ? (ru ? "Телефон" : "Phone") : undefined}
          showFlag={showFlag}
          showCountryName={showCountryName}
          showDialCode={showDialCode}
          clearable={clearable}
          showExtension={showExtension}
          showValidation={showValidation}
          autoDetectCountry={autoDetectCountry}
          fixedCountry={fixed || undefined}
          validationMode={validationMode}
          onValueChange={setValue}
        />
        <pre className="overflow-auto rounded-[var(--radius)] bg-muted p-3 text-xs">
          {value
            ? JSON.stringify(
                {
                  e164: value.e164,
                  display: value.display,
                  country: value.country,
                  dialCode: value.dialCode,
                  extension: value.extension,
                  isValid: value.isValid,
                  isPossible: value.isPossible,
                  status: value.status,
                },
                null,
                2,
              )
            : ru
              ? "Введите номер — здесь появится E.164"
              : "Type a number to see E.164"}
        </pre>
        <CodeBlock code={code} />
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block space-y-1">
      <span className="text-xs text-muted-foreground">{label}</span>
      {children}
    </label>
  );
}

function Select<T extends string>({
  value,
  options,
  onChange,
}: {
  value: T;
  options: readonly T[];
  onChange: (value: T) => void;
}) {
  return (
    <select
      className="h-8 w-full rounded-[var(--radius)] border border-input bg-transparent px-2"
      value={value}
      onChange={(event) => onChange(event.target.value as T)}
    >
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  );
}

function Toggle({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <label className="flex items-center justify-between gap-3">
      <span>{label}</span>
      <input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} />
    </label>
  );
}
