"use client";

import { useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import { Search } from "@dsnewline/icons";
import {
  Dialog,
  DialogContentBase,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
} from "@dsnewline/ui";
import type { Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/i18n";
import { flattenNavigableDocs } from "@/lib/docs";
import { useResolvedDocsVersion } from "@/lib/use-docs-version";
import { docsVersionHref } from "@/lib/version";

function commandFilter(value: string, search: string) {
  if (!search.trim()) return 1;
  const hay = value.toLocaleLowerCase("ru-RU");
  const needle = search.toLocaleLowerCase("ru-RU");
  return hay.includes(needle) ? 1 : 0;
}

export function CommandMenu({
  locale,
  open,
  onOpenChange,
}: {
  locale: Locale;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const router = useRouter();
  const t = getDictionary(locale);
  const isRu = locale === "ru";
  const version = useResolvedDocsVersion();

  const pages = useMemo(() => {
    const staticPages = [
      {
        href: `/${locale}`,
        label: isRu ? "Главная" : "Home",
        keywords: "home главная",
      },
      {
        href: docsVersionHref(locale, "introduction", version),
        label: isRu ? "Документация" : "Docs",
        keywords: "docs documentation документация введение introduction",
      },
      {
        href: docsVersionHref(locale, "components/button", version),
        label: isRu ? "Компоненты" : "Components",
        keywords: "components компоненты",
      },
      {
        href: docsVersionHref(locale, "design-tokens", version),
        label: isRu ? "Токены" : "Tokens",
        keywords: "tokens токены design",
      },
      {
        href: docsVersionHref(locale, "theming", version),
        label: isRu ? "Темы" : "Themes",
        keywords: "themes темы theming",
      },
      {
        href: `/${locale}/playground`,
        label: "Playground",
        keywords: "playground песочница",
      },
      {
        href: `/${locale}/pricing`,
        label: isRu ? "Цены" : "Pricing",
        keywords: "pricing цены",
      },
      ...flattenNavigableDocs(version).map((item) => ({
        href: docsVersionHref(locale, item.slug, version),
        label: isRu ? (item.title.ru ?? item.title.en) : item.title.en,
        keywords: `${item.title.en} ${item.title.ru ?? ""} ${item.slug}`,
      })),
    ];

    return staticPages.filter(
      (page, index, list) => list.findIndex((entry) => entry.href === page.href) === index,
    );
  }, [locale, isRu, version]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      // Use event.code so Ctrl/Cmd+K works on Russian layout (physical KeyK → "л")
      if ((event.metaKey || event.ctrlKey) && event.code === "KeyK") {
        event.preventDefault();
        onOpenChange(!open);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogPortal>
        <DialogOverlay />
        <DialogContentBase
          data-slot="command-sheet"
          className="fixed inset-x-0 bottom-0 z-[var(--z-modal)] mx-auto flex h-[min(72vh,640px)] w-full max-w-xl flex-col rounded-t-[16px] border border-border border-b-0 bg-[var(--docs-surface)] p-0 shadow-[var(--shadow-lg)] outline-none"
        >
          <div className="mx-auto mt-2 h-1 w-10 shrink-0 rounded-full bg-border" aria-hidden />
          <DialogTitle className="sr-only">{t.nav.search}</DialogTitle>
          <Command
            className="flex min-h-0 flex-1 flex-col bg-transparent"
            label={t.nav.search}
            filter={commandFilter}
          >
            <div className="flex items-center gap-2 border-b border-border px-3">
              <Search className="size-4 shrink-0 text-muted-foreground" />
              <Command.Input
                placeholder={t.nav.search}
                className="h-11 w-full bg-transparent text-[14px] outline-none placeholder:text-muted-foreground"
              />
            </div>
            <div className="dsn-panel min-h-0 flex-1">
              <Command.List className="dsn-scroll h-full overflow-y-auto p-2">
                <Command.Empty className="px-3 py-8 text-center text-sm text-muted-foreground">
                  {isRu ? "Ничего не найдено." : "No results found."}
                </Command.Empty>
                <Command.Group
                  heading={isRu ? "Страницы" : "Pages"}
                  className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:tracking-wide [&_[cmdk-group-heading]]:text-muted-foreground [&_[cmdk-group-heading]]:uppercase"
                >
                  {pages.map((page) => (
                    <Command.Item
                      key={page.href}
                      value={`${page.label} ${page.keywords} ${page.href}`}
                      keywords={page.keywords.split(/\s+/)}
                      className="flex cursor-pointer items-center gap-2 rounded-[8px] px-2.5 py-2 text-[13px] text-foreground aria-selected:bg-[var(--docs-nav-active)]"
                      onSelect={() => {
                        onOpenChange(false);
                        router.push(page.href);
                      }}
                    >
                      <span className="text-muted-foreground">→</span>
                      <span>{page.label}</span>
                    </Command.Item>
                  ))}
                </Command.Group>
              </Command.List>
            </div>
            <div className="flex items-center gap-2 border-t border-border px-3 py-2.5 text-[12px] text-muted-foreground">
              <kbd className="rounded border border-border px-1.5 py-0.5 font-mono text-[10px]">↵</kbd>
              <span>{isRu ? "Перейти на страницу" : "Go to Page"}</span>
            </div>
          </Command>
        </DialogContentBase>
      </DialogPortal>
    </Dialog>
  );
}
