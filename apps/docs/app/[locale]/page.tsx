import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Boxes, Check, Palette, Shield, Terminal } from "@dsnewline/icons";
import { Badge, Button, Separator } from "@dsnewline/ui";
import { InstallCommand } from "@/components/install-command";
import { LandingShowcase } from "@/components/landing-showcase";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const t = getDictionary(locale);
  const ru = locale === "ru";
  const featureIcons = [Shield, Palette, Terminal, Boxes];

  return (
    <div>
      <section className="relative min-h-[min(88vh,820px)] overflow-hidden">
        <Image
          src="/images/landing-hero-ui.jpg"
          alt={
            ru
              ? "Готовый product UI на мониторе — пример интерфейса на DSN UI"
              : "Finished product UI on a monitor — DSN UI interface example"
          }
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_35%]"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(180deg,color-mix(in_oklch,var(--background)_72%,transparent)_0%,color-mix(in_oklch,var(--background)_55%,transparent)_42%,var(--background)_100%)]"
        />
        <div className="relative mx-auto flex min-h-[min(88vh,820px)] max-w-5xl flex-col justify-end px-4 pb-14 pt-28 sm:px-6 sm:pb-20 sm:pt-32">
          <p className="mb-3 text-[11px] font-semibold tracking-[0.22em] text-muted-foreground uppercase">
            DSN UI
          </p>
          <h1 className="max-w-3xl text-4xl font-semibold tracking-[-0.045em] text-balance text-foreground sm:text-5xl lg:text-[3.4rem] lg:leading-[1.05]">
            {t.hero.title}
          </h1>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted-foreground sm:text-base">
            {t.hero.subtitle}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button asChild size="lg" after={<ArrowRight />}>
              <Link href={`/${locale}/docs/introduction`}>{t.hero.ctaPrimary}</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href={`/${locale}/docs/components/button`}>{t.hero.ctaSecondary}</Link>
            </Button>
          </div>
          <div className="mt-6 max-w-md">
            <InstallCommand label={t.hero.installLabel} />
          </div>
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-16">
          <div className="mx-auto mb-8 max-w-2xl text-center">
            <h2 className="text-2xl font-semibold tracking-tight">{t.showcase.title}</h2>
            <p className="mt-2 text-muted-foreground">{t.showcase.subtitle}</p>
          </div>
          <LandingShowcase locale={locale} />
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-16">
          <h2 className="text-center text-2xl font-semibold tracking-tight">{t.features.title}</h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {t.features.items.map((item, index) => {
              const Icon = featureIcons[index] ?? Boxes;
              return (
                <div key={item.title}>
                  <Icon className="mb-3 size-4 text-foreground" />
                  <h3 className="text-sm font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-16">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <h2 className="text-2xl font-semibold tracking-tight">{t.pricing.title}</h2>
            <p className="mt-2 text-muted-foreground">{t.pricing.subtitle}</p>
          </div>
          <div className="mx-auto grid max-w-3xl gap-10 md:grid-cols-2">
            <div>
              <div className="mb-3 flex items-center gap-2">
                <h3 className="text-lg font-semibold">{t.pricing.community.name}</h3>
                <Badge variant="secondary" appearance="soft" size="sm">
                  {t.pricing.community.price}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">{t.pricing.community.description}</p>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                {t.pricing.community.features.map((feature) => (
                  <li key={feature} className="flex gap-2">
                    <Check className="mt-0.5 size-3.5 shrink-0 text-foreground" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Button asChild variant="outline" className="mt-6">
                <Link href={`/${locale}/docs/installation`}>{t.hero.ctaPrimary}</Link>
              </Button>
            </div>
            <div>
              <div className="mb-3 flex items-center gap-2">
                <h3 className="text-lg font-semibold">{t.pricing.pro.name}</h3>
                <Badge variant="warning" appearance="soft" size="sm">
                  {ru ? "Скоро" : "Soon"}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">{t.pricing.pro.description}</p>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                {t.pricing.pro.features.map((feature) => (
                  <li key={feature} className="flex gap-2">
                    <Check className="mt-0.5 size-3.5 shrink-0 text-foreground" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Button asChild className="mt-6" after={<ArrowRight />}>
                <Link href={`/${locale}/pricing`}>{t.pricing.pro.cta}</Link>
              </Button>
            </div>
          </div>
          <Separator className="mt-14" />
        </div>
      </section>
    </div>
  );
}
