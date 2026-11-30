"use client";

import { Check, Copy } from "@dsnewline/icons";
import { useCopyToClipboard } from "@dsnewline/hooks";
import { cn } from "@dsnewline/utils";

export function CopyButton({
  value,
  label = "Copy",
  copiedLabel = "Copied",
  tone = "default",
}: {
  value: string;
  label?: string;
  copiedLabel?: string;
  tone?: "default" | "on-dark";
}) {
  const { copied, copy } = useCopyToClipboard();

  return (
    <button
      type="button"
      className={cn(
        "inline-flex h-7 items-center gap-1.5 rounded-md px-2 text-[11px] font-medium transition-colors",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        tone === "on-dark"
          ? "text-zinc-300 hover:bg-white/10 hover:text-white"
          : "text-muted-foreground hover:bg-accent hover:text-foreground",
      )}
      onClick={() => void copy(value)}
      aria-label={copied ? copiedLabel : label}
    >
      {copied ? <Check className="size-3.5 shrink-0" /> : <Copy className="size-3.5 shrink-0" />}
      <span>{copied ? copiedLabel : label}</span>
    </button>
  );
}
