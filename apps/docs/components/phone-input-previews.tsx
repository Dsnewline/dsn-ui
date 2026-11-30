"use client";

import type { ReactNode } from "react";
import { PhoneInput } from "@dsnewline/ui";
import type { Locale } from "@/lib/i18n";

type PreviewMap = Record<string, { preview?: ReactNode; code?: string }>;

function frame(node: ReactNode) {
  return <div className="w-full max-w-md">{node}</div>;
}

export function getPhoneInputPreviews(locale: Locale): PreviewMap {
  const ru = locale === "ru";
  const loc = ru ? "ru" : "en";

  return {
    preview: {
      preview: frame(
        <PhoneInput defaultCountry="RU" locale={loc} label={ru ? "Телефон" : "Phone"} priorityCountries={["RU", "KZ", "BY"]} />,
      ),
      code: `<PhoneInput
  defaultCountry="RU"
  locale="${loc}"
  label="${ru ? "Телефон" : "Phone"}"
  priorityCountries={["RU", "KZ", "BY"]}
/>`,
    },
    default: {
      preview: frame(<PhoneInput layout="default" defaultCountry="RU" locale={loc} />),
      code: `<PhoneInput layout="default" defaultCountry="RU" locale="${loc}" />`,
    },
    compact: {
      preview: frame(<PhoneInput layout="compact" defaultCountry="RU" locale={loc} />),
      code: `<PhoneInput layout="compact" defaultCountry="RU" />`,
    },
    minimal: {
      preview: frame(<PhoneInput layout="minimal" defaultCountry="DE" format="international" />),
      code: `<PhoneInput layout="minimal" defaultCountry="DE" format="international" />`,
    },
    separated: {
      preview: frame(<PhoneInput layout="separated" defaultCountry="US" locale={loc} />),
      code: `<PhoneInput layout="separated" defaultCountry="US" />`,
    },
    floating: {
      preview: frame(
        <PhoneInput variant="floating" label={ru ? "Телефон" : "Phone"} defaultCountry="RU" locale={loc} />,
      ),
      code: `<PhoneInput variant="floating" label="Phone" defaultCountry="RU" />`,
    },
    international: {
      preview: frame(
        <PhoneInput format="international" showDialCode={false} defaultCountry="GB" locale={loc} />,
      ),
      code: `<PhoneInput format="international" showDialCode={false} defaultCountry="GB" />`,
    },
    national: {
      preview: frame(
        <PhoneInput format="national" showDialCode={false} defaultCountry="RU" locale={loc} />,
      ),
      code: `<PhoneInput format="national" showDialCode={false} defaultCountry="RU" />`,
    },
    fixed: {
      preview: frame(<PhoneInput fixedCountry="FR" locale={loc} />),
      code: `<PhoneInput fixedCountry="FR" />`,
    },
    auto: {
      preview: frame(
        <PhoneInput
          autoDetectCountry
          format="international"
          showDialCode={false}
          defaultCountry="US"
          placeholder={ru ? "Вставьте +7… или +1…" : "Paste +7… or +1…"}
        />,
      ),
      code: `<PhoneInput
  autoDetectCountry
  format="international"
  showDialCode={false}
  defaultCountry="US"
/>`,
    },
    validated: {
      preview: frame(
        <PhoneInput
          defaultCountry="RU"
          locale={loc}
          showValidation
          validationMode="blur"
          label={ru ? "Мобильный" : "Mobile"}
          helperText={
            ru
              ? "Проверяется формат, не факт существования номера."
              : "Checks the format, not whether the number exists."
          }
        />,
      ),
      code: `<PhoneInput
  defaultCountry="RU"
  showValidation
  validationMode="blur"
  label="Mobile"
/>`,
    },
    extension: {
      preview: frame(<PhoneInput defaultCountry="US" showExtension locale={loc} />),
      code: `<PhoneInput defaultCountry="US" showExtension />`,
    },
    clearable: {
      preview: frame(<PhoneInput defaultCountry="RU" clearable defaultValue="9161234567" locale={loc} />),
      code: `<PhoneInput defaultCountry="RU" clearable />`,
    },
    placeholders: {
      preview: (
        <div className="grid w-full max-w-md gap-3">
          <PhoneInput defaultCountry="RU" locale={loc} placeholderMode="example" />
          <PhoneInput defaultCountry="DE" placeholderMode="example" />
          <PhoneInput defaultCountry="JP" placeholderMode="example" placeholderFormat="national" showDialCode={false} format="national" />
        </div>
      ),
      code: `<PhoneInput defaultCountry="RU" placeholderMode="example" />
<PhoneInput defaultCountry="DE" placeholderMode="example" />
<PhoneInput
  defaultCountry="JP"
  format="national"
  showDialCode={false}
  placeholderFormat="national"
/>`,
    },
    sizes: {
      preview: (
        <div className="grid w-full max-w-md gap-3">
          {(["xs", "sm", "md", "lg"] as const).map((size) => (
            <PhoneInput key={size} size={size} layout="compact" defaultCountry="RU" locale={loc} />
          ))}
        </div>
      ),
      code: `<PhoneInput size="xs" layout="compact" defaultCountry="RU" />
<PhoneInput size="sm" />
<PhoneInput size="md" />
<PhoneInput size="lg" />`,
    },
  };
}
