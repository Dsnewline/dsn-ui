import kleur from "kleur";
import { addCommand } from "./add.js";

export async function updateCommand(components: string[]) {
  if (!components.length) {
    console.log(kleur.yellow("Specify components to update, e.g. `dsn-ui update button`."));
    process.exitCode = 1;
    return;
  }
  console.log(kleur.dim("Updating from local registry with overwrite..."));
  await addCommand(components, { overwrite: true });
}
