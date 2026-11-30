import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ToggleGroup, ToggleGroupItem } from "./toggle-group";

describe("ToggleGroup selection", () => {
  it("keeps the selected single choice when empty selection is disabled", () => {
    const onValueChange = vi.fn();
    render(
      <ToggleGroup
        type="single"
        defaultValue="first"
        allowEmpty={false}
        onValueChange={onValueChange}
      >
        <ToggleGroupItem value="first">First</ToggleGroupItem>
        <ToggleGroupItem value="second">Second</ToggleGroupItem>
      </ToggleGroup>,
    );
    const first = screen.getByRole("radio", { name: "First" });
    fireEvent.click(first);
    expect(first).toHaveAttribute("aria-checked", "true");
    expect(onValueChange).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("radio", { name: "Second" }));
    expect(onValueChange).toHaveBeenCalledWith("second");
  });

  it("keeps multiple selection within the configured bounds", () => {
    render(
      <ToggleGroup type="multiple" defaultValue={["first"]} minSelected={1} maxSelected={2}>
        <ToggleGroupItem value="first">First</ToggleGroupItem>
        <ToggleGroupItem value="second">Second</ToggleGroupItem>
        <ToggleGroupItem value="third">Third</ToggleGroupItem>
      </ToggleGroup>,
    );
    const first = screen.getByRole("button", { name: "First" });
    const third = screen.getByRole("button", { name: "Third" });
    fireEvent.click(first);
    expect(first).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(screen.getByRole("button", { name: "Second" }));
    fireEvent.click(third);
    expect(third).toHaveAttribute("aria-pressed", "false");
  });
});
