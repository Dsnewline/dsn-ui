import js from "@eslint/js";
import eslintConfigPrettier from "eslint-config-prettier";
import tseslint from "typescript-eslint";
import globals from "globals";

/** @type {import("eslint").Linter.Config[]} */
export const baseConfig = [
  js.configs.recommended,
  ...tseslint.configs.recommended,
  eslintConfigPrettier,
  {
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
    rules: {
      "@typescript-eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],
      "@typescript-eslint/consistent-type-imports": [
        "error",
        { prefer: "type-imports", fixStyle: "inline-type-imports" },
      ],
    },
  },
  {
<<<<<<< HEAD
    ignores: ["dist/**", ".next/**", "node_modules/**", "coverage/**", "storybook-static/**"],
=======
    ignores: ["dist/**", ".next/**", "node_modules/**", "coverage/**"],
>>>>>>> f81a7022d0b802f3075f4ba038bb01295a62613f
  },
];

export default baseConfig;
