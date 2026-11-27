import { describe, expect, it } from "vitest";
import {
  applyPhoneInput,
  buildPhoneValue,
  examplePlaceholder,
  unambiguousCountry,
} from "./phone";

const base = {
  format: "international" as const,
  inlineCallingCode: false,
  autoDetect: false,
};

describe("phone metadata", () => {
  it("builds a placeholder from examples instead of a hand-written mask", () => {
    const ru = examplePlaceholder("RU", "subscriber");
    const us = examplePlaceholder("US", "subscriber");
    const de = examplePlaceholder("DE", "international");
    expect(ru).toContain("912");
    expect(ru.startsWith("+7")).toBe(false);
    expect(us).not.toBe(ru);
    expect(de.startsWith("+49")).toBe(true);
  });

  it("uses the national example when the calling code is not shown separately", () => {
    expect(examplePlaceholder("RU", "national")).toMatch(/8/);
    expect(examplePlaceholder("GB", "international")).toMatch(/^\+44/);
  });

  it("does not choose a country for an ambiguous calling code", () => {
    expect(unambiguousCountry("+7")).toBeUndefined();
    expect(unambiguousCountry("+1 202")).toBeUndefined();
    expect(unambiguousCountry("+79")).toBe("RU");
    expect(unambiguousCountry("+77011234567")).toBe("KZ");
    expect(unambiguousCountry("+12025550123")).toBe("US");
    expect(unambiguousCountry("+14165550123")).toBe("CA");
  });
});

describe("applyPhoneInput", () => {
  it("formats a subscriber number without repeating the dial code", () => {
    const result = applyPhoneInput("9123456789", 10, { ...base, country: "RU" });
    expect(result.display).toBe("912 345 67 89");
    expect(result.country).toBe("RU");
    expect(result.caret).toBe(result.display.length);
  });

  it("keeps Kazakhstan when +7 is still ambiguous", () => {
    const result = applyPhoneInput("+7", 2, {
      ...base,
      country: "KZ",
      inlineCallingCode: true,
      autoDetect: true,
    });
    expect(result.country).toBe("KZ");
  });

  it("switches to Kazakhstan only after the number is unambiguous", () => {
    const result = applyPhoneInput("+77011234567", 12, {
      ...base,
      country: "US",
      inlineCallingCode: true,
      autoDetect: true,
    });
    expect(result.country).toBe("KZ");
    expect(result.display.startsWith("+7")).toBe(true);
  });

  it("does not switch country while typing a national number", () => {
    const result = applyPhoneInput("7710009998", 10, {
      ...base,
      country: "KZ",
      autoDetect: true,
    });
    expect(result.country).toBe("KZ");
  });

  it("reads a pasted international number and its extension", () => {
    const result = applyPhoneInput("+44 7400 123456 ext. 12", 24, {
      ...base,
      country: "US",
      fromPaste: true,
    });
    expect(result.country).toBe("GB");
    expect(result.extension).toBe("12");
    expect(result.display.startsWith("+44")).toBe(false);
  });

  it("formats an inline international number", () => {
    const result = applyPhoneInput("9123456789", 10, {
      ...base,
      country: "RU",
      inlineCallingCode: true,
    });
    expect(result.display).toBe("+7 912 345 67 89");
  });
});

describe("buildPhoneValue", () => {
  it("returns E.164 and does not call an incomplete number valid", () => {
    const partial = buildPhoneValue("912", "RU", "", false);
    expect(partial.e164).toBe("+7912");
    expect(partial.isValid).toBe(false);
    expect(partial.isPossible).toBe(false);
    expect(partial.status).toBe("incomplete");
    expect(partial.dialCode).toBe("+7");

    const complete = buildPhoneValue("916 123 45 67", "RU", "42", false);
    expect(complete.e164).toBe("+79161234567");
    expect(complete.isValid).toBe(true);
    expect(complete.isPossible).toBe(true);
    expect(complete.extension).toBe("42");
    expect(complete.international.startsWith("+7")).toBe(true);
  });

  it("marks a possible but nonexistent pattern as invalid, not incomplete", () => {
    const value = buildPhoneValue("123 456 78 90", "RU", "", false);
    expect(value.isPossible).toBe(true);
    expect(value.isValid).toBe(false);
    expect(value.status).toBe("invalid");
  });
});
