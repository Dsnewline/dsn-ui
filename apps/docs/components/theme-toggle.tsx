"use client";

import { Check, Monitor, Moon, Sun } from "@dsnewline/icons";
import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@dsnewline/ui";
import { useSyncExternalStore } from "react";
import { useTheme } from "./theme-provider";

function subscribe() {
  return () => undefined;
}

export function ThemeToggle() {
  const { theme, resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

  if (!mounted) {
    return (
      <Button
        variant="ghost"
        size="icon-sm"
        className="size-8 shrink-0"
        aria-label="Theme"
        disabled
      />
    );
  }

  const ActiveIcon = resolvedTheme === "dark" ? Moon : Sun;

  const options = [
    { id: "light" as const, label: "Light", icon: Sun },
    { id: "dark" as const, label: "Dark", icon: Moon },
    { id: "system" as const, label: "System", icon: Monitor },
  ];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon-sm"
          className="size-8 shrink-0 text-muted-foreground hover:text-foreground"
          aria-label="Theme"
        >
          <ActiveIcon className="size-4" aria-hidden />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" sideOffset={6} className="min-w-[9.5rem] p-1">
        {options.map((option) => {
          const Icon = option.icon;
          const active = theme === option.id;
          return (
            <DropdownMenuItem
              key={option.id}
              icon={<Icon className="size-3.5" aria-hidden />}
              shortcut={
                active ? <Check className="size-3.5 opacity-70" aria-hidden /> : null
              }
              onSelect={(event) => {
                const target = event.target as HTMLElement | null;
                const rect = target?.getBoundingClientRect?.();
                setTheme(
                  option.id,
                  rect
                    ? { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
                    : undefined,
                );
              }}
            >
              {option.label}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
