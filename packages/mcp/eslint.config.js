import { baseConfig } from "@dsnewline/eslint-config/base";

export default [
  ...baseConfig,
  {
    ignores: ["dist/**", "generated/**"],
  },
];
