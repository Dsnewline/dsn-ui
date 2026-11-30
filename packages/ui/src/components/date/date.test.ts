import { describe, expect, it } from "vitest";
import {
  addDays,
  addMonths,
  buildMonthGrid,
  dateFieldOrder,
  dateToDateValue,
  dateValueFromSegments,
  formatDateValue,
  isLeapYear,
  isValidDateValue,
  isoWeekNumber,
  parseDateValue,
  rangeLengthDays,
  weekRange,
} from "./calendar-date";
import { isDateDisabled, isRangeLengthAllowed } from "./constraints";
import { isOvernightRange, isTimeDisabled, isTimeRangeAllowed, parseTimeValue } from "./time";
import { serializeDateTime, todayDateValue, zonedDateTimeToInstant } from "./zoned";

describe("calendar dates", () => {
  it("accepts 29 February on leap years only", () => {
    expect(isValidDateValue("2024-02-29")).toBe(true);
    expect(isValidDateValue("2000-02-29")).toBe(true);
    expect(isValidDateValue("1900-02-29")).toBe(false);
    expect(isValidDateValue("2023-02-29")).toBe(false);
    expect(isLeapYear(2024)).toBe(true);
    expect(isLeapYear(1900)).toBe(false);
  });

  it("reads local calendar fields and does not use UTC day shift", () => {
    const local = new Date(2024, 1, 29, 0, 30, 0);
    expect(dateToDateValue(local)).toBe("2024-02-29");
    const utcMorning = new Date(Date.UTC(2024, 1, 29, 0, 30));
    expect(dateToDateValue(utcMorning)).toBe(
      `${utcMorning.getFullYear()}-${String(utcMorning.getMonth() + 1).padStart(2, "0")}-${String(utcMorning.getDate()).padStart(2, "0")}`,
    );
  });

  it("rolls 31 January forward to the last valid day of the next month", () => {
    expect(addMonths("2024-01-31", 1)).toBe("2024-02-29");
    expect(addMonths("2023-01-31", 1)).toBe("2023-02-28");
    expect(addDays("2024-12-31", 1)).toBe("2025-01-01");
  });

  it("uses ISO weeks and a configurable week start", () => {
    expect(isoWeekNumber("2021-01-01")).toBe(53);
    expect(isoWeekNumber("2024-01-01")).toBe(1);
    expect(weekRange("2024-02-29", 1)).toEqual({ start: "2024-02-26", end: "2024-03-03" });
    expect(weekRange("2024-02-29", 0).start).toBe("2024-02-25");
  });

  it("builds a fixed 6-week grid and marks outside days", () => {
    const grid = buildMonthGrid("2024-02", { weekStartsOn: 1, fixedWeeks: true, showOutsideDays: true });
    expect(grid).toHaveLength(6);
    expect(grid[0]).toHaveLength(7);
    expect(grid.flat().some((cell) => cell.outside)).toBe(true);
    expect(grid.flat().filter((cell) => !cell.outside)).toHaveLength(29);
  });

  it("parses segmented and regional input without inventing a day", () => {
    expect(parseDateValue("29.02.2024", "dd.MM.yyyy")).toBe("2024-02-29");
    expect(parseDateValue("02/29/2023", "MM/dd/yyyy")).toBeNull();
    expect(dateValueFromSegments({ year: "2024", month: "2", day: "29" })).toBe("2024-02-29");
    expect(dateFieldOrder("ru-RU")[0]).toBe("day");
    expect(formatDateValue("2024-02-29", { locale: "en", pattern: "yyyy-MM-dd" })).toBe("2024-02-29");
  });

  it("counts inclusive ranges and blocks disabled days", () => {
    expect(rangeLengthDays({ start: "2024-02-28", end: "2024-03-01" })).toBe(3);
    expect(isRangeLengthAllowed({ start: "2024-02-01", end: "2024-02-10" }, { minRange: 2, maxRange: 7 })).toBe(false);
    expect(isDateDisabled("2024-02-29", { disabledWeekdays: [4] })).toBe(true);
    expect(isDateDisabled("2024-02-29", { minDate: "2024-03-01" })).toBe(true);
  });
});

describe("time and zones", () => {
  it("parses 12-hour and 24-hour input into wall time", () => {
    expect(parseTimeValue("9:30 PM")).toBe("21:30");
    expect(parseTimeValue("12:00 AM")).toBe("00:00");
    expect(parseTimeValue("24:00")).toBeNull();
    expect(parseTimeValue("09:30:05")).toBe("09:30:05");
  });

  it("allows a range through midnight only when requested", () => {
    expect(isOvernightRange("22:00", "02:00")).toBe(true);
    expect(isTimeRangeAllowed("22:00", "02:00", { allowOvernight: true })).toBe(true);
    expect(isTimeRangeAllowed("22:00", "02:00", { allowOvernight: false })).toBe(false);
    expect(isTimeDisabled("01:30", { disabledIntervals: [{ start: "01:00", end: "02:00" }] })).toBe(true);
  });

  it("keeps a calendar date when the zone is omitted", () => {
    expect(serializeDateTime({ date: "2024-02-29", time: "00:30" })).toBe("2024-02-29T00:30:00");
    expect(todayDateValue(undefined, new Date(2024, 1, 29, 23, 0))).toBe("2024-02-29");
  });

  it("rejects a spring-forward gap and flags a fall-back hour", () => {
    const gap = zonedDateTimeToInstant("2026-03-08", "02:30", "America/New_York");
    expect(gap.valid).toBe(false);
    const overlap = zonedDateTimeToInstant("2026-11-01", "01:30", "America/New_York");
    expect(overlap.valid).toBe(true);
    expect(overlap.ambiguous).toBe(true);
    const halfHourOverlap = zonedDateTimeToInstant("2026-04-05", "01:45", "Australia/Lord_Howe");
    expect(halfHourOverlap.valid).toBe(true);
    expect(halfHourOverlap.alternative).toBeInstanceOf(Date);
    expect(Math.abs((halfHourOverlap.alternative?.getTime() ?? 0) - halfHourOverlap.instant.getTime())).toBe(1_800_000);
    const winter = zonedDateTimeToInstant("2024-01-15", "12:00", "Europe/Moscow");
    expect(winter.valid).toBe(true);
    expect(serializeDateTime({ date: "2024-01-15", time: "12:00", timeZone: "Europe/Moscow" })).toBe(
      "2024-01-15T09:00:00.000Z",
    );
  });
});
