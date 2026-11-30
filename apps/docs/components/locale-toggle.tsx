"use client";

import { Check } from "@dsnewline/icons";
import { usePathname, useRouter } from "next/navigation";
import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  Flag,
} from "@dsnewline/ui";
import { locales, localeMeta, type Locale } from "@/lib/i18n";

export function LocaleToggle({
  locale,
}: {
  locale: Locale;
  /** @deprecated kept for call-site compat */
  compact?: boolean;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const current = localeMeta[locale];

  const switchTo = (next: Locale) => {
    const segments = pathname.split("/");
    segments[1] = next;
    router.push(segments.join("/") || `/${next}`);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="h-8 shrink-0 gap-1.5 px-2 text-[12px] font-medium text-muted-foreground hover:text-foreground"
          aria-label="Language"
        >
          <Flag
            country={current.flag}
            size={14}
            variant="square"
            rounded={2}
            title={current.native}
            className="shrink-0"
          />
          <span className="leading-none">{current.short}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-[11.5rem] p-1">
        {locales.map((code) => {
          const meta = localeMeta[code];
          const active = code === locale;
          return (
            <DropdownMenuItem
              key={code}
              icon={
                <Flag
                  country={meta.flag}
                  size={14}
                  variant="square"
                  rounded={2}
                  title={meta.native}
                />
              }
              shortcut={
                active ? (
                  <Check className="size-3.5 opacity-70" aria-hidden />
                ) : (
                  <span className="text-[10px] text-muted-foreground">{meta.short}</span>
                )
              }
              onSelect={() => switchTo(code)}
            >
              {meta.native}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
