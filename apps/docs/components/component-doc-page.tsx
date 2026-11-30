"use client";

import { ComponentPreview } from "@/components/component-preview";
import { ComponentLinks } from "@/components/component-links";
import { ButtonPlayground } from "@/components/component-playground";
import { LabelPlayground } from "@/components/label-playground";
import { PhoneInputPlayground } from "@/components/phone-input-playground";
import { TextareaPlayground } from "@/components/textarea-playground";
import { InputOtpPlayground } from "@/components/input-otp-playground";
import { InstallTabs } from "@/components/install-tabs";
import { CodeBlock } from "@/components/code-block";
import { PropsTable } from "@/components/props-table";
import { componentDemos } from "@/components/component-demos";
import { getSectionPreviews } from "@/components/component-section-previews";
import { componentMeta } from "@/lib/component-meta";
import { componentDocExtras } from "@/lib/component-doc-extras";
import { pickLocalized, type Locale } from "@/lib/i18n";

export function ComponentDocPage({ name, locale }: { name: string; locale: Locale }) {
  const meta = componentMeta[name];
  const Demo = componentDemos[name];
  const extras = componentDocExtras[name];
  const previews = getSectionPreviews(name, locale);
  const ru = locale === "ru";

  if (!Demo && !meta) {
    return (
      <div className="prose-dsn">
        <h1>{name}</h1>
        <p className="text-muted-foreground">
          {ru ? "Компонент не найден." : "Component not found."}
        </p>
      </div>
    );
  }

  const title = meta?.name ?? name;
  const description =
    (ru ? meta?.description.ru : meta?.description.en) ??
    (ru ? `Документация компонента ${title}.` : `${title} component documentation.`);
  const code = meta?.importCode ?? `import { ${title} } from "@dsnewline/ui";`;
  const sections = extras?.sections ?? [
    { id: "preview", title: { en: "Preview", ru: "Превью" } },
    { id: "install", title: { en: "Installation", ru: "Установка" } },
    { id: "usage", title: { en: "Usage", ru: "Использование" } },
    { id: "api", title: { en: "API", ru: "API" } },
    { id: "a11y", title: { en: "Accessibility", ru: "Доступность" } },
  ];

  return (
    <div className="prose-dsn">
      <h1>{title}</h1>
      <p>{description}</p>
      <ComponentLinks locale={locale} name={name} />

      {sections.map((section) => {
        const id = section.id;
        const heading = pickLocalized(section.title, locale);
        const sectionDesc = section.description
          ? pickLocalized(section.description, locale)
          : null;
        const preview = previews[id];

        if (id === "playground") {
          return (
            <section key={id}>
              <h2 id={id}>{heading}</h2>
              {name === "button" ? <ButtonPlayground locale={locale} /> : null}
              {name === "label" ? <LabelPlayground locale={locale} /> : null}
              {name === "phone-input" ? <PhoneInputPlayground locale={locale} /> : null}
              {name === "textarea" ? <TextareaPlayground locale={locale} /> : null}
              {name === "input-otp" ? <InputOtpPlayground locale={locale} /> : null}
            </section>
          );
        }

        if (id === "install") {
          return (
            <section key={id}>
              <h2 id={id}>{heading}</h2>
              <CodeBlock
                language="bash"
                code={meta?.install ?? `npx dsn-ui@latest add ${name}`}
              />
              <InstallTabs locale={locale} />
            </section>
          );
        }

        if (id === "usage") {
          return (
            <section key={id}>
              <h2 id={id}>{heading}</h2>
              <CodeBlock code={code} />
            </section>
          );
        }

        if (id === "api") {
          return meta?.props?.length ? (
            <section key={id}>
              <h2 id={id}>{heading}</h2>
              <PropsTable rows={meta.props} locale={locale} />
            </section>
          ) : null;
        }

        if (id === "a11y") {
          const items =
            extras?.a11y?.map((item) => pickLocalized(item, locale)) ??
            (ru
              ? ["Фокус клавиатуры виден через --ring", "disabled / loading отдают aria-атрибуты"]
              : [
                  "Keyboard focus is visible via --ring",
                  "Disabled and loading states expose aria attributes where applicable",
                ]);
          return (
            <section key={id}>
              <h2 id={id}>{heading}</h2>
              <ul>
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          );
        }

        if (id === "motion") {
          const items = extras?.motion?.map((item) => pickLocalized(item, locale)) ?? [];
          return (
            <section key={id}>
              <h2 id={id}>{heading}</h2>
              {sectionDesc ? <p>{sectionDesc}</p> : null}
              {items.length ? (
                <ul>
                  {items.map((item) => (
                    <li key={item}>
                      <code>{item}</code>
                    </li>
                  ))}
                </ul>
              ) : null}
              {preview?.preview ? (
                <ComponentPreview
                  locale={locale}
                  preview={preview.preview}
                  code={preview.code ?? code}
                />
              ) : null}
            </section>
          );
        }

        // Generic content section (variants, sizes, icons, states, preview, anatomy…)
        return (
          <section key={id}>
            <h2 id={id}>{heading}</h2>
            {sectionDesc ? <p>{sectionDesc}</p> : null}
            {"items" in section && section.items?.length ? (
              <ul>
                {section.items.map((item) => (
                  <li key={item.code ?? pickLocalized(item.text, locale)}>
                    {item.code ? <code>{item.code}</code> : null}
                    {item.code ? " — " : null}
                    {pickLocalized(item.text, locale)}
                  </li>
                ))}
              </ul>
            ) : null}
            {preview?.preview || (id === "preview" && Demo) ? (
              <ComponentPreview
                locale={locale}
                preview={preview?.preview ?? (Demo ? <Demo /> : null)}
                code={preview?.code ?? code}
              />
            ) : null}
          </section>
        );
      })}
    </div>
  );
}
