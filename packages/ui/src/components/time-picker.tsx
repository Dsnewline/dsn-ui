"use client";

import * as React from "react";
import { cn } from "@dsnewline/utils";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./select";

export type TimePickerProps = {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  disabled?: boolean;
  locked?: boolean;
  size?: "sm" | "md" | "lg";
  use24Hour?: boolean;
  minuteStep?: number;
  className?: string;
  id?: string;
};

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function parseTime(value: string | undefined, fallback = "00:00") {
  const base = value && /^\d{1,2}:\d{2}$/.test(value) ? value : fallback;
  const [h, m] = base.split(":");
  return { hours: pad(Number(h)), minutes: pad(Number(m)) };
}

export function TimePicker({
  value,
  defaultValue = "00:00",
  onValueChange,
  disabled = false,
  locked = false,
  size = "md",
  use24Hour = true,
  minuteStep = 1,
  className,
  id,
}: TimePickerProps) {
  const [uncontrolled, setUncontrolled] = React.useState(defaultValue);
  const current = value ?? uncontrolled;
  const { hours, minutes } = parseTime(current, defaultValue);
  const block = disabled || locked;

  const hourCount = use24Hour ? 24 : 12;
  const hourOptions = React.useMemo(
    () => Array.from({ length: hourCount }, (_, i) => pad(use24Hour ? i : i + 1)),
    [hourCount, use24Hour],
  );
  const minuteOptions = React.useMemo(() => {
    const items: string[] = [];
    for (let m = 0; m < 60; m += minuteStep) {
      items.push(pad(m));
    }
    return items;
  }, [minuteStep]);

  const commit = (h: string, m: string) => {
    const next = `${h}:${m}`;
    if (value === undefined) setUncontrolled(next);
    onValueChange?.(next);
  };

  return (
    <div
      id={id}
      data-slot="time-picker"
      data-size={size}
      data-disabled={block || undefined}
      className={cn("dsn-time-picker", className)}
    >
      <Select value={hours} onValueChange={(h) => commit(h, minutes)} disabled={block}>
        <SelectTrigger size={size} locked={locked} disabled={disabled} aria-label="Hours">
          <SelectValue placeholder="HH" />
        </SelectTrigger>
        <SelectContent className="dsn-time-picker-select-content">
          {hourOptions.map((h) => (
            <SelectItem key={h} value={h}>
              {h}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <span className="dsn-time-picker-separator" aria-hidden>
        :
      </span>

      <Select value={minutes} onValueChange={(m) => commit(hours, m)} disabled={block}>
        <SelectTrigger size={size} locked={locked} disabled={disabled} aria-label="Minutes">
          <SelectValue placeholder="MM" />
        </SelectTrigger>
        <SelectContent className="dsn-time-picker-select-content">
          {minuteOptions.map((m) => (
            <SelectItem key={m} value={m}>
              {m}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
