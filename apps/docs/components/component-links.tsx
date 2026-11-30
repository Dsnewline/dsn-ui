import { ExternalLink, Github } from "@dsnewline/icons";
import { Button } from "@dsnewline/ui";
import type { Locale } from "@/lib/i18n";

export function ComponentLinks({
  locale,
  name,
}: {
  locale: Locale;
  name: string;
}) {
  const story = name
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");
  const github = `https://github.com/Dsnewline/dsn-ui/blob/main/packages/ui/src/components/${name}.tsx`;
  const storybook = `http://localhost:6006/?path=/docs/general-${name}--docs`;

  return (
    <div className="my-4 flex flex-wrap gap-2">
      <Button asChild variant="outline" size="sm">
        <a href={github} target="_blank" rel="noreferrer">
          <Github className="size-3.5" />
          {locale === "ru" ? "Исходный код" : "Source"}
          <ExternalLink className="size-3.5" />
        </a>
      </Button>
      <Button asChild variant="outline" size="sm">
        <a href={storybook} target="_blank" rel="noreferrer">
          Storybook
          <ExternalLink className="size-3.5" />
        </a>
      </Button>
      <span className="sr-only">{story}</span>
    </div>
  );
}
