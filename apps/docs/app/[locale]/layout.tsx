import { notFound } from "next/navigation";
import { ThemeProvider } from "@/components/theme-provider";
import { AppShell } from "@/components/app-shell";
import {
  BlockingLoadingProvider,
  FlagsProvider,
  MotionProvider,
  Toaster,
  TooltipProvider,
} from "@dsnewline/ui";

import { isLocale, locales, type Locale } from "@/lib/i18n";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;

  return (
    <ThemeProvider>
      <MotionProvider>
        <FlagsProvider assetBase="/flags">
          <TooltipProvider delayDuration={200}>
            <BlockingLoadingProvider>
              <AppShell locale={locale}>{children}</AppShell>
              <Toaster position="bottom-right" richColors={false} />
            </BlockingLoadingProvider>
          </TooltipProvider>
        </FlagsProvider>
      </MotionProvider>
    </ThemeProvider>
  );
}
