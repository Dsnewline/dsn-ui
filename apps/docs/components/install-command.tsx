"use client";

import { CopyButton } from "./copy-button";

const COMMAND = "npm install @dsnewline/ui";

export function InstallCommand({ label }: { label: string }) {
  return (
    <div className="inline-flex max-w-full items-center gap-2 rounded-[var(--radius-lg)] border border-border bg-card px-3 py-2 shadow-[var(--shadow-xs)]">
      <span className="text-xs text-muted-foreground">{label}</span>
      <code className="overflow-x-auto font-mono text-[13px] text-foreground">{COMMAND}</code>
      <CopyButton value={COMMAND} />
    </div>
  );
}
