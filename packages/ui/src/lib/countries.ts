import { FLAG_CODES, isFlagCode } from "@dsnewline/flags";
import { getCountryCallingCode, type CountryCode } from "libphonenumber-js";

export type CountryOption = {
  code: string;
  name: string;
  dialCode: string;
  searchText: string;
};

const displayNamesCache = new Map<string, Intl.DisplayNames>();

function getDisplayNames(locale: string) {
  const key = locale || "en";
  let names = displayNamesCache.get(key);
  if (!names) {
    try {
      names = new Intl.DisplayNames([key], { type: "region" });
    } catch {
      names = new Intl.DisplayNames(["en"], { type: "region" });
    }
    displayNamesCache.set(key, names);
  }
  return names;
}

function regionName(code: string, locale: string) {
  const upper = code.toUpperCase();
  try {
    return getDisplayNames(locale).of(upper) ?? getDisplayNames("en").of(upper) ?? upper;
  } catch {
    return upper;
  }
}

function dialCodeFor(code: string): string | null {
  try {
    return `+${getCountryCallingCode(code.toUpperCase() as CountryCode)}`;
  } catch {
    return null;
  }
}

export function buildCountryOptions(locale = "en"): CountryOption[] {
  const options: CountryOption[] = [];
  for (const code of FLAG_CODES) {
    if (!isFlagCode(code)) continue;
    const dialCode = dialCodeFor(code);
    if (!dialCode) continue;
    const name = regionName(code, locale);
    const nameEn = regionName(code, "en");
    const nameRu = regionName(code, "ru");
    options.push({
      code,
      name,
      dialCode,
      searchText: `${name} ${nameEn} ${nameRu} ${code} ${dialCode}`.toLowerCase(),
    });
  }
  return options.sort((a, b) => a.name.localeCompare(b.name, locale));
}

export function filterCountries(
  options: CountryOption[],
  query: string,
  priority: string[] = [],
  exclude: string[] = [],
  allowed: string[] = [],
) {
  const excluded = new Set(exclude.map((c) => c.toUpperCase()));
  const allow = new Set(allowed.map((c) => c.toUpperCase()).filter(Boolean));
  const q = query.trim().toLowerCase();
  let list = options.filter((item) => {
    if (excluded.has(item.code)) return false;
    if (allow.size > 0 && !allow.has(item.code)) return false;
    return true;
  });
  if (q) {
    list = list.filter((item) => item.searchText.includes(q));
  }
  if (!priority.length) return list;
  const rank = new Map(priority.map((code, index) => [code.toUpperCase(), index]));
  return [...list].sort((a, b) => {
    const pa = rank.has(a.code) ? (rank.get(a.code) as number) : Number.POSITIVE_INFINITY;
    const pb = rank.has(b.code) ? (rank.get(b.code) as number) : Number.POSITIVE_INFINITY;
    if (pa !== pb) return pa - pb;
    return a.name.localeCompare(b.name);
  });
}
