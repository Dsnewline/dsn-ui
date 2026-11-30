"use client";

import Link from "next/link";
import { ChevronLeft, ChevronRight } from "@dsnewline/icons";
import type { Locale } from "@/lib/i18n";
import { getDictionary, pickLocalized } from "@/lib/i18n";
import { getAdjacentDocs } from "@/lib/docs";
import { useResolvedDocsVersion } from "@/lib/use-docs-version";
import { docsVersionHref } from "@/lib/version";

export function DocsPager({ locale, slug }: { locale: Locale; slug: string }) {
  const t = getDictionary(locale);
  const version = useResolvedDocsVersion();
  const { prev, next } = getAdjacentDocs(slug, version);

  return (
    <div className="mt-12 grid gap-3 border-t border-border pt-6 sm:grid-cols-2">
      {prev ? (
        <Link
          href={docsVersionHref(locale, prev.slug, version)}
          className="group flex flex-col gap-1 rounded-[var(--radius-lg)] border border-border p-4 transition-colors hover:bg-accent/40"
        >
          <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
            <ChevronLeft className="size-3.5" />
            {t.docs.previous}
          </span>
          <span className="text-sm font-medium">{pickLocalized(prev.title, locale)}</span>
        </Link>
      ) : (
        <div />
      )}
      {next ? (
        <Link
          href={docsVersionHref(locale, next.slug, version)}
          className="group flex flex-col items-end gap-1 rounded-[var(--radius-lg)] border border-border p-4 text-right transition-colors hover:bg-accent/40"
        >
          <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
            {t.docs.next}
            <ChevronRight className="size-3.5" />
          </span>
          <span className="text-sm font-medium">{pickLocalized(next.title, locale)}</span>
        </Link>
      ) : null}
    </div>
  );
}
