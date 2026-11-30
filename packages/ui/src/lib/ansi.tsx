"use client";

import * as React from "react";

const ANSI_COLORS: Record<number, string> = {
  30: "var(--dsn-ansi-black, #0a0a0a)",
  31: "var(--dsn-ansi-red, var(--destructive))",
  32: "var(--dsn-ansi-green, #16a34a)",
  33: "var(--dsn-ansi-yellow, #ca8a04)",
  34: "var(--dsn-ansi-blue, #2563eb)",
  35: "var(--dsn-ansi-magenta, #c026d3)",
  36: "var(--dsn-ansi-cyan, #0891b2)",
  37: "var(--dsn-ansi-white, #fafafa)",
  90: "var(--dsn-ansi-bright-black, #737373)",
  91: "var(--dsn-ansi-bright-red, #ef4444)",
  92: "var(--dsn-ansi-bright-green, #22c55e)",
  93: "var(--dsn-ansi-bright-yellow, #eab308)",
  94: "var(--dsn-ansi-bright-blue, #3b82f6)",
  95: "var(--dsn-ansi-bright-magenta, #d946ef)",
  96: "var(--dsn-ansi-bright-cyan, #06b6d4)",
  97: "var(--dsn-ansi-bright-white, #ffffff)",
};

const ANSI_BG: Record<number, string> = {
  40: ANSI_COLORS[30]!,
  41: ANSI_COLORS[31]!,
  42: ANSI_COLORS[32]!,
  43: ANSI_COLORS[33]!,
  44: ANSI_COLORS[34]!,
  45: ANSI_COLORS[35]!,
  46: ANSI_COLORS[36]!,
  47: ANSI_COLORS[37]!,
  100: ANSI_COLORS[90]!,
  101: ANSI_COLORS[91]!,
  102: ANSI_COLORS[92]!,
  103: ANSI_COLORS[93]!,
  104: ANSI_COLORS[94]!,
  105: ANSI_COLORS[95]!,
  106: ANSI_COLORS[96]!,
  107: ANSI_COLORS[97]!,
};

type AnsiStyle = {
  color?: string;
  backgroundColor?: string;
  fontWeight?: "bold";
  fontStyle?: "italic";
  textDecoration?: "underline";
};

function applyCode(style: AnsiStyle, code: number, params: number[]) {
  if (code === 0) {
    style.color = undefined;
    style.backgroundColor = undefined;
    style.fontWeight = undefined;
    style.fontStyle = undefined;
    style.textDecoration = undefined;
    return;
  }
  if (code === 1) style.fontWeight = "bold";
  if (code === 3) style.fontStyle = "italic";
  if (code === 4) style.textDecoration = "underline";
  if (code === 22) style.fontWeight = undefined;
  if (code === 23) style.fontStyle = undefined;
  if (code === 24) style.textDecoration = undefined;
  if (code === 39) style.color = undefined;
  if (code === 49) style.backgroundColor = undefined;
  if (ANSI_COLORS[code]) style.color = ANSI_COLORS[code];
  if (ANSI_BG[code]) style.backgroundColor = ANSI_BG[code];
  if (code === 38 || code === 48) {
    const mode = params[0];
    if (mode === 5 && params[1] != null) {
      const color = `var(--dsn-ansi-${params[1]}, currentColor)`;
      if (code === 38) style.color = color;
      else style.backgroundColor = color;
    }
  }
}

/** Render text with ANSI SGR sequences as styled spans. */
export function AnsiText({ text }: { text: string }) {
  const nodes: React.ReactNode[] = [];
  // ESC [ … m — ANSI SGR
  // eslint-disable-next-line no-control-regex -- intentional ANSI escape parsing
  const re = /\u001b\[([0-9;]*)m/g;
  let last = 0;
  let style: AnsiStyle = {};
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = re.exec(text))) {
    if (match.index > last) {
      nodes.push(
        <span key={key++} style={{ ...style }}>
          {text.slice(last, match.index)}
        </span>,
      );
    }
    const codes = match[1] ? match[1].split(";").map((part) => Number(part) || 0) : [0];
    const next = { ...style };
    for (let i = 0; i < codes.length; i += 1) {
      const code = codes[i]!;
      if (code === 38 || code === 48) {
        applyCode(next, code, codes.slice(i + 1));
        break;
      }
      applyCode(next, code, []);
    }
    style = next;
    last = match.index + match[0].length;
  }

  if (last < text.length) {
    nodes.push(
      <span key={key++} style={{ ...style }}>
        {text.slice(last)}
      </span>,
    );
  }

  return <>{nodes}</>;
}

export function stripAnsi(text: string) {
  // eslint-disable-next-line no-control-regex -- intentional ANSI escape stripping
  return text.replace(/\u001b\[[0-9;]*m/g, "");
}
