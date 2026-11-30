"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  DSN_UI_VERSION,
  VERSION_QUERY,
  VERSION_STORAGE_KEY,
  buildVersionHref,
  isSelectableDocsVersion,
  readStoredDocsVersion,
  resolveDocsVersion,
  type SelectableDocsVersion,
} from "./version";
import { getFallbackDocsHref, isDocSlugAvailable } from "./docs";
import type { Locale } from "./i18n";

function slugFromDocsPath(pathname: string, locale: string) {
  const prefix = `/${locale}/docs/`;
  if (!pathname.startsWith(prefix)) return null;
  return pathname.slice(prefix.length) || null;
}

/** Read-only: active docs version from `?v=` (defaults to current package docs version). */
export function useResolvedDocsVersion(): SelectableDocsVersion {
  const searchParams = useSearchParams();
  return useMemo(
    () => resolveDocsVersion(searchParams.get(VERSION_QUERY)),
    [searchParams],
  );
}

/**
 * Version switcher state: resolve, persist, hydrate URL from localStorage,
 * and redirect when the current docs page is missing in the target version.
 */
export function useDocsVersion(locale: Locale) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const queryVersion = searchParams.get(VERSION_QUERY);
  const paramsKey = searchParams.toString();
  const version = useResolvedDocsVersion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    const onDocs = pathname.includes(`/${locale}/docs`);

    if (isSelectableDocsVersion(queryVersion)) {
      try {
        window.localStorage.setItem(VERSION_STORAGE_KEY, queryVersion);
      } catch {
        /* ignore */
      }
      if (onDocs) {
        const slug = slugFromDocsPath(pathname, locale);
        if (slug && !isDocSlugAvailable(slug, queryVersion)) {
          router.replace(getFallbackDocsHref(locale, queryVersion));
        }
      }
      return;
    }

    const stored = readStoredDocsVersion();
    if (stored !== DSN_UI_VERSION) {
      if (onDocs) {
        const slug = slugFromDocsPath(pathname, locale);
        if (slug && !isDocSlugAvailable(slug, stored)) {
          router.replace(getFallbackDocsHref(locale, stored));
          return;
        }
      }
      const params = new URLSearchParams(paramsKey);
      router.replace(buildVersionHref(pathname, params, stored));
      return;
    }

    if (onDocs) {
      const slug = slugFromDocsPath(pathname, locale);
      if (slug && !isDocSlugAvailable(slug, version)) {
        router.replace(getFallbackDocsHref(locale, version));
      }
    }
    // Once per path/query identity — avoid replace loops.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, paramsKey, locale]);

  const setVersion = (next: string) => {
    if (!isSelectableDocsVersion(next) || next === version) return;
    try {
      window.localStorage.setItem(VERSION_STORAGE_KEY, next);
    } catch {
      /* ignore */
    }

    const slug = slugFromDocsPath(pathname, locale);
    if (slug && !isDocSlugAvailable(slug, next)) {
      router.push(getFallbackDocsHref(locale, next));
      return;
    }
    router.push(buildVersionHref(pathname, searchParams, next));
  };

  return {
    version,
    setVersion,
    mounted,
    displayVersion: mounted ? version : DSN_UI_VERSION,
  };
}
