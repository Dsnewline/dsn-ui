"use client";

import type { ReactNode } from "react";
import { useMemo, useState } from "react";
import {
  Button,
  Label,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Input,
} from "@dsnewline/ui";
import { ArrowRight, Plus } from "@dsnewline/icons";
import { CodeBlock } from "./code-block";
import type { Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/i18n";

type ButtonVariant = "default" | "secondary" | "outline" | "ghost" | "destructive" | "link";
type ButtonSize = "sm" | "md" | "lg" | "icon" | "icon-sm" | "icon-lg";
type IconMode = "none" | "before" | "after" | "only";

export function ButtonPlayground({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const ru = locale === "ru";
  const [variant, setVariant] = useState<ButtonVariant>("default");
  const [size, setSize] = useState<ButtonSize>("md");
  const [label, setLabel] = useState(ru ? "Кнопка" : "Button");
  const [icon, setIcon] = useState<IconMode>("none");
  const [loading, setLoading] = useState(false);
  const [disabled, setDisabled] = useState(false);

  const isIconSize = size === "icon" || size === "icon-sm" || size === "icon-lg";
  const iconOnly = isIconSize || icon === "only";
  const before = icon === "before" || iconOnly ? <Plus /> : undefined;
  const after = icon === "after" ? <ArrowRight /> : undefined;

  const code = useMemo(() => {
    const props = [
      `variant="${variant}"`,
      `size="${size}"`,
      icon === "before" || iconOnly ? "before={<Plus />}" : null,
      icon === "after" ? "after={<ArrowRight />}" : null,
      loading ? "loading" : null,
      disabled ? "disabled" : null,
      iconOnly ? `aria-label="${label}"` : null,
    ]
      .filter(Boolean)
      .join("\n      ");

    const iconImport =
      icon === "after"
        ? `\nimport { ArrowRight } from "@dsnewline/icons";`
        : icon !== "none"
          ? `\nimport { Plus } from "@dsnewline/icons";`
          : "";

    if (iconOnly) {
      return `import { Button } from "@dsnewline/ui";${iconImport}

export function Example() {
  return (
    <Button
      ${props}
    />
  );
}`;
    }

    return `import { Button } from "@dsnewline/ui";${iconImport}

export function Example() {
  return (
    <Button
      ${props}
    >
      ${label}
    </Button>
  );
}`;
  }, [variant, size, label, loading, disabled, icon, iconOnly]);

  return (
    <div className="my-4 overflow-hidden rounded-[var(--radius)] border border-border">
      <Tabs defaultValue="preview">
        <div className="flex items-center justify-between border-b border-border bg-[var(--docs-surface)] px-3 py-2">
          <TabsList className="h-8">
            <TabsTrigger value="preview" className="text-[12px]">
              {t.docs.preview}
            </TabsTrigger>
            <TabsTrigger value="code" className="text-[12px]">
              {t.docs.code}
            </TabsTrigger>
          </TabsList>
        </div>
        <TabsContent value="preview" className="m-0">
          <div className="grid lg:grid-cols-[1fr_260px]">
            <div className="dsn-preview-grid flex min-h-[200px] items-center justify-center p-8">
              <Button
                variant={variant}
                size={size}
                loading={loading}
                disabled={disabled}
                before={before}
                after={after}
                aria-label={iconOnly ? label : undefined}
              >
                {iconOnly ? null : label}
              </Button>
            </div>
            <div className="dsn-scroll max-h-[320px] space-y-3 overflow-y-auto border-t border-border bg-[var(--docs-surface)] p-4 lg:border-t-0 lg:border-l">
              <p className="text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
                {ru ? "Свойства" : "Props"}
              </p>

              <Field label="children">
                <Input
                  id="btn-label"
                  value={label}
                  onChange={(e) => setLabel(e.target.value)}
                  className="h-8"
                  disabled={iconOnly}
                />
              </Field>

              <Field label="variant">
                <Select value={variant} onValueChange={(v) => setVariant(v as ButtonVariant)}>
                  <SelectTrigger size="sm">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {(["default", "secondary", "outline", "ghost", "destructive", "link"] as const).map(
                      (item) => (
                        <SelectItem key={item} value={item}>
                          {item}
                        </SelectItem>
                      ),
                    )}
                  </SelectContent>
                </Select>
              </Field>

              <Field label="size">
                <Select value={size} onValueChange={(v) => setSize(v as ButtonSize)}>
                  <SelectTrigger size="sm">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {(["sm", "md", "lg", "icon", "icon-sm", "icon-lg"] as const).map((item) => (
                      <SelectItem key={item} value={item}>
                        {item}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>

              <Field label="icon">
                <Select
                  value={isIconSize ? "only" : icon}
                  onValueChange={(v) => {
                    const next = v as IconMode;
                    setIcon(next);
                    if (next === "only" && !isIconSize) setSize("icon");
                    if (next !== "only" && isIconSize) setSize("md");
                  }}
                >
                  <SelectTrigger size="sm">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">{ru ? "без" : "none"}</SelectItem>
                    <SelectItem value="before">before</SelectItem>
                    <SelectItem value="after">after</SelectItem>
                    <SelectItem value="only">{ru ? "только иконка" : "icon only"}</SelectItem>
                  </SelectContent>
                </Select>
              </Field>

              <div className="flex items-center justify-between gap-2">
                <Label htmlFor="btn-loading" className="text-[12px]">
                  loading
                </Label>
                <Switch id="btn-loading" checked={loading} onCheckedChange={setLoading} />
              </div>
              <div className="flex items-center justify-between gap-2">
                <Label htmlFor="btn-disabled" className="text-[12px]">
                  disabled
                </Label>
                <Switch id="btn-disabled" checked={disabled} onCheckedChange={setDisabled} />
              </div>
            </div>
          </div>
        </TabsContent>
        <TabsContent value="code" className="m-0 border-0 p-0">
          <CodeBlock
            code={code}
            copyLabel={t.docs.copy}
            copiedLabel={t.docs.copied}
            className="rounded-none border-0"
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-[12px]">{label}</Label>
      {children}
    </div>
  );
}
