import path from "node:path";
import fs from "fs-extra";
import kleur from "kleur";
import ora from "ora";

const CONFIG_NAME = "components.json";

export async function initCommand(options: { yes?: boolean }) {
  const spinner = ora("Initializing DSN UI...").start();
  const cwd = process.cwd();
  const configPath = path.join(cwd, CONFIG_NAME);

  if ((await fs.pathExists(configPath)) && !options.yes) {
    spinner.warn(`${CONFIG_NAME} already exists. Use --yes to overwrite.`);
    return;
  }

  const config = {
    $schema: "https://ui.dsnewline.ru/schema.json",
    style: "dsn",
    rsc: true,
    tsx: true,
    tailwind: {
      css: "app/globals.css",
      baseColor: "neutral",
      cssVariables: true,
    },
    aliases: {
      components: "@/components",
      utils: "@/lib/utils",
      ui: "@/components/ui",
      hooks: "@/hooks",
    },
    iconLibrary: "lucide",
  };

  await fs.writeJson(configPath, config, { spaces: 2 });

  const utilsDir = path.join(cwd, "lib");
  await fs.ensureDir(utilsDir);
  const utilsPath = path.join(utilsDir, "utils.ts");
  if (!(await fs.pathExists(utilsPath))) {
    await fs.writeFile(
      utilsPath,
      `import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
`,
    );
  }

  const uiDir = path.join(cwd, "components", "ui");
  await fs.ensureDir(uiDir);

  spinner.succeed("DSN UI initialized.");
  console.log();
  console.log(`  ${kleur.green("✔")} Created ${kleur.cyan(CONFIG_NAME)}`);
  console.log(`  ${kleur.green("✔")} Ensured ${kleur.cyan("lib/utils.ts")}`);
  console.log(`  ${kleur.green("✔")} Ensured ${kleur.cyan("components/ui")}`);
  console.log();
  console.log(`  Next: ${kleur.cyan("npx dsn-ui add button")}`);
}
