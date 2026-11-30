import { addons } from "storybook/manager-api";
import { create } from "storybook/theming";

const dsnTheme = create({
  base: "dark",
  brandTitle: "DSN UI",
  brandUrl: "https://ui.dsnewline.ru",
  brandImage: "/logo.png",
  brandTarget: "_self",

  colorPrimary: "#E4E4E7",
  colorSecondary: "#A1A1AA",

  appBg: "#191919",
  appContentBg: "#212121",
  appPreviewBg: "#191919",
  appBorderColor: "#303030",
  appBorderRadius: 6,

  textColor: "#E4E4E7",
  textInverseColor: "#191919",
  textMutedColor: "#A1A1AA",

  barTextColor: "#A1A1AA",
  barSelectedColor: "#E4E4E7",
  barHoverColor: "#E4E4E7",
  barBg: "#212121",

  inputBg: "#242426",
  inputBorder: "#303030",
  inputTextColor: "#E4E4E7",
  inputBorderRadius: 6,

  fontBase: '"Geist", "Segoe UI", ui-sans-serif, system-ui, sans-serif',
  fontCode: '"Geist Mono", "Cascadia Code", ui-monospace, monospace',
});

addons.setConfig({
  theme: dsnTheme,
  panelPosition: "bottom",
});
