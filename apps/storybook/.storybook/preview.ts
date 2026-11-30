import type { Preview } from "@storybook/react";
import { ThemeProvider } from "@dsnewline/themes/provider";
import { createElement } from "react";
import { themes } from "storybook/theming";
import "../stories/styles.css";

const preview: Preview = {
  decorators: [(Story) => createElement(ThemeProvider, null, createElement(Story))],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
      expanded: true,
    },
    actions: { argTypesRegex: "^on[A-Z].*" },
    docs: {
      theme: themes.dark,
      toc: true,
    },
    a11y: {
      test: "todo",
    },
    layout: "centered",
    backgrounds: {
      options: {
        light: { name: "light", value: "#F7F7F8" },
        dark: { name: "dark", value: "#191919" },
      },
    },
  },
  initialGlobals: {
    backgrounds: { value: "dark" },
  },
  tags: ["autodocs"],
};

export default preview;
