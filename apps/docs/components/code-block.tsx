"use client";

import { useEffect, useMemo, useState } from "react";
import { codeToHtml } from "shiki";
import { CopyButton } from "./copy-button";
import { cn } from "@dsnewline/utils";

function normalizeCode(code: string) {
  return code.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n").replace(/^\n+/, "").replace(/\n+$/, "");
}

export function CodeBlock({
  code,
  language = "tsx",
  className,
  copyLabel,
  copiedLabel,
  filename,
}: {
  code: string;
  language?: string;
  className?: string;
  copyLabel?: string;
  copiedLabel?: string;
  filename?: string;
}) {
  const clean = useMemo(() => normalizeCode(code), [code]);
  const [html, setHtml] = useState<string>("");

  useEffect(() => {
    let cancelled = false;
    void codeToHtml(clean, {
      lang: language,
      theme: "github-dark-default",
    }).then((result) => {
      if (!cancelled) {
        // Drop accidental empty first line from highlighter output
        setHtml(result.replace(/(<code[^>]*>)\s*\n/, "$1"));
      }
    });
    return () => {
      cancelled = true;
    };
  }, [clean, language]);

  return (
    <div
      className={cn(
        "dsn-codeblock relative overflow-hidden rounded-[10px] border border-border",
        "bg-[var(--docs-code)] text-[var(--docs-code-foreground)]",
        className,
      )}
    >
      <div className="flex items-center justify-between border-b border-white/10 px-3 py-1.5">
        <span className="font-mono text-[11px] text-zinc-400">{filename ?? language}</span>
        <CopyButton
          value={clean}
          label={copyLabel}
          copiedLabel={copiedLabel}
          tone="on-dark"
        />
      </div>
      {html ? (
        <div
          className="dsn-scroll overflow-x-auto p-3 text-[12.5px] leading-relaxed [&_pre]:m-0 [&_code]:block"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      ) : (
        <pre className="dsn-scroll overflow-x-auto p-3 font-mono text-[12.5px] text-zinc-300">
          <code>{clean}</code>
        </pre>
      )}
    </div>
  );
}
