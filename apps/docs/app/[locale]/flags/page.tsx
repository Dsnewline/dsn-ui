"use client";

import { useMemo, useState } from "react";
import { useParams } from "next/navigation";
import { FLAG_CODES, FLAG_ICONS_VERSION, Flag, Input, Button, toast } from "@dsnewline/ui";
import { isLocale, type Locale } from "@/lib/i18n";

export default function FlagsGalleryPage() {
  const params = useParams<{ locale: string }>();
  const locale = (isLocale(params.locale) ? params.locale : "en") as Locale;
  const [query, setQuery] = useState("");
  const [variant, setVariant] = useState<"rectangle" | "square">("rectangle");

  const codes = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [...FLAG_CODES];
    return FLAG_CODES.filter((code) => code.toLowerCase().includes(q));
  }, [query]);

  const ratio = variant === "square" ? "1x1" : "4x3";

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-8 lg:px-6">
      <div className="mb-6 space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">
          {locale === "ru" ? "Флаги" : "Flags"}
        </h1>
        <p className="text-sm text-muted-foreground">
          {locale === "ru"
            ? `Локальные SVG из flag-icons@${FLAG_ICONS_VERSION}. Без CDN и emoji.`
            : `Local SVGs from flag-icons@${FLAG_ICONS_VERSION}. No CDN, no emoji.`}
        </p>
      </div>

      <div className="mb-6 flex flex-wrap items-center gap-2">
        <Input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={locale === "ru" ? "Поиск ISO-кода…" : "Search ISO code…"}
          className="max-w-xs"
        />
        <Button
          variant={variant === "rectangle" ? "default" : "outline"}
          size="sm"
          onClick={() => setVariant("rectangle")}
        >
          4:3
        </Button>
        <Button
          variant={variant === "square" ? "default" : "outline"}
          size="sm"
          onClick={() => setVariant("square")}
        >
          1:1
        </Button>
        <span className="text-xs text-muted-foreground">{codes.length} flags</span>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {codes.map((code) => (
          <div
            key={code}
            className="flex flex-col items-center gap-2 rounded-[10px] border border-border bg-[var(--docs-surface)] p-3"
          >
            <Flag country={code} size={40} variant={variant} />
            <div className="text-[12px] font-medium">{code}</div>
            <div className="flex gap-1">
              <Button
                size="sm"
                variant="ghost"
                className="h-7 px-2 text-[11px]"
                onClick={async () => {
                  const res = await fetch(`/flags/${ratio}/${code.toLowerCase()}.svg`);
                  const text = await res.text();
                  await navigator.clipboard.writeText(text);
                  toast(locale === "ru" ? "SVG скопирован" : "SVG copied");
                }}
              >
                SVG
              </Button>
              <Button
                size="sm"
                variant="ghost"
                className="h-7 px-2 text-[11px]"
                onClick={async () => {
                  await navigator.clipboard.writeText(
                    `<Flag country="${code}"${variant === "square" ? ' variant="square"' : ""} />`,
                  );
                  toast(locale === "ru" ? "Код скопирован" : "Code copied");
                }}
              >
                Code
              </Button>
              <Button asChild size="sm" variant="ghost" className="h-7 px-2 text-[11px]">
                <a href={`/flags/${ratio}/${code.toLowerCase()}.svg`} download={`${code}.svg`}>
                  ↓
                </a>
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
