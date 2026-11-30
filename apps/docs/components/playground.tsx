"use client";

import { useMemo, useState } from "react";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Input,
  Label,
  Switch,
} from "@dsnewline/ui";
import { CodeBlock } from "./code-block";
import { useTheme } from "./theme-provider";
import type { Locale } from "@/lib/i18n";

const variants = ["default", "secondary", "outline", "ghost", "destructive"] as const;
const sizes = ["sm", "md", "lg"] as const;

export function Playground({ locale }: { locale: Locale }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [variant, setVariant] = useState<(typeof variants)[number]>("default");
  const [size, setSize] = useState<(typeof sizes)[number]>("md");
  const [label, setLabel] = useState("Get started");
  const [loading, setLoading] = useState(false);
  const [primary, setPrimary] = useState("#1f242e");

  const code = useMemo(
    () => `import { Button } from "@dsnewline/ui";

export function Example() {
  return (
    <Button variant="${variant}" size="${size}"${loading ? " loading" : ""}>
      ${label}
    </Button>
  );
}`,
    [variant, size, label, loading],
  );

  const tokens = `:root {
  --primary: ${primary};
}`;

  return (
    <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
      <Card>
        <CardHeader>
          <CardTitle>{locale === "ru" ? "Свойства" : "Properties"}</CardTitle>
          <CardDescription>
            {locale === "ru" ? "Настройте Button в реальном времени" : "Tune Button in real time"}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="label">Label</Label>
            <Input id="label" value={label} onChange={(e) => setLabel(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="variant">Variant</Label>
            <select
              id="variant"
              className="h-9 w-full rounded-[var(--radius)] border border-input bg-transparent px-3 text-sm"
              value={variant}
              onChange={(e) => setVariant(e.target.value as (typeof variants)[number])}
            >
              {variants.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="size">Size</Label>
            <select
              id="size"
              className="h-9 w-full rounded-[var(--radius)] border border-input bg-transparent px-3 text-sm"
              value={size}
              onChange={(e) => setSize(e.target.value as (typeof sizes)[number])}
            >
              {sizes.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
          <div className="flex items-center justify-between gap-3">
            <Label htmlFor="loading">Loading</Label>
            <Switch id="loading" checked={loading} onCheckedChange={setLoading} />
          </div>
          <div className="flex items-center justify-between gap-3">
            <Label htmlFor="dark">Dark theme</Label>
            <Switch
              id="dark"
              checked={resolvedTheme === "dark"}
              onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="primary">Primary color</Label>
            <Input
              id="primary"
              type="color"
              value={primary}
              onChange={(e) => setPrimary(e.target.value)}
              className="h-10 p-1"
            />
          </div>
        </CardContent>
      </Card>

      <div className="space-y-6" style={{ ["--primary" as string]: primary }}>
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between gap-3">
              <CardTitle>{locale === "ru" ? "Превью" : "Preview"}</CardTitle>
              <Badge variant="outline">{variant}</Badge>
            </div>
          </CardHeader>
          <CardContent className="flex min-h-40 items-center justify-center">
            <Button variant={variant} size={size} loading={loading}>
              {label}
            </Button>
          </CardContent>
        </Card>
        <div>
          <h2 className="mb-3 text-sm font-medium">React</h2>
          <CodeBlock code={code} />
        </div>
        <div>
          <h2 className="mb-3 text-sm font-medium">CSS tokens</h2>
          <CodeBlock code={tokens} language="css" />
        </div>
      </div>
    </div>
  );
}
