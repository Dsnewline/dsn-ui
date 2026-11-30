import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@dsnewline/ui";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";

export default async function PricingPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const t = getDictionary(locale);

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-semibold tracking-tight">{t.pricing.title}</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">{t.pricing.subtitle}</p>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="rounded-[var(--radius-lg)] border border-border p-6">
          <h2 className="text-lg font-semibold">{t.pricing.community.name}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{t.pricing.community.price}</p>
          <p className="mt-3 text-sm text-muted-foreground">{t.pricing.community.description}</p>
          <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
            {t.pricing.community.features.map((feature) => (
              <li key={feature}>• {feature}</li>
            ))}
          </ul>
          <Button asChild className="mt-6">
            <Link href={`/${locale}/docs/installation`}>{t.hero.ctaPrimary}</Link>
          </Button>
        </div>
        <div className="rounded-[var(--radius-lg)] border border-border p-6">
          <h2 className="text-lg font-semibold">{t.pricing.pro.name}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{t.pricing.pro.price}</p>
          <p className="mt-3 text-sm text-muted-foreground">{t.pricing.pro.description}</p>
          <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
            {t.pricing.pro.features.map((feature) => (
              <li key={feature}>• {feature}</li>
            ))}
          </ul>
          <Button className="mt-6" variant="outline" disabled>
            {t.pricing.pro.cta}
          </Button>
          <p className="mt-3 text-xs text-muted-foreground">
            Payments and licensing are intentionally not implemented in v0.1.0.
          </p>
        </div>
      </div>
    </div>
  );
}
