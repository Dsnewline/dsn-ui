import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Label } from "./label";
import { Input } from "./input";
import { Field, FieldControl, FieldDescription, FieldError, FieldLabel } from "./field";

describe("Label", () => {
  it("keeps backward-compatible htmlFor association", async () => {
    const user = userEvent.setup();
    render(
      <>
        <Label htmlFor="name">Name</Label>
        <Input id="name" />
      </>,
    );
    await user.click(screen.getByText("Name"));
    expect(screen.getByRole("textbox")).toHaveFocus();
  });

  it("shows a required indicator without replacing control required state", () => {
    render(
      <Label htmlFor="email" required>
        Email
      </Label>,
    );
    expect(screen.getByText("*")).toBeInTheDocument();
    expect(screen.getByText("Email").closest("[data-slot=label]")).toHaveAttribute("data-required");
  });

  it("localizes optional text in Russian", () => {
    render(
      <Label optional locale="ru">
        Телефон
      </Label>,
    );
    expect(screen.getByText("Необязательно")).toBeInTheDocument();
  });

  it("renders sizes and status on the native label", () => {
    const { container } = render(
      <Label size="lg" status="error" weight="bold" variant="strong">
        Title
      </Label>,
    );
    const el = container.querySelector("[data-slot=label]");
    expect(el).toHaveAttribute("data-size", "lg");
    expect(el).toHaveAttribute("data-status", "error");
    expect(el).toHaveAttribute("data-weight", "bold");
    expect(el).toHaveAttribute("data-variant", "strong");
  });

  it("keeps interactive help outside the label element", () => {
    render(
      <Label htmlFor="x" tooltip="More info">
        Account
      </Label>,
    );
    const help = screen.getByRole("button", { name: "Help" });
    expect(help.closest("[data-slot=label]")).toBeNull();
    expect(help.closest("[data-slot=label-root]")).not.toBeNull();
  });

  it("supports visually hidden labels", () => {
    const { container } = render(
      <Label htmlFor="search" visuallyHidden>
        Search
      </Label>,
    );
    expect(container.querySelector("[data-slot=label]")).toHaveAttribute("data-visually-hidden");
  });
});

describe("Field", () => {
  it("wires label, control, description and error ids", () => {
    render(
      <Field invalid required>
        <FieldLabel>Email</FieldLabel>
        <FieldControl>
          <Input />
        </FieldControl>
        <FieldDescription>Work email</FieldDescription>
        <FieldError>Required</FieldError>
      </Field>,
    );

    const input = screen.getByRole("textbox");
    const label = screen.getByLabelText(/Email/);
    expect(label).toBe(input);
    const labelEl = document.querySelector(`label[for="${input.id}"]`);
    expect(labelEl).not.toBeNull();
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAttribute("aria-required", "true");
    expect(input.getAttribute("aria-describedby")).toContain(
      screen.getByText("Work email").id,
    );
    expect(input.getAttribute("aria-describedby")).toContain(screen.getByRole("alert").id);
  });

  it("tracks filled state for floating labels from input value", async () => {
    const user = userEvent.setup();
    const { container } = render(
      <Field floating>
        <FieldLabel>Name</FieldLabel>
        <FieldControl>
          <Input placeholder=" " />
        </FieldControl>
      </Field>,
    );
    const field = container.querySelector("[data-slot=field]");
    expect(field).not.toHaveAttribute("data-filled");
    await user.type(screen.getByRole("textbox"), "Ada");
    expect(field).toHaveAttribute("data-filled");
  });
});
