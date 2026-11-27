import { normalizeFlagCode } from "./data/countries";

export type FlagRatio = "4x3" | "1x1";

/**
 * Resolve a local SVG URL for a country flag.
 * Built package keeps SVGs in `dist/assets` next to the bundle.
 */
export function getFlagUrl(country: string, ratio: FlagRatio = "4x3"): string {
  const code = normalizeFlagCode(country);
  try {
    return new URL(`./assets/${ratio}/${code}.svg`, import.meta.url).href;
  } catch {
    return "";
  }
}

/** Package export path helpers for bundlers that resolve package subpaths. */
export function getFlagPackagePath(country: string, ratio: FlagRatio = "4x3"): string {
  const code = normalizeFlagCode(country);
  return `@dsnewline/flags/assets/${ratio}/${code}.svg`;
}
