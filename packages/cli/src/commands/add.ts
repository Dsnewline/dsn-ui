import path from "node:path";
import fs from "fs-extra";
import kleur from "kleur";
import ora from "ora";
import { getItem, loadLocalRegistry } from "../registry.js";

export async function addCommand(
  components: string[],
  options: { overwrite?: boolean },
) {
  if (!components.length) {
    console.log(kleur.red("Please specify at least one component."));
    console.log(`Example: ${kleur.cyan("npx dsn-ui add button")}`);
    process.exitCode = 1;
    return;
  }

  const cwd = process.cwd();
  const configPath = path.join(cwd, "components.json");
  if (!(await fs.pathExists(configPath))) {
    console.log(kleur.yellow("No components.json found. Run `dsn-ui init` first."));
    process.exitCode = 1;
    return;
  }

  const registryRoot = await findRegistryRoot();

  for (const name of components) {
    const spinner = ora(`Adding ${name}...`).start();
    try {
      const item = await getItem(name);
      for (const file of item.files) {
        const source = path.join(registryRoot, file.path);
        const targetRel = file.target ?? `components/ui/${path.basename(file.path)}`;
        const target = path.join(cwd, targetRel);

        if ((await fs.pathExists(target)) && !options.overwrite) {
          spinner.warn(`${targetRel} already exists. Use --overwrite to replace.`);
          continue;
        }

        await fs.ensureDir(path.dirname(target));
        await fs.copy(source, target);
        spinner.succeed(`Added ${kleur.cyan(name)} → ${targetRel}`);
      }

      if (item.dependencies?.length) {
        console.log(
          `  ${kleur.dim("Install deps:")} ${kleur.cyan(item.dependencies.join(" "))}`,
        );
      }
    } catch (error) {
      spinner.fail(error instanceof Error ? error.message : String(error));
      process.exitCode = 1;
    }
  }
}

async function findRegistryRoot(): Promise<string> {
  const registry = await loadLocalRegistry();
  void registry;
  const candidates = [
    path.resolve(process.cwd(), "registry"),
    path.resolve(process.cwd(), "../../registry"),
  ];
  for (const candidate of candidates) {
    if (await fs.pathExists(path.join(candidate, "registry.json"))) {
      return candidate;
    }
  }
  // Fall back to monorepo relative path from CLI package
  return path.resolve(process.cwd(), "registry");
}
