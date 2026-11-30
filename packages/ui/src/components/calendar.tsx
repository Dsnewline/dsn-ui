"use client";

import { DayPicker, type DayPickerProps, UI, SelectionState, DayFlag } from "react-day-picker";
<<<<<<< HEAD
import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp } from "@dsnewline/icons";
=======
import { ChevronLeft, ChevronRight } from "@dsnewline/icons";
>>>>>>> f81a7022d0b802f3075f4ba038bb01295a62613f
import { cn } from "@dsnewline/utils";

export type CalendarProps = DayPickerProps;

const calendarClassNames: DayPickerProps["classNames"] = {
  [UI.Root]: "dsn-calendar",
  [UI.Months]: "dsn-calendar-months",
  [UI.Month]: "dsn-calendar-month",
  [UI.MonthCaption]: "dsn-calendar-caption",
  [UI.CaptionLabel]: "dsn-calendar-caption-label",
  [UI.Nav]: "dsn-calendar-nav",
  [UI.PreviousMonthButton]: "dsn-calendar-nav-btn",
  [UI.NextMonthButton]: "dsn-calendar-nav-btn",
  [UI.MonthGrid]: "dsn-calendar-grid",
  [UI.Weekdays]: "dsn-calendar-weekdays",
  [UI.Weekday]: "dsn-calendar-weekday",
  [UI.Week]: "dsn-calendar-week",
  [UI.Day]: "dsn-calendar-day",
  [UI.DayButton]: "dsn-calendar-day-btn",
  [UI.Chevron]: "dsn-calendar-chevron",
  [UI.Footer]: "dsn-calendar-footer",
  [SelectionState.selected]: "is-selected",
  [SelectionState.range_start]: "is-range-start",
  [SelectionState.range_end]: "is-range-end",
  [SelectionState.range_middle]: "is-range-middle",
  [DayFlag.today]: "is-today",
  [DayFlag.outside]: "is-outside",
  [DayFlag.disabled]: "is-disabled",
  [DayFlag.focused]: "is-focused",
};

<<<<<<< HEAD
const chevronIcons = { down: ChevronDown, left: ChevronLeft, right: ChevronRight, up: ChevronUp };

export function Calendar({
  className,
  classNames,
  components,
  showOutsideDays = true,
  ...props
}: CalendarProps) {
=======
export function Calendar({ className, classNames, showOutsideDays = true, ...props }: CalendarProps) {
>>>>>>> f81a7022d0b802f3075f4ba038bb01295a62613f
  return (
    <DayPicker
      data-slot="calendar"
      showOutsideDays={showOutsideDays}
      className={cn("dsn-calendar-root", className)}
      classNames={{ ...calendarClassNames, ...classNames }}
      components={{
<<<<<<< HEAD
        Chevron: ({ orientation = "right", className: chevronClassName, ...chevronProps }) => {
          const Icon = chevronIcons[orientation];
          return (
            <Icon className={cn("dsn-calendar-chevron", chevronClassName)} {...chevronProps} />
          );
        },
        ...components,
=======
        Chevron: ({ orientation, className: chevronClassName, ...chevronProps }) => {
          const Icon = orientation === "left" ? ChevronLeft : ChevronRight;
          return <Icon className={cn("dsn-calendar-chevron", chevronClassName)} {...chevronProps} />;
        },
>>>>>>> f81a7022d0b802f3075f4ba038bb01295a62613f
      }}
      {...props}
    />
  );
}
