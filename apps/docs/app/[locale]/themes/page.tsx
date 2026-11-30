import { notFound } from "next/navigation";
import { themes } from "@dsnewline/themes";
import { isLocale, type Locale } from "@/lib/i18n";
import { CodeBlock } from "@/components/code-block";

export default async function ThemesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-semibold tracking-tight">
        {locale === "ru" ? "Темы" : "Themes"}
      </h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">
        {locale === "ru"
          ? "Пресеты тем и семантические токены. Переопределяйте CSS-переменные под бренд."
          : "Theme presets and semantic tokens. Override CSS variables to match your brand."}
      </p>
      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {themes.map((theme) => (
          <div key={theme.id} className="rounded-[var(--radius-lg)] border border-border p-5">
            <h2 className="font-medium">{theme.label}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{theme.description}</p>
          </div>
        ))}
      </div>
      <div className="mt-10">
        <CodeBlock
          language="css"
          code={`:root {
  --primary: oklch(0.22 0.014 250);
  --background: oklch(0.995 0.002 250);
}

.dark {
  --primary: oklch(0.95 0.004 250);
  --background: oklch(0.145 0.01 250);
}`}
        />
      </div>
    </div>
  );
}
