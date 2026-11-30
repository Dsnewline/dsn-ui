import fs from "node:fs";

const path = "apps/docs/components/dropdown-menu-section-previews.tsx";
let text = fs.readFileSync(path, "utf8");
text = text.replaceAll("portal={false}", "disablePortal");
fs.writeFileSync(path, text);
console.log("renamed portal -> disablePortal");
