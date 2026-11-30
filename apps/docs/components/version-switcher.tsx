"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  Button,
} from "@dsnewline/ui";
import { ChevronDown } from "@dsnewline/icons";
import { DOCS_VERSIONS } from "@/lib/version";
import { useDocsVersion } from "@/lib/use-docs-version";
import type { Locale } from "@/lib/i18n";

export function VersionSwitcher({ locale }: { locale: string }) {
  const ru = locale === "ru";
  const { version, setVersion, displayVersion } = useDocsVersion(locale as Locale);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="ml-auto h-7 shrink-0 items-center gap-0.5 border-border bg-transparent px-1.5 text-[11px] font-medium leading-none text-muted-foreground"
          aria-label={ru ? "Версия документации" : "Docs version"}
        >
          v{displayVersion}
          <ChevronDown className="size-3 opacity-70" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="min-w-[160px]">
        {DOCS_VERSIONS.map((item) => {
          const isCurrent = item.version === version;
          return (
            <DropdownMenuItem
              key={item.version}
              disabled={item.disabled}
              className="text-[12px]"
              onSelect={() => {
                if (item.disabled) return;
                setVersion(item.version);
              }}
            >
              <span className="flex w-full items-center justify-between gap-3">
                <span>{item.label}</span>
                {item.disabled ? (
                  <span className="text-[10px] text-muted-foreground">
                    {ru ? "скоро" : "soon"}
                  </span>
                ) : isCurrent ? (
                  <span className="text-[10px] text-muted-foreground">
                    {ru ? "текущая" : "current"}
                  </span>
                ) : null}
              </span>
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
