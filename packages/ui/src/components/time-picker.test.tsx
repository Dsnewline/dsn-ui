import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { TimePicker } from "./time-picker";

describe("TimePicker", () => {
  it("shows controlled overnight and afternoon times in twelve-hour mode", () => {
    const { rerender } = render(<TimePicker value="00:37" use24Hour={false} minuteStep={0} />);
    expect(screen.getByRole("combobox", { name: "Hours" })).toHaveTextContent("12");
    expect(screen.getByRole("combobox", { name: "AM or PM" })).toHaveTextContent("AM");

    rerender(<TimePicker value="21:37" use24Hour={false} minuteStep={5} />);
    expect(screen.getByRole("combobox", { name: "Hours" })).toHaveTextContent("09");
    expect(screen.getByRole("combobox", { name: "Minutes" })).toHaveTextContent("37");
    expect(screen.getByRole("combobox", { name: "AM or PM" })).toHaveTextContent("PM");
  });

  it("keeps existing seconds visible when they fall between step values", () => {
    render(<TimePicker value="09:30:22" showSeconds secondStep={5} />);
    expect(screen.getByRole("combobox", { name: "Seconds" })).toHaveTextContent("22");
  });
});
