export type ThemeId = "default" | "slate" | "zinc" | "stone";

export type ThemeDefinition = {
  id: ThemeId;
  label: string;
  description: string;
  cssVars: {
    light: Record<string, string>;
    dark: Record<string, string>;
  };
};

export const themes: ThemeDefinition[] = [
  {
    id: "default",
    label: "Default",
    description: "DSN UI signature neutral monochrome",
    cssVars: {
      light: {},
      dark: {},
    },
  },
  {
    id: "slate",
    label: "Slate",
    description: "Cool blue-gray neutrals",
    cssVars: {
      light: {
        "--primary": "oklch(0.3 0.03 250)",
        "--ring": "oklch(0.5 0.04 250)",
      },
      dark: {
        "--primary": "oklch(0.92 0.01 250)",
        "--ring": "oklch(0.65 0.04 250)",
      },
    },
  },
  {
    id: "zinc",
    label: "Zinc",
    description: "Pure cool gray",
    cssVars: {
      light: {
        "--primary": "oklch(0.25 0.005 280)",
        "--ring": "oklch(0.48 0.01 280)",
      },
      dark: {
        "--primary": "oklch(0.94 0.005 280)",
        "--ring": "oklch(0.68 0.01 280)",
      },
    },
  },
  {
    id: "stone",
    label: "Stone",
    description: "Warm neutral stone",
    cssVars: {
      light: {
        "--primary": "oklch(0.28 0.015 60)",
        "--ring": "oklch(0.5 0.02 60)",
      },
      dark: {
        "--primary": "oklch(0.94 0.01 60)",
        "--ring": "oklch(0.7 0.02 60)",
      },
    },
  },
];
