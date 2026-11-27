import path from "node:path";
import fs from "fs-extra";
import kleur from "kleur";
import { getItem } from "../registry.js";

export async function diffCommand(component?: string) {
  if (!component) {
    console.log(kleur.yellow("Usage: dsn-ui diff <component>"));
    process.exitCode = 1;
    return;
  }

  const item = await getItem(component);
  const cwd = process.cwd();

  for (const file of item.files) {
    const targetRel = file.target ?? `components/ui/${path.basename(file.path)}`;
    const localPath = path.join(cwd, targetRel);
    const registryCandidates = [
      path.resolve(cwd, file.path),
      path.resolve(cwd, "registry", file.path),
      path.resolve(cwd, "../../registry", file.path),
    ];

    let registryContent: string | null = null;
    for (const candidate of registryCandidates) {
      if (await fs.pathExists(candidate)) {
        registryContent = await fs.readFile(candidate, "utf8");
        break;
      }
    }

    if (!(await fs.pathExists(localPath))) {
      console.log(kleur.red(`Local file missing: ${targetRel}`));
      continue;
    }
    if (!registryContent) {
      console.log(kleur.red(`Registry file missing for ${component}`));
      continue;
    }

    const localContent = await fs.readFile(localPath, "utf8");
    if (localContent === registryContent) {
      console.log(kleur.green(`${targetRel}: identical to registry`));
    } else {
      console.log(kleur.yellow(`${targetRel}: differs from registry`));
      console.log(kleur.dim("  Use `dsn-ui update " + component + "` to overwrite."));
    }
  }
}
