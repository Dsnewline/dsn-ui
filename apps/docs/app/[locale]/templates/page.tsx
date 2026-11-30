import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n";

export default async function TemplatesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-semibold tracking-tight">
        {locale === "ru" ? "Шаблоны" : "Templates"}
      </h1>
      <p className="mt-3 text-muted-foreground">
        {locale === "ru"
          ? "Премиум-шаблоны и kit-пакеты появятся в DSN UI Pro. В Community v0.1.0 шаблоны ещё не включены."
          : "Premium templates and kit packages will ship with DSN UI Pro. Community v0.1.0 does not include unfinished templates."}
      </p>
    </div>
  );
}
