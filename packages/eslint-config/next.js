import { reactConfig } from "./react.js";

/** @type {import("eslint").Linter.Config[]} */
export const nextConfig = [
  ...reactConfig,
  {
    rules: {
      "react/no-unknown-property": "off",
    },
  },
];

export default nextConfig;
