"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@dsnewline/ui";
import { CodeBlock } from "./code-block";
import type { Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/i18n";

const managers = [
  { id: "npm", command: "npm install @dsnewline/ui" },
  { id: "pnpm", command: "pnpm add @dsnewline/ui" },
  { id: "yarn", command: "yarn add @dsnewline/ui" },
  { id: "bun", command: "bun add @dsnewline/ui" },
] as const;

export function InstallTabs({
  locale,
  packageName = "@dsnewline/ui",
  showHeading = false,
}: {
  locale: Locale;
  packageName?: string;
  showHeading?: boolean;
}) {
  const t = getDictionary(locale);
  const commands = {
    npm: `npm install ${packageName}`,
    pnpm: `pnpm add ${packageName}`,
    yarn: `yarn add ${packageName}`,
    bun: `bun add ${packageName}`,
  };

  return (
    <div className="my-6">
      {showHeading ? <h3 className="mb-3 text-sm font-medium">{t.docs.install}</h3> : null}
      <Tabs defaultValue="pnpm">
        <TabsList>
          {managers.map((manager) => (
            <TabsTrigger key={manager.id} value={manager.id}>
              {manager.id}
            </TabsTrigger>
          ))}
        </TabsList>
        {managers.map((manager) => (
          <TabsContent key={manager.id} value={manager.id}>
            <CodeBlock
              code={commands[manager.id]}
              language="bash"
              copyLabel={t.docs.copy}
              copiedLabel={t.docs.copied}
            />
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
