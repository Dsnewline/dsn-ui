import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Source, Sources, SourcesCitation } from "./sources";

describe("Sources", () => {
  it("renders sources", () => {
    render(
      <Sources title="2 sources" defaultOpen>
        <Source href="https://example.com" title="Example docs" description="example.com" />
        <Source href="https://nextjs.org" title="Next.js" description="nextjs.org" />
      </Sources>,
    );
    expect(screen.getByText("Example docs")).toBeInTheDocument();
    expect(screen.getByText("Next.js")).toBeInTheDocument();
  });

  it("group toggles aria-expanded", async () => {
    const user = userEvent.setup();
    render(
      <Sources title="2 sources" defaultOpen>
        <Source href="https://a.com" title="A" />
        <Source href="https://b.com" title="B" />
      </Sources>,
    );
    const trigger = screen.getByRole("button", { name: /2 sources/ });
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    await user.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  it("overflow hides extras until show more", async () => {
    const user = userEvent.setup();
    const sources = Array.from({ length: 6 }, (_, i) => ({
      href: `https://example${i}.test`,
      title: `Source ${i + 1}`,
    }));
    render(<Sources title="6 sources" sources={sources} limit={4} defaultOpen />);
    expect(screen.getByText("Source 1")).toBeInTheDocument();
    expect(screen.getByText("Source 4")).toBeInTheDocument();
    expect(screen.queryByText("Source 5")).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /Show 2 more/ }));
    expect(screen.getByText("Source 5")).toBeInTheDocument();
    expect(screen.getByText("Source 6")).toBeInTheDocument();
  });

  it("citation exposes the number", () => {
    render(
      <SourcesCitation
        index={2}
        href="https://example.com"
        title="Example"
        description="One-line snippet for the preview."
      />,
    );
    expect(screen.getByText("[2]")).toBeInTheDocument();
  });
});