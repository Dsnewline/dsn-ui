import { describe, expect, it } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useControllableState } from "./use-controllable-state";

describe("useControllableState", () => {
  it("supports uncontrolled mode", () => {
    const { result } = renderHook(() =>
      useControllableState({ defaultProp: "a" }),
    );

    expect(result.current[0]).toBe("a");
    act(() => result.current[1]("b"));
    expect(result.current[0]).toBe("b");
  });
});
