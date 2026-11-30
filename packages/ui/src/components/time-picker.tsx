"use client";

import * as React from "react";
import { cn } from "@dsnewline/utils";
import { formatTimeParts, parseTimeValue, splitTime, timeColumn } from "./date/time";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./select";

export type TimePickerProps = {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  disabled?: boolean;
  locked?: boolean;
  size?: "sm" | "md" | "lg";
  use24Hour?: boolean;
  showSeconds?: boolean;
  hourStep?: number;
  minuteStep?: number;
  secondStep?: number;
  hoursLabel?: string;
  minutesLabel?: string;
  secondsLabel?: string;
  periodLabel?: string;
  className?: string;
  id?: string;
};

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function timeOptions(max: number, step: number, selected: number) {
  const values = timeColumn(max, step);
  if (!values.includes(selected)) values.push(selected);
  return values.sort((first, second) => first - second);
}

export function TimePicker({
  value,
  defaultValue = "00:00",
  onValueChange,
  disabled = false,
  locked = false,
  size = "md",
  use24Hour = true,
  showSeconds = false,
  hourStep = 1,
  minuteStep = 1,
  secondStep = 1,
  hoursLabel = "Hours",
  minutesLabel = "Minutes",
  secondsLabel = "Seconds",
  periodLabel = "AM or PM",
  className,
  id,
}: TimePickerProps) {
  const [uncontrolled, setUncontrolled] = React.useState(defaultValue);
  const current = value ?? uncontrolled;
  const { hour, minute, second } = splitTime(
    parseTimeValue(current) ?? parseTimeValue(defaultValue) ?? "00:00",
  );
  const period = hour < 12 ? "am" : "pm";
  const displayedHour = use24Hour ? hour : hour % 12 || 12;
  const block = disabled || locked;

  const hourOptions = use24Hour
    ? timeOptions(23, hourStep, hour)
    : timeOptions(11, hourStep, hour % 12)
        .map((option) => option || 12)
        .sort((first, second) => first - second);
  const minuteOptions = timeOptions(59, minuteStep, minute);

  const commit = (h: number, m: number, s = second) => {
    const next = formatTimeParts(h, m, s, showSeconds);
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
      <Select
        value={pad(displayedHour)}
        onValueChange={(h) =>
          commit(use24Hour ? Number(h) : (Number(h) % 12) + (period === "pm" ? 12 : 0), minute)
        }
        disabled={block}
      >
        <SelectTrigger size={size} locked={locked} disabled={disabled} aria-label={hoursLabel}>
          <SelectValue placeholder="HH" />
        </SelectTrigger>
        <SelectContent className="dsn-time-picker-select-content">
          {hourOptions.map((h) => (
            <SelectItem key={h} value={pad(h)}>
              {pad(h)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <span className="dsn-time-picker-separator" aria-hidden>
        :
      </span>

      <Select value={pad(minute)} onValueChange={(m) => commit(hour, Number(m))} disabled={block}>
        <SelectTrigger size={size} locked={locked} disabled={disabled} aria-label={minutesLabel}>
          <SelectValue placeholder="MM" />
        </SelectTrigger>
        <SelectContent className="dsn-time-picker-select-content">
          {minuteOptions.map((m) => (
            <SelectItem key={m} value={pad(m)}>
              {pad(m)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {showSeconds && (
        <>
          <span className="dsn-time-picker-separator" aria-hidden>
            :
          </span>
          <Select
            value={pad(second)}
            onValueChange={(s) => commit(hour, minute, Number(s))}
            disabled={block}
          >
            <SelectTrigger
              size={size}
              locked={locked}
              disabled={disabled}
              aria-label={secondsLabel}
            >
              <SelectValue placeholder="SS" />
            </SelectTrigger>
            <SelectContent className="dsn-time-picker-select-content">
              {timeOptions(59, secondStep, second).map((s) => (
                <SelectItem key={s} value={pad(s)}>
                  {pad(s)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </>
      )}
      {!use24Hour && (
        <Select
          value={period}
          onValueChange={(next) => commit((hour % 12) + (next === "pm" ? 12 : 0), minute)}
          disabled={block}
        >
          <SelectTrigger size={size} locked={locked} disabled={disabled} aria-label={periodLabel}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="dsn-time-picker-select-content">
            <SelectItem value="am">AM</SelectItem>
            <SelectItem value="pm">PM</SelectItem>
          </SelectContent>
        </Select>
      )}
    </div>
  );
}
