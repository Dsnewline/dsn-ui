import kleur from "kleur";
import { getItem, loadLocalRegistry } from "../registry.js";

export async function infoCommand(component?: string) {
  if (!component) {
    const registry = await loadLocalRegistry();
    console.log(kleur.bold(registry.name));
    console.log(registry.homepage);
    console.log(`Items: ${registry.items.length}`);
    return;
  }

  const item = await getItem(component);
  console.log(kleur.bold(item.title));
  console.log(kleur.dim(item.description));
  console.log();
  console.log(`Name:   ${item.name}`);
  console.log(`Type:   ${item.type}`);
  if (item.dependencies?.length) {
    console.log(`Deps:   ${item.dependencies.join(", ")}`);
  }
  if (item.registryDependencies?.length) {
    console.log(`RegDep: ${item.registryDependencies.join(", ")}`);
  }
  console.log("Files:");
  for (const file of item.files) {
    console.log(`  - ${file.path}`);
  }
}
