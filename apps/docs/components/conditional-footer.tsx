"use client";

import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/i18n";
import { SiteFooter } from "./site-footer";

export function ConditionalFooter({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  if (pathname.includes("/docs")) return null;
  return <SiteFooter locale={locale} />;
}
