"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { ChevronRight, SearchX } from "@dsnewline/icons";
import { Badge } from "@dsnewline/ui";
import { cn } from "@dsnewline/utils";
import type { Locale } from "@/lib/i18n";
import { pickLocalized } from "@/lib/i18n";
import {
  getDocsCategoriesForVersion,
  findCategoryForSlug,
  type VersionedDocNavCategory,
  type VersionedDocNavItem,
} from "@/lib/docs";
import { useResolvedDocsVersion } from "@/lib/use-docs-version";
import { docsVersionHref, type DocAvailabilityBadge } from "@/lib/version";

const STORAGE_KEY = "dsn-docs-nav-open";

function normalize(value: string) {
  return value.toLocaleLowerCase("ru-RU").trim();
}

function matchesQuery(
  locale: Locale,
  query: string,
  category: VersionedDocNavCategory,
  item: VersionedDocNavItem,
) {
  if (!query) return true;
  const hay = normalize(
    [
      pickLocalized(category.title, locale),
      pickLocalized(item.title, locale),
      item.title.en,
      item.title.ru,
      item.slug,
    ].join(" "),
  );
  return query
    .split(/\s+/)
    .filter(Boolean)
    .every((token) => hay.includes(token));
}

function availabilityBadgeLabel(badge: DocAvailabilityBadge, locale: Locale) {
  if (locale === "ru") {
    if (badge === "new") return "New";
    if (badge === "updated") return "Updated";
    return "Deprecated";
  }
  if (badge === "new") return "New";
  if (badge === "updated") return "Updated";
  return "Deprecated";
}

function AvailabilityBadge({
  badge,
  locale,
}: {
  badge: DocAvailabilityBadge | null | undefined;
  locale: Locale;
}) {
  if (!badge || badge === "deprecated") return null;
  return (
    <Badge
      variant={badge === "new" ? "success" : "info"}
      appearance="soft"
      size="sm"
      className="shrink-0 px-1.5 py-0 text-[10px] font-medium normal-case tracking-normal leading-4"
    >
      {availabilityBadgeLabel(badge, locale)}
    </Badge>
  );
}

export function DocsNav({
  locale,
  onNavigate,
  className,
  query = "",
}: {
  locale: Locale;
  onNavigate?: () => void;
  className?: string;
  query?: string;
}) {
  const pathname = usePathname();
  const version = useResolvedDocsVersion();
  const currentSlug = pathname.replace(`/${locale}/docs/`, "");
  const activeCategory = findCategoryForSlug(currentSlug, version)?.id;
  const soonLabel = locale === "ru" ? "Скоро" : "Soon";
  const emptyLabel = locale === "ru" ? "Ничего не найдено" : "No results";
  const normalizedQuery = normalize(query);
  const isFiltering = normalizedQuery.length > 0;

  const versionedCategories = useMemo(
    () => getDocsCategoriesForVersion(version),
    [version],
  );

  const filteredCategories = useMemo(() => {
    return versionedCategories
      .map((category) => ({
        ...category,
        items: category.items.filter((item) =>
          matchesQuery(locale, normalizedQuery, category, item),
        ),
      }))
      .filter((category) => category.items.length > 0);
  }, [locale, normalizedQuery, versionedCategories]);

  const initialOpen = useMemo(() => {
    const map: Record<string, boolean> = {};
    for (const category of versionedCategories) {
      map[category.id] = Boolean(category.defaultOpen) || category.id === activeCategory;
    }
    return map;
  }, [activeCategory, versionedCategories]);

  const [openMap, setOpenMap] = useState<Record<string, boolean>>(initialOpen);

  useEffect(() => {
    // Keep categories that appear for the selected version expanded sensibly.
    setOpenMap((prev) => {
      const next = { ...prev };
      for (const category of versionedCategories) {
        if (next[category.id] === undefined) {
          next[category.id] = Boolean(category.defaultOpen) || category.id === activeCategory;
        }
      }
      if (activeCategory) next[activeCategory] = true;
      return next;
    });
  }, [version, versionedCategories, activeCategory]);

  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Record<string, boolean>;
        setOpenMap((prev) => ({
          ...prev,
          ...parsed,
          ...(activeCategory ? { [activeCategory]: true } : {}),
        }));
      } else if (activeCategory) {
        setOpenMap((prev) => ({ ...prev, [activeCategory]: true }));
      }
    } catch {
      if (activeCategory) {
        setOpenMap((prev) => ({ ...prev, [activeCategory]: true }));
      }
    }
  }, [activeCategory]);

  useEffect(() => {
    if (isFiltering) return;
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(openMap));
    } catch {
      // ignore
    }
  }, [openMap, isFiltering]);

  if (isFiltering && filteredCategories.length === 0) {
    return (
      <div
        className={cn(
          "flex flex-col items-center justify-center gap-2 px-3 py-10 text-center text-muted-foreground",
          className,
        )}
      >
        <SearchX className="size-5 opacity-60" aria-hidden />
        <p className="text-[13px] leading-snug">{emptyLabel}</p>
      </div>
    );
  }

  return (
    <nav aria-label="Documentation" className={cn("dsn-docs-tree space-y-1.5", className)}>
      {filteredCategories.map((category) => {
        const open = isFiltering ? true : (openMap[category.id] ?? false);
        return (
          <div key={category.id} className="dsn-docs-tree-branch" data-open={open || undefined}>
            <button
              type="button"
              className={cn(
                "dsn-docs-tree-root",
                "flex h-8 w-full items-center justify-between gap-2 rounded-lg px-2 text-left",
                "text-[11px] font-semibold uppercase tracking-[0.06em] text-muted-foreground",
                "transition-colors hover:bg-accent/60 hover:text-foreground",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              )}
              aria-expanded={open}
              onClick={() => {
                if (isFiltering) return;
                setOpenMap((prev) => ({ ...prev, [category.id]: !prev[category.id] }));
              }}
            >
              <span className="inline-flex min-w-0 items-center gap-2">
                <span className="dsn-docs-tree-root-dot" aria-hidden />
                <span className="truncate leading-none">{pickLocalized(category.title, locale)}</span>
                <AvailabilityBadge badge={category.badge} locale={locale} />
              </span>
              {!isFiltering ? (
                <ChevronRight
                  className={cn(
                    "size-3.5 shrink-0 text-muted-foreground/70 transition-transform duration-150",
                    open && "rotate-90",
                  )}
                />
              ) : (
                <span className="rounded-md bg-muted px-1.5 py-0.5 text-[10px] font-medium normal-case tracking-normal text-muted-foreground">
                  {category.items.length}
                </span>
              )}
            </button>

            {open ? (
              <ul className="dsn-docs-tree-list">
                {category.items.map((item, index) => {
                  const href = docsVersionHref(locale, item.slug, version);
                  const active = pathname === `/${locale}/docs/${item.slug}`;
                  const label = pickLocalized(item.title, locale);
                  const isLast = index === category.items.length - 1;
                  const soonBadge = item.soon ? (
                    <Badge
                      variant="warning"
                      appearance="soft"
                      size="sm"
                      className="shrink-0 px-1.5 py-0 text-[10px] leading-4"
                    >
                      {soonLabel}
                    </Badge>
                  ) : null;

                  if (item.soon) {
                    return (
                      <li
                        key={item.slug}
                        className="dsn-docs-tree-item"
                        data-last={isLast || undefined}
                      >
                        <span className="dsn-docs-tree-guide" aria-hidden />
                        <span
                          aria-disabled="true"
                          className="dsn-docs-tree-link is-disabled"
                          title={soonLabel}
                        >
                          <span className="dsn-docs-tree-node" aria-hidden />
                          <span className="min-w-0 flex-1 truncate">{label}</span>
                          {soonBadge}
                        </span>
                      </li>
                    );
                  }

                  return (
                    <li
                      key={item.slug}
                      className="dsn-docs-tree-item"
                      data-last={isLast || undefined}
                      data-active={active || undefined}
                    >
                      <span className="dsn-docs-tree-guide" aria-hidden />
                      <Link
                        href={href}
                        onClick={onNavigate}
                        className={cn("dsn-docs-tree-link", active && "is-active")}
                        aria-current={active ? "page" : undefined}
                      >
                        <span className="dsn-docs-tree-node" aria-hidden />
                        <span className="min-w-0 flex-1 truncate">{label}</span>
                        <AvailabilityBadge badge={item.badge} locale={locale} />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            ) : null}
          </div>
        );
      })}
    </nav>
  );
}
