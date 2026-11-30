"use client";

import { usePathname } from "next/navigation";
import { cn } from "@dsnewline/utils";
import type { Locale } from "@/lib/i18n";
import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";

export function AppShell({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isDocs = pathname.includes("/docs");

  return (
    <div className="flex h-svh flex-col gap-2 overflow-hidden bg-[var(--docs-canvas)] p-2.5 sm:p-3">
      <SiteHeader locale={locale} />
      <main
        className={cn(
          "min-h-0 flex-1",
          isDocs
            ? "overflow-hidden"
            : "dsn-panel overflow-hidden rounded-[var(--docs-shell-radius)] border border-border bg-[var(--docs-surface)] shadow-[var(--shadow-xs)]",
        )}
      >
        {isDocs ? (
          children
        ) : (
          <div className="dsn-scroll h-full overflow-y-auto">
            {children}
            <SiteFooter locale={locale} />
          </div>
        )}
      </main>
    </div>
  );
}
