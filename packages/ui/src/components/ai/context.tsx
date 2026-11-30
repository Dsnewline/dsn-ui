"use client";

import * as React from "react";
import { cn } from "@dsnewline/utils";
import { Button } from "../button";
import { Popover, PopoverContent, PopoverTrigger } from "../popover";

export function Context({
  label,
  used,
  max,
  locale,
  variant = "bar",
  details,
  className,
}: {
  label: React.ReactNode;
  used: number;
  max: number;
  locale?: string;
  variant?: "bar" | "ring";
  details?: {
    label: string;
    breakdown?: ReadonlyArray<{ id: string; label: React.ReactNode; tokens: number }>;
    cost?: React.ReactNode;
    warning?: React.ReactNode;
  };
  className?: string;
}) {
  const safeMax = Number.isFinite(max) && max > 0 ? max : 0;
  const safeUsed = Number.isFinite(used) && used > 0 ? used : 0;
  const ratio = safeMax > 0 ? Math.min(1, safeUsed / safeMax) : 0;
  const percent = Math.round(ratio * 100);
  const id = React.useId();
  const format = new Intl.NumberFormat(locale ?? "en");

  return (
    <div data-slot="context" data-variant={variant} className={cn(className)}>
      <div data-slot="context-meta">
        <span id={id}>{label}</span>
        <span>
          {format.format(safeUsed)} / {format.format(safeMax)}
        </span>
      </div>
      <div
        data-slot="context-meter"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={safeMax || 100}
        aria-valuenow={safeMax > 0 ? Math.min(safeMax, safeUsed) : undefined}
        aria-labelledby={id}
        style={{ "--dsn-context-progress": `${percent}%` } as React.CSSProperties}
      >
        {variant === "bar" && <span data-slot="context-meter-fill" />}
      </div>
      {details && (
        <Popover>
          <PopoverTrigger asChild>
            <Button type="button" variant="ghost" size="sm" aria-label={details.label}>
              {safeMax > 0
                ? new Intl.NumberFormat(locale ?? "en", { style: "percent" }).format(ratio)
                : details.label}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="dsn-scroll max-h-72 space-y-2 overflow-auto text-sm">
            <p className="font-medium">{details.label}</p>
            {details.breakdown && (
              <dl className="space-y-1">
                {details.breakdown.map((entry) => (
                  <div key={entry.id} className="flex justify-between gap-2">
                    <dt>{entry.label}</dt>
                    <dd>{format.format(entry.tokens)}</dd>
                  </div>
                ))}
              </dl>
            )}
            {details.cost}
            {details.warning}
          </PopoverContent>
        </Popover>
      )}
    </div>
  );
}
