import { render, screen } from "@testing-library/react";
import { Separator } from "./separator";

describe("Separator", () => {
  it("renders a decorative horizontal line by default", () => {
    const { container } = render(<Separator />);
    const el = container.querySelector("[data-slot=separator]");
    expect(el).toHaveAttribute("data-variant", "default");
    expect(el).toHaveAttribute("data-orientation", "horizontal");
    expect(el).toHaveAttribute("role", "none");
  });

  it("renders a vertical rule from variant", () => {
    const { container } = render(<Separator variant="vertical" />);
    const el = container.querySelector("[data-slot=separator]");
    expect(el).toHaveAttribute("data-variant", "vertical");
    expect(el).toHaveAttribute("data-orientation", "vertical");
  });

  it("keeps orientation on line styles", () => {
    const { container } = render(<Separator variant="dashed" orientation="vertical" />);
    const el = container.querySelector("[data-slot=separator]");
    expect(el).toHaveAttribute("data-variant", "dashed");
    expect(el).toHaveAttribute("data-orientation", "vertical");
  });

  it("exposes a text label as the accessible name", () => {
    render(<Separator variant="text" label="or" />);
    expect(screen.getByRole("separator", { name: "or" })).toHaveAttribute("data-variant", "text");
  });

  it("turns a default separator with a label into text", () => {
    render(<Separator label="or" />);
    expect(screen.getByRole("separator", { name: "or" })).toHaveAttribute("data-variant", "text");
  });

  it("renders a badge count", () => {
    render(<Separator variant="badge" count={12} />);
    const el = screen.getByRole("separator", { name: "12" });
    expect(el).toHaveAttribute("data-variant", "badge");
    expect(el.querySelector("[data-slot=separator-badge]")).toHaveTextContent("12");
  });

  it("includes the unread count in the name", () => {
    render(<Separator variant="unread" label="Unread messages" count={4} />);
    const el = screen.getByRole("separator", { name: "Unread messages, 4" });
    expect(el).toHaveAttribute("data-variant", "unread");
    expect(el.querySelector(".dsn-separator-count")).toHaveTextContent("4");
  });

  it("names an icon separator from label", () => {
    render(
      <Separator variant="icon" label="Favorite" icon={<svg data-testid="icon" />} />,
    );
    const el = screen.getByRole("separator", { name: "Favorite" });
    expect(el).toHaveAttribute("data-variant", "icon");
    expect(el.querySelector("[data-testid=icon]")).toBeInTheDocument();
  });
});
