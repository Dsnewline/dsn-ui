import kleur from "kleur";
import { loadLocalRegistry } from "../registry.js";

export async function listCommand() {
  const registry = await loadLocalRegistry();
  console.log(kleur.bold(`\n${registry.name} registry\n`));

  const byType = new Map<string, typeof registry.items>();
  for (const item of registry.items) {
    const list = byType.get(item.type) ?? [];
    list.push(item);
    byType.set(item.type, list);
  }

  for (const [type, items] of byType) {
    console.log(kleur.cyan(type));
    for (const item of items) {
      console.log(`  ${kleur.green(item.name.padEnd(16))} ${kleur.dim(item.description)}`);
    }
    console.log();
  }
}
