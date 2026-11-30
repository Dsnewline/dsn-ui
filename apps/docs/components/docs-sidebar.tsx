"use client";

import { Suspense, useId, useState } from "react";
import { Search } from "@dsnewline/icons";
import { Input } from "@dsnewline/ui";
import { cn } from "@dsnewline/utils";
import type { Locale } from "@/lib/i18n";
import { DocsNav } from "./docs-nav";

export function DocsSidebarSearch({
  locale,
  value,
  onValueChange,
  className,
  id,
}: {
  locale: Locale;
  value: string;
  onValueChange: (value: string) => void;
  className?: string;
  id?: string;
}) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const ru = locale === "ru";

  return (
    <div className={cn("dsn-docs-sidebar-search", className)}>
      <Input
        id={inputId}
        size="sm"
        type="text"
        inputMode="search"
        enterKeyHint="search"
        value={value}
        onChange={(e) => onValueChange(e.target.value)}
        clearable
        onClear={() => onValueChange("")}
        placeholder={ru ? "Поиск в docs…" : "Search docs…"}
        aria-label={ru ? "Поиск по документации" : "Search documentation"}
        before={<Search className="size-3.5 text-muted-foreground" aria-hidden />}
        autoComplete="off"
        spellCheck={false}
        className="w-full"
      />
    </div>
  );
}

export function DocsSidebarPanel({
  locale,
  onNavigate,
  className,
}: {
  locale: Locale;
  onNavigate?: () => void;
  className?: string;
}) {
  const [query, setQuery] = useState("");

  return (
    <div className={cn("flex h-full min-h-0 flex-col", className)}>
      <div className="sticky top-0 z-10 shrink-0 border-b border-border/80 bg-[var(--docs-sidebar)]/95 px-2.5 pb-2.5 pt-2.5 backdrop-blur-sm">
        <DocsSidebarSearch locale={locale} value={query} onValueChange={setQuery} />
      </div>
      <div className="dsn-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain px-2 py-2">
        <Suspense fallback={null}>
          <DocsNav locale={locale} onNavigate={onNavigate} query={query} />
        </Suspense>
      </div>
    </div>
  );
}

export function DocsSidebar({ locale }: { locale: Locale }) {
  return (
    <aside
      className={cn(
        "relative hidden h-full w-[272px] shrink-0 overflow-hidden md:flex md:flex-col",
        "rounded-[var(--docs-shell-radius)] border border-border",
        "bg-[var(--docs-sidebar)] shadow-[var(--shadow-xs)]",
      )}
    >
      <DocsSidebarPanel locale={locale} />
    </aside>
  );
}
