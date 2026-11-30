import { dateToDateValue, isValidDateValue, pad2 } from "./calendar-date";
import { formatTimeParts, parseTimeValue, splitTime } from "./time";
import type { DateTimeValue, DateValue, TimeValue, ZonedInstant } from "./types";

type WallParts = {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  second: number;
};

function wallParts(timeZone: string, instant: Date): WallParts {
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
  const map: Record<string, string> = {};
  for (const part of formatter.formatToParts(instant)) {
    if (part.type !== "literal") map[part.type] = part.value;
  }
  return {
    year: Number(map.year),
    month: Number(map.month),
    day: Number(map.day),
    hour: Number(map.hour) % 24,
    minute: Number(map.minute),
    second: Number(map.second),
  };
}

/** Milliseconds to add to UTC to get the wall clock of `timeZone`. */
function zoneOffsetMs(timeZone: string, instant: Date): number {
  const parts = wallParts(timeZone, instant);
  const asUtc = Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute, parts.second);
  return asUtc - instant.getTime();
}

function sameWall(parts: WallParts, target: WallParts): boolean {
  return (
    parts.year === target.year &&
    parts.month === target.month &&
    parts.day === target.day &&
    parts.hour === target.hour &&
    parts.minute === target.minute &&
    parts.second === target.second
  );
}

/**
 * Interpret a calendar date and wall time in an IANA zone.
 * A spring-forward gap is `valid: false`. A fall-back hour is `ambiguous: true`.
 */
export function zonedDateTimeToInstant(date: DateValue, time: TimeValue, timeZone: string): ZonedInstant {
  if (!isValidDateValue(date) || !parseTimeValue(time)) {
    return { instant: new Date(Number.NaN), valid: false, ambiguous: false };
  }
  const [year = NaN, month = NaN, day = NaN] = date.split("-").map(Number);
  const clock = splitTime(parseTimeValue(time) as TimeValue);
  const target: WallParts = { year, month, day, hour: clock.hour, minute: clock.minute, second: clock.second };
  const utcGuess = Date.UTC(year, month - 1, day, clock.hour, clock.minute, clock.second);
  let utc = utcGuess;
  for (let pass = 0; pass < 3; pass += 1) {
    utc = utcGuess - zoneOffsetMs(timeZone, new Date(utc));
  }
  const instant = new Date(utc);
  const valid = sameWall(wallParts(timeZone, instant), target);
  const dayInMs = 86_400_000;
  const alternative = valid
    ? [-dayInMs, dayInMs]
        .map((delta) => zoneOffsetMs(timeZone, new Date(utc + delta)))
        .map((offset) => new Date(utcGuess - offset))
        .find((candidate) => candidate.getTime() !== utc && sameWall(wallParts(timeZone, candidate), target))
    : undefined;
  return {
    instant,
    valid,
    ambiguous: Boolean(alternative),
    alternative,
  };
}

export function instantToDateTime(instant: Date, timeZone: string): DateTimeValue {
  const parts = wallParts(timeZone, instant);
  return {
    date: `${parts.year}-${pad2(parts.month)}-${pad2(parts.day)}`,
    time: formatTimeParts(parts.hour, parts.minute, parts.second, true),
    timeZone,
  };
}

export function todayDateValue(timeZone?: string, now = new Date()): DateValue {
  if (!timeZone) return dateToDateValue(now);
  return instantToDateTime(now, timeZone).date;
}

export function nowTimeValue(timeZone?: string, withSeconds = false, now = new Date()): TimeValue {
  if (!timeZone) {
    return formatTimeParts(now.getHours(), now.getMinutes(), now.getSeconds(), withSeconds);
  }
  const zoned = instantToDateTime(now, timeZone);
  return withSeconds ? zoned.time : zoned.time.slice(0, 5);
}

/**
 * Persist a value for APIs.
 * Date-only stays `YYYY-MM-DD`. Zoned date-times become an ISO instant.
 * Zone-agnostic date-times stay `YYYY-MM-DDTHH:mm:ss` with no `Z`.
 */
export function serializeDateTime(value: DateTimeValue): string | null {
  const time = parseTimeValue(value.time);
  if (!isValidDateValue(value.date) || !time) return null;
  const full = time.length > 5 ? time : `${time}:00`;
  if (!value.timeZone) return `${value.date}T${full}`;
  const zoned = zonedDateTimeToInstant(value.date, full, value.timeZone);
  if (!zoned.valid) return null;
  return zoned.instant.toISOString();
}
