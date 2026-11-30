import {
  AsYouType,
  getCountryCallingCode,
  getExampleNumber,
  isPossiblePhoneNumber,
  isSupportedCountry,
  isValidPhoneNumber,
  parsePhoneNumberFromString,
  validatePhoneNumberLength,
  type CountryCode,
  type ValidatePhoneNumberLengthResult,
} from "libphonenumber-js/min";
import examples from "libphonenumber-js/mobile/examples";

export type PhoneInputFormat = "international" | "national";
export type PhonePlaceholderKind = "international" | "national" | "subscriber";
export type PhoneFieldStatus = "empty" | "incomplete" | "invalid" | "valid";

export type PhoneInputValue = {
  country: string;
  nationalNumber: string;
  /** National presentation from metadata, when the number can be parsed. */
  national: string;
  international: string;
  /** Normalized E.164. Empty until a calling code and subscriber digits exist. */
  e164: string;
  /** Text currently shown in the number field. */
  display: string;
  /** Dial code including "+", e.g. "+7". */
  dialCode: string;
  /** Calling code digits without "+". */
  countryCallingCode: string;
  extension: string;
  isValid: boolean;
  isPossible: boolean;
  status: PhoneFieldStatus;
};

export function asCountryCode(value: string | undefined, fallback: CountryCode = "US"): CountryCode {
  const code = (value ?? "").trim().toUpperCase();
  if (code && isSupportedCountry(code)) return code;
  return fallback;
}

export function countryCallingCode(country: CountryCode): string {
  try {
    return getCountryCallingCode(country);
  } catch {
    return "";
  }
}

export function dialCodeFor(country: CountryCode): string {
  const code = countryCallingCode(country);
  return code ? `+${code}` : "";
}

export function countryAllowed(
  code: string,
  allowed: string[] = [],
  excluded: string[] = [],
): boolean {
  const upper = code.toUpperCase();
  if (excluded.some((item) => item.toUpperCase() === upper)) return false;
  if (allowed.length > 0 && !allowed.some((item) => item.toUpperCase() === upper)) return false;
  return true;
}

/**
 * A calling code shared by several countries (+7, +1, …) does not pick a country.
 * A country is returned only when metadata narrows the number to exactly one.
 */
export function unambiguousCountry(raw: string): CountryCode | undefined {
  const trimmed = raw.trim();
  if (!trimmed.startsWith("+") && !trimmed.startsWith("00")) return undefined;
  const normalized = trimmed.startsWith("00") ? `+${trimmed.slice(2).replace(/\D/g, "")}` : trimmed;
  const typer = new AsYouType();
  typer.input(normalized);
  const possible = typer.getNumber()?.getPossibleCountries() ?? [];
  if (possible.length !== 1) return undefined;
  return possible[0];
}

export function examplePlaceholder(
  country: CountryCode,
  kind: PhonePlaceholderKind,
): string {
  let example;
  try {
    example = getExampleNumber(country, examples);
  } catch {
    return "";
  }
  if (!example) return "";
  if (kind === "international") return new AsYouType().input(example.number);
  if (kind === "national") return example.formatNational();
  const formatted = formatSubscriber(example.nationalNumber, country);
  return formatted || example.nationalNumber;
}

function digitsOnly(value: string): string {
  return value.replace(/\D/g, "");
}

export function digitsBefore(value: string, index: number): number {
  const end = Math.max(0, Math.min(index, value.length));
  let count = 0;
  for (let i = 0; i < end; i += 1) {
    const code = value.charCodeAt(i);
    if (code >= 48 && code <= 57) count += 1;
  }
  return count;
}

export function indexAfterDigits(value: string, digits: number): number {
  if (digits <= 0) return 0;
  let seen = 0;
  for (let i = 0; i < value.length; i += 1) {
    const code = value.charCodeAt(i);
    if (code >= 48 && code <= 57) {
      seen += 1;
      if (seen === digits) return i + 1;
    }
  }
  return value.length;
}

/** International as-you-type with the calling code removed, so it is not shown twice. */
export function formatSubscriber(digits: string, country: CountryCode): string {
  const subscriber = digitsOnly(digits);
  if (!subscriber) return "";
  const calling = countryCallingCode(country);
  if (!calling) return new AsYouType(country).input(subscriber);
  const intl = new AsYouType().input(`+${calling}${subscriber}`);
  const prefix = `+${calling}`;
  if (intl.startsWith(prefix)) return intl.slice(prefix.length).trimStart();
  return new AsYouType(country).input(subscriber);
}

function nationalDigitsFromInternational(raw: string, country: CountryCode): string {
  const normalized = raw.trim().startsWith("00") ? `+${digitsOnly(raw.slice(2))}` : raw.trim();
  const parsed = parsePhoneNumberFromString(normalized);
  if (parsed?.nationalNumber) return parsed.nationalNumber;
  const calling = countryCallingCode(country);
  const digits = digitsOnly(normalized);
  if (calling && digits.startsWith(calling)) return digits.slice(calling.length);
  return digits;
}

export type PhoneApplyContext = {
  country: CountryCode;
  format: PhoneInputFormat;
  /** The field itself contains the "+" and calling code. */
  inlineCallingCode: boolean;
  autoDetect: boolean;
  fromPaste?: boolean;
  locked?: boolean;
  allowed?: string[];
  excluded?: string[];
};

export type PhoneApplyResult = {
  display: string;
  country: CountryCode;
  extension?: string;
  caret: number;
};

const EXTENSION_RE = /(?:;?\s*ext(?:ension)?\.?\s*|;\s*ext\s*=|\s+x)\s*(\d+)\s*$/i;

export function splitPhoneExtension(raw: string): { main: string; extension?: string } {
  const match = EXTENSION_RE.exec(raw);
  if (!match || match.index == null) return { main: raw };
  return { main: raw.slice(0, match.index).trim(), extension: match[1] };
}

function formatDisplay(
  raw: string,
  country: CountryCode,
  format: PhoneInputFormat,
  inlineCallingCode: boolean,
): string {
  const text = raw.trim();
  if (!text) return "";

  if (inlineCallingCode) {
    if (text.startsWith("+")) return new AsYouType().input(text);
    if (text.startsWith("00")) return new AsYouType().input(`+${digitsOnly(text.slice(2))}`);
    const calling = countryCallingCode(country);
    return new AsYouType().input(`+${calling}${digitsOnly(text)}`);
  }

  if (text.startsWith("+") || text.startsWith("00")) {
    const subscriber = nationalDigitsFromInternational(text, country);
    if (format === "national") {
      const parsed = parsePhoneNumberFromString(
        text.startsWith("00") ? `+${digitsOnly(text.slice(2))}` : text,
      );
      if (parsed?.isValid() && parsed.country === country) return parsed.formatNational();
    }
    return format === "national"
      ? new AsYouType(country).input(subscriber)
      : formatSubscriber(subscriber, country);
  }

  if (format === "national") return new AsYouType(country).input(text);
  return formatSubscriber(digitsOnly(text), country);
}

function caretInDisplay(
  raw: string,
  caret: number,
  display: string,
  country: CountryCode,
  inlineCallingCode: boolean,
): number {
  const trimmed = raw.trimStart();
  const international = trimmed.startsWith("+") || trimmed.startsWith("00");
  let significant = digitsBefore(raw, caret);

  if (inlineCallingCode && !international) {
    significant += countryCallingCode(country).length;
  }

  if (!inlineCallingCode && international) {
    const calling = countryCallingCode(country);
    const normalized = trimmed.startsWith("00") ? digitsOnly(trimmed.slice(2)) : digitsOnly(trimmed);
    if (calling && normalized.startsWith(calling)) {
      significant = Math.max(0, significant - calling.length);
    }
  }

  return indexAfterDigits(display, significant);
}

export function applyPhoneInput(
  raw: string,
  caret: number,
  ctx: PhoneApplyContext,
): PhoneApplyResult {
  const split = ctx.fromPaste ? splitPhoneExtension(raw) : { main: raw };
  let country = ctx.country;
  const canSwitch = !ctx.locked && (ctx.autoDetect || ctx.fromPaste);
  if (canSwitch) {
    const detected = unambiguousCountry(split.main);
    if (
      detected &&
      detected !== country &&
      countryAllowed(detected, ctx.allowed, ctx.excluded)
    ) {
      country = detected;
    }
  }

  const display = formatDisplay(split.main, country, ctx.format, ctx.inlineCallingCode);
  return {
    display,
    country,
    extension: split.extension,
    caret: caretInDisplay(split.main, Math.min(caret, split.main.length), display, country, ctx.inlineCallingCode),
  };
}

export function reformatForCountry(
  display: string,
  from: CountryCode,
  to: CountryCode,
  format: PhoneInputFormat,
  inlineCallingCode: boolean,
): string {
  if (!display.trim()) return "";
  if (inlineCallingCode) {
    const parsed = parsePhoneNumberFromString(display, from);
    const subscriber = parsed?.nationalNumber ?? nationalDigitsFromInternational(display, from);
    return new AsYouType().input(`+${countryCallingCode(to)}${subscriber}`);
  }
  const parsed = parsePhoneNumberFromString(display, from);
  const subscriber = parsed?.nationalNumber ?? digitsOnly(display);
  if (format === "national") return new AsYouType(to).input(subscriber);
  return formatSubscriber(subscriber, to);
}

export function buildPhoneValue(
  display: string,
  country: CountryCode,
  extension: string,
  inlineCallingCode: boolean,
): PhoneInputValue {
  const calling = countryCallingCode(country);
  const trimmed = display.trim();
  const parsed =
    !trimmed
      ? undefined
      : inlineCallingCode || trimmed.startsWith("+")
        ? parsePhoneNumberFromString(trimmed)
        : parsePhoneNumberFromString(trimmed, country);

  let e164 = parsed?.number ?? "";
  if (!e164 && trimmed) {
    const typer = inlineCallingCode ? new AsYouType() : new AsYouType(country);
    const source = inlineCallingCode && !trimmed.startsWith("+")
      ? `+${calling}${digitsOnly(trimmed)}`
      : trimmed;
    typer.input(source);
    e164 = typer.getNumberValue() ?? "";
  }

  const isValid = e164 ? isValidPhoneNumber(e164) : false;
  const isPossible = e164 ? isPossiblePhoneNumber(e164) : false;
  const nationalNumber = parsed?.nationalNumber ?? (inlineCallingCode ? digitsOnly(trimmed).replace(new RegExp(`^${calling}`), "") : digitsOnly(trimmed));
  const international = parsed?.formatInternational() ?? (e164.startsWith("+") ? new AsYouType().input(e164) : "");
  const national = parsed?.formatNational() ?? display;

  let length: ValidatePhoneNumberLengthResult | undefined;
  if (trimmed) {
    length = validatePhoneNumberLength(e164 || trimmed, parsed?.country ?? country);
  }

  let status: PhoneFieldStatus = "empty";
  if (!trimmed) status = "empty";
  else if (isValid) status = "valid";
  else if (length === "TOO_SHORT" || !isPossible) status = "incomplete";
  else status = "invalid";

  return {
    country,
    nationalNumber,
    national,
    international,
    e164,
    display,
    dialCode: dialCodeFor(country),
    countryCallingCode: calling,
    extension,
    isValid,
    isPossible,
    status,
  };
}

export function placeholderKind(options: {
  format: PhoneInputFormat;
  inlineCallingCode: boolean;
  showDialCode: boolean;
  placeholderFormat?: PhoneInputFormat;
}): PhonePlaceholderKind {
  const format = options.placeholderFormat ?? options.format;
  if (format === "international") {
    return options.showDialCode && !options.inlineCallingCode ? "subscriber" : "international";
  }
  if (options.showDialCode) return "subscriber";
  return "national";
}
