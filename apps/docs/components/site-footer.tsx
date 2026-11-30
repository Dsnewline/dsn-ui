import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/i18n";
import { Logo } from "./logo";

export function SiteFooter({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-1">
          <Logo />
          <p className="mt-3 max-w-xs text-sm text-muted-foreground">
            Beautiful components. Powerful design system. Built for developers.
          </p>
        </div>
        <div>
          <h3 className="mb-3 text-sm font-medium">{t.footer.product}</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>
              <Link href={`/${locale}/docs/introduction`} className="hover:text-foreground">
                {t.nav.docs}
              </Link>
            </li>
            <li>
              <Link href={`/${locale}/docs/components/button`} className="hover:text-foreground">
                {t.nav.components}
              </Link>
            </li>
            <li>
              <Link href={`/${locale}/playground`} className="hover:text-foreground">
                {t.nav.playground}
              </Link>
            </li>
            <li>
              <Link href={`/${locale}/pricing`} className="hover:text-foreground">
                {t.nav.pricing}
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="mb-3 text-sm font-medium">{t.footer.resources}</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>
              <Link href={`/${locale}/docs/cli`} className="hover:text-foreground">
                CLI
              </Link>
            </li>
            <li>
              <Link href={`/${locale}/docs/theming`} className="hover:text-foreground">
                {t.nav.themes}
              </Link>
            </li>
            <li>
              <Link href={`/${locale}/docs/changelog`} className="hover:text-foreground">
                Changelog
              </Link>
            </li>
            <li>
              <a
                href="https://github.com/Dsnewline/dsn-ui"
                target="_blank"
                rel="noreferrer"
                className="hover:text-foreground"
              >
                GitHub
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="mb-3 text-sm font-medium">{t.footer.company}</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>
              <a href="https://dsnewline.ru" target="_blank" rel="noreferrer" className="hover:text-foreground">
                DSNewLine
              </a>
            </li>
            <li>
              <a href="https://ui.dsnewline.ru" target="_blank" rel="noreferrer" className="hover:text-foreground">
                ui.dsnewline.ru
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border px-4 py-5 text-center text-xs text-muted-foreground sm:px-6">
        © DSNewLine. {t.footer.rights}
      </div>
    </footer>
  );
}
