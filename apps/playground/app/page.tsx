"use client";

import { useState } from "react";
import { useTheme } from "next-themes";
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Input,
  Label,
  Switch,
  Badge,
} from "@dsnewline/ui";

export default function PlaygroundHome() {
  const { resolvedTheme, setTheme } = useTheme();
  const [label, setLabel] = useState("Get started");
  const [loading, setLoading] = useState(false);

  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-semibold tracking-tight">DSN UI Playground</h1>
      <p className="mt-2 text-sm text-[var(--muted-foreground)]">
        Standalone sandbox on port 3001. Full playground also lives in the docs site.
      </p>
      <Card className="mt-8">
        <CardHeader>
          <CardTitle>Button lab</CardTitle>
          <CardDescription>Quick interactive check</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="label">Label</Label>
            <Input id="label" value={label} onChange={(e) => setLabel(e.target.value)} />
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="loading">Loading</Label>
            <Switch id="loading" checked={loading} onCheckedChange={setLoading} />
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="dark">Dark</Label>
            <Switch
              id="dark"
              checked={resolvedTheme === "dark"}
              onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}
            />
          </div>
          <div className="flex items-center gap-3 pt-2">
            <Button loading={loading}>{label}</Button>
            <Badge variant="secondary">playground</Badge>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
