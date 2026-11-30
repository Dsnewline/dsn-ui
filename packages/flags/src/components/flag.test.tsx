import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Flag } from "./flag";

describe("Flag", () => {
  it("renders an image for a known country", () => {
    render(<Flag country="RU" data-testid="flag" />);
    const img = screen.getByTestId("flag");
    expect(img.tagName).toBe("IMG");
    expect(img.getAttribute("alt")).toBe("RU");
  });

  it("renders fallback for unknown country", () => {
    render(<Flag country="ZZ" />);
    expect(screen.getByRole("img", { name: "ZZ" })).toHaveTextContent("ZZ");
  });
});
