export type LocaleText = {
  en: string;
  ru: string;
};

export type Availability = "community" | "pro";

export type PropSpec = {
  name: string;
  type: string;
  default?: string;
  description: LocaleText;
  allowedValues?: string[];
};

export type VariantSpec = {
  name: string;
  values: string[];
};

export type StateSpec = {
  name: string;
  description?: LocaleText;
};

export type ExampleSpec = {
  title: LocaleText;
  code: string;
};

export type ComponentRecord = {
  name: string;
  title: string;
  description: LocaleText;
  category: string;
  keywords: string[];
  exports: string[];
  types: string[];
  props: PropSpec[];
  variants: VariantSpec[];
  sizes: string[];
  states: StateSpec[];
  animations: LocaleText[];
  dependencies: string[];
  registryDependencies: string[];
  install: {
    npm: string;
    pnpm: string;
    yarn: string;
    bun: string;
    cli: string | null;
  };
  styles: string;
  examples: ExampleSpec[];
  accessibility: LocaleText[];
  acceptsNativeProps: boolean;
  version: string;
  availability: Availability;
  docs: LocaleText;
};

export type TokenVariable = {
  name: string;
  light?: string;
  dark?: string;
};

export type TokenCatalog = {
  cssVariables: TokenVariable[];
  breakpoints: Record<string, string>;
  radius: Record<string, string>;
  spacing: Record<string, string>;
  zIndex: Record<string, number>;
  motion: {
    duration: Record<string, string>;
    easing: Record<string, string>;
  };
  importCss: string[];
};

export type ThemeRecord = {
  id: string;
  label: string;
  description: string;
  cssVars: {
    light: Record<string, string>;
    dark: Record<string, string>;
  };
};

export type DocEntry = {
  id: string;
  kind: "guide" | "component" | "token" | "theme";
  title: LocaleText;
  text: LocaleText;
  url: LocaleText;
};

export type MigrationGuide = {
  id: string;
  to: string;
  title: LocaleText;
  summary: LocaleText;
};

export type ComponentRegistry = {
  name: string;
  version: string;
  homepage: string;
  mcp: {
    stdioCommand: string;
    httpPath: string;
    plannedHost: string;
  };
  packageName: string;
  importFrom: string;
  peerDependencies: Record<string, string>;
  components: ComponentRecord[];
  tokens: TokenCatalog;
  themes: ThemeRecord[];
  docs: DocEntry[];
  migrations: MigrationGuide[];
};

export type Access = {
  availability: Availability;
  pro: boolean;
};
