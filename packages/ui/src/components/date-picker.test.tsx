import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { DatePicker, DateRangePicker, MultiDatePicker } from "./date-picker";

describe("MultiDatePicker", () => {
  it("adds distinct manual dates and rejects dates outside the allowed range", () => {
    const onChange = vi.fn();
    render(<MultiDatePicker presentation="inline" minDate={new Date(2024, 1, 1)} onChange={onChange} />);
    const input = screen.getByRole("textbox", { name: "Date to add" });
    const enter = (value: string) => {
      fireEvent.change(input, { target: { value } });
      fireEvent.keyDown(input, { key: "Enter" });
    };

    enter("28.02.2024");
    enter("29.02.2024");
    enter("29.02.2024");
    enter("31.01.2024");
    expect(onChange).toHaveBeenCalledTimes(2);
    expect(onChange).toHaveBeenLastCalledWith([new Date(2024, 1, 28), new Date(2024, 1, 29)]);
    expect(input).toHaveAttribute("aria-invalid", "true");
  });
});

describe("DatePicker manual entry", () => {
  it("navigates the inline calendar to the date entered in its field", () => {
    render(<DatePicker presentation="inline" editable formatString="dd.MM.yyyy" />);
    const input = screen.getByRole("textbox", { name: "Pick a date" });
    fireEvent.change(input, { target: { value: "29.02.2024" } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(input).toHaveValue("29.02.2024");
    expect(screen.getByText("February 2024")).toBeInTheDocument();
  });
  it("commits a leap day and rejects invalid and disabled dates", () => {
    const onChange = vi.fn();
    render(
      <DatePicker
        editable
        formatString="dd.MM.yyyy"
        onChange={onChange}
        calendarProps={{ disabled: { dayOfWeek: [0] } }}
      />,
    );
    const input = screen.getByRole("textbox", { name: "Pick a date" });
    const enter = (value: string) => {
      fireEvent.change(input, { target: { value } });
      fireEvent.keyDown(input, { key: "Enter" });
    };

    enter("29.02.2024");
    expect(onChange).toHaveBeenCalledWith(new Date(2024, 1, 29));
    enter("29.02.2023");
    expect(input).toHaveAttribute("aria-invalid", "true");
    enter("03.03.2024");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it("renders and parses dates in the calendar time zone", () => {
    const onChange = vi.fn();
    render(
      <DatePicker
        editable
        value={new Date("2024-03-01T02:00:00Z")}
        formatString="yyyy-MM-dd"
        calendarProps={{ timeZone: "America/New_York" }}
        onChange={onChange}
      />,
    );
    const input = screen.getByRole("textbox");
    expect(input).toHaveValue("2024-02-29");
    fireEvent.change(input, { target: { value: "2024-03-01" } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(onChange.mock.calls[0]?.[0].getTime()).toBe(Date.parse("2024-03-01T05:00:00Z"));
  });

  it("allows picking dates in place", () => {
    const onChange = vi.fn();
    render(
      <DatePicker
        presentation="inline"
        calendarProps={{ defaultMonth: new Date(2024, 1, 1) }}
        onChange={onChange}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: /February 29th, 2024/ }));
    expect(onChange).toHaveBeenCalledWith(new Date(2024, 1, 29));
  });
});

describe("DateRangePicker", () => {
  it("selects a range across months by keyboard", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <DateRangePicker
        presentation="inline"
        calendarProps={{ defaultMonth: new Date(2024, 1, 1) }}
        onChange={onChange}
      />,
    );
    const leapDay = screen.getByRole("button", { name: /February 29th, 2024/ });
    await user.click(leapDay);
    await user.keyboard("{ArrowRight}{Enter}");
    expect(onChange).toHaveBeenNthCalledWith(1, { from: new Date(2024, 1, 29), to: undefined });
    expect(onChange).toHaveBeenLastCalledWith({
      from: new Date(2024, 1, 29),
      to: new Date(2024, 2, 1),
    });
  });

  it("keeps controlled ranges in sync and refuses spans containing disabled dates", () => {
    const onChange = vi.fn();
    const from = new Date(2024, 1, 27);
    const to = new Date(2024, 1, 29);
    const props = {
      presentation: "inline" as const,
      calendarProps: { disabled: new Date(2024, 1, 28), defaultMonth: new Date(2024, 1, 1) },
      onChange,
    };
    const { rerender } = render(<DateRangePicker {...props} value={{ from, to: undefined }} />);
    fireEvent.click(screen.getByRole("button", { name: /February 29th, 2024/ }));
    expect(onChange).toHaveBeenLastCalledWith({ from: to, to: undefined });
    rerender(<DateRangePicker {...props} value={{ from: to, to: new Date(2024, 2, 1) }} />);
    expect(screen.getByRole("button", { name: /February 29th, 2024/ }).closest("td")).toHaveClass(
      "is-range-start",
    );
  });

  it("keeps the popover open for an incomplete range and restores focus after completion", async () => {
    const user = userEvent.setup();
    render(<DateRangePicker calendarProps={{ defaultMonth: new Date(2024, 1, 1), max: 3 }} />);
    const trigger = screen.getByRole("button", { name: "Pick a date range" });

    await user.click(trigger);
    await user.click(screen.getByRole("button", { name: /February 19th, 2024/ }));
    await user.click(screen.getByRole("button", { name: /February 24th, 2024/ }));
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(trigger).toHaveTextContent("Feb 24, 2024");

    await user.click(screen.getByRole("button", { name: /February 26th, 2024/ }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(trigger).toHaveTextContent("Feb 24, 2024 – Feb 26, 2024");
    expect(trigger).toHaveFocus();
  });
});
