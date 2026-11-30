import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PhoneInput } from "./phone-input";

describe("PhoneInput", () => {
  it("shows a country, dial code and an example placeholder", () => {
    render(<PhoneInput defaultCountry="RU" locale="ru" />);
    expect(screen.getByRole("button", { name: /росси/i })).toHaveTextContent("+7");
    const input = screen.getByRole("textbox");
    expect(input).toHaveAttribute("inputmode", "tel");
    expect(input).toHaveAttribute("autocomplete", "tel");
    expect(input.getAttribute("placeholder") ?? "").not.toMatch(/^\+7/);
    expect(input.getAttribute("placeholder")).toMatch(/\d/);
  });

  it("changes the placeholder when the country changes", () => {
    const { rerender } = render(<PhoneInput country="RU" />);
    const ru = screen.getByRole("textbox").getAttribute("placeholder");
    rerender(<PhoneInput country="DE" />);
    const de = screen.getByRole("textbox").getAttribute("placeholder");
    expect(ru).not.toBe(de);
    expect(screen.getByRole("button", { name: /germany/i })).toHaveTextContent("+49");
  });

  it("formats while typing and reports E.164", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<PhoneInput defaultCountry="RU" onValueChange={onValueChange} />);
    await user.type(screen.getByRole("textbox"), "9161234567");
    const input = screen.getByRole("textbox") as HTMLInputElement;
    expect(input.value).toBe("916 123 45 67");
    const last = onValueChange.mock.calls.at(-1)?.[0];
    expect(last.e164).toBe("+79161234567");
    expect(last.isValid).toBe(true);
    expect(last.country).toBe("RU");
    expect(last.dialCode).toBe("+7");
  });

  it("does not show an error while the number is incomplete", async () => {
    const user = userEvent.setup();
    render(
      <PhoneInput
        defaultCountry="RU"
        showValidation
        validationMode="change"
        label="Phone"
      />,
    );
    await user.type(screen.getByRole("textbox"), "916");
    expect(screen.getByRole("textbox")).not.toHaveAttribute("aria-invalid", "true");
    expect(screen.queryByText(/invalid|некоррект/i)).not.toBeInTheDocument();
  });

  it("shows an invalid format only after the number is long enough", async () => {
    const user = userEvent.setup();
    render(
      <PhoneInput defaultCountry="RU" showValidation validationMode="change" label="Phone" />,
    );
    await user.type(screen.getByRole("textbox"), "1234567890");
    expect(screen.getByRole("textbox")).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByText(/format is invalid/i)).toBeInTheDocument();
  });

  it("waits for blur before showing an incomplete number", async () => {
    const user = userEvent.setup();
    render(<PhoneInput defaultCountry="RU" showValidation validationMode="blur" label="Phone" />);
    await user.type(screen.getByRole("textbox"), "916");
    expect(screen.queryByText(/incomplete/i)).not.toBeInTheDocument();
    await user.tab();
    expect(screen.getByText(/incomplete/i)).toBeInTheDocument();
  });

  it("clears the number", async () => {
    const user = userEvent.setup();
    render(<PhoneInput defaultCountry="RU" defaultValue="9161234567" clearable />);
    expect(screen.getByRole("textbox")).not.toHaveValue("");
    await user.click(screen.getByRole("button", { name: /clear phone number/i }));
    expect(screen.getByRole("textbox")).toHaveValue("");
  });

  it("pastes an international number without forcing an ambiguous code", async () => {
    const user = userEvent.setup();
    const onCountryChange = vi.fn();
    render(
      <PhoneInput defaultCountry="KZ" autoDetectCountry onCountryChange={onCountryChange} />,
    );
    const input = screen.getByRole("textbox");
    await user.click(input);
    await user.paste("+7");
    expect(onCountryChange).not.toHaveBeenCalled();
    expect(screen.getByRole("button", { name: /kazakhstan/i })).toBeInTheDocument();
  });

  it("locks a fixed country", () => {
    render(<PhoneInput fixedCountry="FR" />);
    const trigger = screen.getByRole("button", { name: /france/i });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(trigger).toHaveTextContent("+33");
  });
});
