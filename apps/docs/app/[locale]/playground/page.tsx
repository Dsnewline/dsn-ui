import { notFound } from "next/navigation";
import { Playground } from "@/components/playground";
import { isLocale, type Locale } from "@/lib/i18n";

export default async function PlaygroundPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-semibold tracking-tight">
        {locale === "ru" ? "Песочница" : "Playground"}
      </h1>
      <p className="mt-3 mb-8 max-w-2xl text-muted-foreground">
        {locale === "ru"
          ? "Меняйте свойства, тему и цвета — получайте готовый React-код и CSS-токены."
          : "Change props, theme, and colors — get ready React code and CSS tokens."}
      </p>
      <Playground locale={locale} />
    </div>
  );
}
