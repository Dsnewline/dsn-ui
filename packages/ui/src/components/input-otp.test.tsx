import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
  InputOTPSeparator,
  InputOTPResend,
} from "./input-otp";

beforeAll(() => {
  if (!document.elementFromPoint) {
    document.elementFromPoint = () => null;
  }
});

describe("InputOTP", () => {
  it("keeps compositional API backward compatible", () => {
    const { container } = render(
      <InputOTP maxLength={4}>
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
          <InputOTPSlot index={3} />
        </InputOTPGroup>
      </InputOTP>,
    );
    expect(container.querySelectorAll("[data-slot=input-otp-slot]")).toHaveLength(4);
    expect(container.querySelector("[data-slot=input-otp-root]")).toBeTruthy();
  });

  it("auto-renders slots from length and groups", () => {
    const { container } = render(<InputOTP length={6} groups={[3, 3]} />);
    expect(container.querySelectorAll("[data-slot=input-otp-slot]")).toHaveLength(6);
    expect(container.querySelectorAll("[data-slot=input-otp-separator]")).toHaveLength(1);
  });

  it("supports sizes, variants and status", () => {
    const { container } = render(
      <InputOTP length={4} size="lg" variant="filled" status="success" />,
    );
    const root = container.querySelector("[data-slot=input-otp-root]");
    expect(root).toHaveAttribute("data-size", "lg");
    expect(root).toHaveAttribute("data-variant", "filled");
    expect(root).toHaveAttribute("data-status", "success");
  });

  it("wires label, description and error message", () => {
    render(
      <InputOTP
        length={4}
        label="Code"
        description="From SMS"
        errorMessage="Invalid code"
        invalid
      />,
    );
    expect(screen.getByText("Code")).toBeInTheDocument();
    expect(screen.getByText("From SMS")).toBeInTheDocument();
    expect(screen.getByRole("alert")).toHaveTextContent("Invalid code");
  });

  it("calls onComplete when filled", () => {
    const onComplete = vi.fn();
    render(<InputOTP length={4} pattern="numeric" onComplete={onComplete} />);
    const input = document.querySelector<HTMLInputElement>("input");
    expect(input).toBeTruthy();
    fireEvent.input(input!, { target: { value: "1234" } });
    expect(onComplete).toHaveBeenCalledWith("1234");
  });

  it("masks characters when mask is enabled", () => {
    const { container } = render(<InputOTP length={4} mask maskChar="*" defaultValue="12" />);
    const slots = container.querySelectorAll("[data-slot=input-otp-slot]");
    expect(slots[0]).toHaveAttribute("data-masked");
    expect(slots[0]?.textContent).toContain("*");
  });
});

describe("InputOTPResend", () => {
  it("starts cooldown after resend", async () => {
    const user = userEvent.setup();
    const onResend = vi.fn();
    render(<InputOTPResend cooldown={30} onResend={onResend} />);
    await user.click(screen.getByRole("button", { name: /resend/i }));
    expect(onResend).toHaveBeenCalled();
    expect(screen.getByRole("button")).toHaveTextContent(/30/);
  });
});

describe("InputOTPSeparator", () => {
  it("renders custom separator content", () => {
    render(<InputOTPSeparator>•</InputOTPSeparator>);
    expect(screen.getByRole("separator")).toHaveTextContent("•");
  });
});
