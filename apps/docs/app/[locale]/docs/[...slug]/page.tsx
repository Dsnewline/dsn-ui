import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";
import { DocsPager } from "@/components/docs-pager";
import { TableOfContents } from "@/components/toc";
import { getDocPage } from "@/content/docs-content";
import { flattenDocs, flattenNavigableDocs, getDocTitle } from "@/lib/docs";
import { isLocale, locales, type Locale } from "@/lib/i18n";

type PageProps = {
  params: Promise<{ locale: string; slug: string[] }>;
};

export function generateStaticParams() {
  const slugs = flattenNavigableDocs().map((item) => item.slug);
  return locales.flatMap((locale) =>
    slugs.map((slug) => ({ locale, slug: slug.split("/") })),
  );
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) return {};
  const locale = raw as Locale;
  const joined = slug.join("/");
  if (joined === "components") {
    return { title: getDocTitle("components/button", locale) };
  }
  const page = getDocPage(joined, locale);
  return {
    title: page?.title ?? getDocTitle(joined, locale),
    description: page?.description,
  };
}

export default async function DocPage({ params }: PageProps) {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const joined = Array.isArray(slug) ? slug.join("/") : String(slug ?? "");

  if (joined === "components") {
    redirect(`/${locale}/docs/components/button`);
  }

  const navItem = flattenDocs().find((item) => item.slug === joined);
  if (navItem?.soon) notFound();

  const page = getDocPage(joined, locale);
  if (!page) notFound();

  const crumbs = [
    { href: `/${locale}/docs`, label: "Docs" },
    ...slug.map((part, index) => ({
      href: `/${locale}/docs/${slug.slice(0, index + 1).join("/")}`,
      label: part,
    })),
  ];

  return (
    <div className="flex gap-6">
      <article className="min-w-0 flex-1">
        <nav
          aria-label="Breadcrumb"
          className="mb-3 flex flex-wrap items-center gap-1 text-[12px] text-muted-foreground"
        >
          {crumbs.map((crumb, index) => (
            <span key={`${crumb.href}-${index}`} className="inline-flex items-center gap-1">
              {index > 0 ? <span>/</span> : null}
              <Link href={crumb.href} className="capitalize hover:text-foreground">
                {crumb.label}
              </Link>
            </span>
          ))}
        </nav>
        {page.content}
        <Suspense fallback={null}>
          <DocsPager locale={locale} slug={joined} />
        </Suspense>
      </article>
      <div className="hidden w-[180px] shrink-0 xl:block">
        <TableOfContents locale={locale} items={page.toc} />
      </div>
    </div>
  );
}
