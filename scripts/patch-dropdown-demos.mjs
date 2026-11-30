import fs from "node:fs";

const path = "apps/docs/components/dropdown-menu-section-previews.tsx";
let text = fs.readFileSync(path, "utf8");

text = text.replaceAll(
  'portal={false} className="',
  'portal={false} className="is-inline-preview ',
);
text = text.replaceAll(
  "<DropdownMenuContent portal={false}>",
  '<DropdownMenuContent portal={false} className="is-inline-preview">',
);
text = text.replaceAll(
  "<DropdownMenuContent portal={false} scrollable=",
  '<DropdownMenuContent portal={false} className="is-inline-preview" scrollable=',
);
text = text.replaceAll(
  "<DropdownMenuContent portal={false} mobileSheet",
  '<DropdownMenuContent portal={false} className="is-inline-preview" mobileSheet',
);
text = text.replaceAll(
  'className="is-inline-preview is-inline-preview',
  'className="is-inline-preview',
);

fs.writeFileSync(path, text);
console.log("inline preview classes applied");
