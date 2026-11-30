export const DSN_UI_VERSION = "0.1.1";

export const VERSION_QUERY = "v";
export const VERSION_STORAGE_KEY = "dsn-ui-docs-version";

export type DocsVersionId = "0.1.0" | "0.1.1" | "next";

export type DocsVersionOption = {
  version: DocsVersionId;
  label: string;
  disabled?: boolean;
};

/** Released / selectable docs versions. */
export const DOCS_VERSIONS: DocsVersionOption[] = [
  { version: "0.1.1", label: "v0.1.1" },
  { version: "0.1.0", label: "v0.1.0" },
  { version: "next", label: "next", disabled: true },
];

export const SELECTABLE_DOCS_VERSIONS = DOCS_VERSIONS.filter((item) => !item.disabled).map(
  (item) => item.version,
) as Exclude<DocsVersionId, "next">[];

export type SelectableDocsVersion = (typeof SELECTABLE_DOCS_VERSIONS)[number];

export function isSelectableDocsVersion(value: string | null | undefined): value is SelectableDocsVersion {
  return Boolean(value && SELECTABLE_DOCS_VERSIONS.includes(value as SelectableDocsVersion));
}

/** Semver-ish compare for our docs versions (x.y.z only). */
export function compareDocsVersions(a: string, b: string): number {
  const pa = a.split(".").map((part) => Number.parseInt(part, 10) || 0);
  const pb = b.split(".").map((part) => Number.parseInt(part, 10) || 0);
  const len = Math.max(pa.length, pb.length);
  for (let i = 0; i < len; i += 1) {
    const da = pa[i] ?? 0;
    const db = pb[i] ?? 0;
    if (da !== db) return da < db ? -1 : 1;
  }
  return 0;
}

export function isVersionAtLeast(current: string, minimum: string) {
  return compareDocsVersions(current, minimum) >= 0;
}

export function isVersionBefore(current: string, other: string) {
  return compareDocsVersions(current, other) < 0;
}

export type DocVersionMeta = {
  /** First release that includes this entry. */
  since?: string;
  /** Last meaningful docs/API refresh for this entry. */
  updatedIn?: string;
  /** Hidden starting from this release. */
  deprecatedIn?: string;
};

export type DocAvailabilityBadge = "new" | "updated" | "deprecated";

export function isDocAvailableInVersion(meta: DocVersionMeta | undefined, version: string) {
  const since = meta?.since ?? "0.1.0";
  if (!isVersionAtLeast(version, since)) return false;
  if (meta?.deprecatedIn && isVersionAtLeast(version, meta.deprecatedIn)) return false;
  return true;
}

function oldestSelectableDocsVersion() {
  return SELECTABLE_DOCS_VERSIONS.reduce((oldest, current) =>
    compareDocsVersions(current, oldest) < 0 ? current : oldest,
  );
}

export function getDocAvailabilityBadge(
  meta: DocVersionMeta | undefined,
  version: string,
): DocAvailabilityBadge | null {
  if (!isDocAvailableInVersion(meta, version)) return null;
  if (meta?.deprecatedIn && meta.deprecatedIn === version) return "deprecated";
  // Baseline release: every entry is "new" — skip badges to avoid noise.
  if (meta?.since && meta.since === version && version !== oldestSelectableDocsVersion()) {
    return "new";
  }
  if (meta?.updatedIn && meta.updatedIn === version) return "updated";
  return null;
}

export function docsVersionHref(locale: string, slug: string, version: string) {
  const base = `/${locale}/docs/${slug}`;
  if (version === DSN_UI_VERSION) return base;
  return `${base}?${VERSION_QUERY}=${version}`;
}

export function buildVersionHref(pathname: string, currentParams: URLSearchParams, next: string) {
  const params = new URLSearchParams(currentParams.toString());
  if (next === DSN_UI_VERSION) {
    params.delete(VERSION_QUERY);
  } else {
    params.set(VERSION_QUERY, next);
  }
  const qs = params.toString();
  return qs ? `${pathname}?${qs}` : pathname;
}

export function readStoredDocsVersion(): SelectableDocsVersion {
  if (typeof window === "undefined") return DSN_UI_VERSION as SelectableDocsVersion;
  try {
    const stored = window.localStorage.getItem(VERSION_STORAGE_KEY);
    if (isSelectableDocsVersion(stored)) return stored;
  } catch {
    /* ignore */
  }
  return DSN_UI_VERSION as SelectableDocsVersion;
}

export function resolveDocsVersion(queryVersion: string | null | undefined): SelectableDocsVersion {
  if (isSelectableDocsVersion(queryVersion)) return queryVersion;
  return DSN_UI_VERSION as SelectableDocsVersion;
}
