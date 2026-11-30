import { notFound } from "next/navigation";
import { DocsSidebar } from "@/components/docs-sidebar";
import { isLocale, type Locale } from "@/lib/i18n";

export default async function DocsLayout({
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
    <div className="flex h-full min-h-0 gap-3">
      <DocsSidebar locale={locale} />
      <div className="dsn-panel min-h-0 min-w-0 flex-1 rounded-[var(--docs-shell-radius)] border border-border bg-[var(--docs-surface)] shadow-[var(--shadow-xs)]">
        <div data-docs-scroll className="dsn-scroll h-full overflow-y-auto">
          <div className="px-4 py-5 lg:px-8 lg:py-7">{children}</div>
        </div>
      </div>
    </div>
  );
}
