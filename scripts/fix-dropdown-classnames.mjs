import fs from "node:fs";

const path = "apps/docs/components/dropdown-menu-section-previews.tsx";
let text = fs.readFileSync(path, "utf8");

text = text.replace(
  /portal=\{false\} className="is-inline-preview" scrollable=\{220\} className="min-w-\[12rem\]"/g,
  'portal={false} className="is-inline-preview min-w-[12rem]" scrollable={220}',
);
text = text.replace(
  /portal=\{false\} className="is-inline-preview" mobileSheet className="min-w-\[14rem\]"/g,
  'portal={false} className="is-inline-preview min-w-[14rem]" mobileSheet',
);

fs.writeFileSync(path, text);
console.log("ok");
