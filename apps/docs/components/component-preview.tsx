"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@dsnewline/ui";
import { CodeBlock } from "./code-block";
import type { Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/i18n";

export function ComponentPreview({
  locale,
  preview,
  code,
}: {
  locale: Locale;
  preview: React.ReactNode;
  code: string;
}) {
  const t = getDictionary(locale);
  const [tab, setTab] = useState("preview");

  return (
    <Tabs value={tab} onValueChange={setTab} className="my-6">
      <TabsList>
        <TabsTrigger value="preview">{t.docs.preview}</TabsTrigger>
        <TabsTrigger value="code">{t.docs.code}</TabsTrigger>
      </TabsList>
      <TabsContent value="preview">
        <div className="dsn-preview-grid flex min-h-[5.5rem] items-center justify-center overflow-visible rounded-[var(--radius-lg)] border border-border p-4 sm:p-5">
          {preview}
        </div>
      </TabsContent>
      <TabsContent value="code">
        <CodeBlock code={code} copyLabel={t.docs.copy} copiedLabel={t.docs.copied} />
      </TabsContent>
    </Tabs>
  );
}
