import * as React from "react";
import { CodeBlock, CodeBlockContent, CodeBlockHeader } from "./code-block";

// Keep JS-family fences readable during streaming, including an unfinished string.
const jsTokens =
  /(\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$))|("(?:\\.|[^"\\\n])*(?:"|$)|'(?:\\.|[^'\\\n])*(?:'|$)|`(?:\\.|[^`\\])*(?:`|$))|\b(import|from|export|const|let|var|function|return|class|interface|type|async|await|if|else|new|true|false|null|undefined|default|extends|throw|try|catch|for|of|as)\b|\b(\d+(?:\.\d+)?)\b|\b([A-Za-z_$][\w$]*)(?=\s*\()/g;

function highlight(source: string, language: string) {
  if (!/^(?:js|jsx|javascript|ts|tsx|typescript|json)$/i.test(language)) return source;
  const result: React.ReactNode[] = [];
  let offset = 0;
  for (const token of source.matchAll(jsTokens)) {
    const start = token.index;
    const kind = ["comment", "string", "keyword", "number", "function"][
      token.slice(1).findIndex((value) => value !== undefined)
    ];
    result.push(
      source.slice(offset, start),
      <span key={start} data-code-token={kind}>
        {token[0]}
      </span>,
    );
    offset = start + token[0].length;
  }
  return [...result, source.slice(offset)];
}

const inlineToken =
  /!\[[^\]\n]*\]\(https?:\/\/[^\s)]+\)|\[[^\]\n]+\]\(https?:\/\/[^\s)]+\)|`[^`\n]+`|\*\*[^*\n]+\*\*|\*[^*\n]+\*/gi;

function inline(text: string) {
  const parts: React.ReactNode[] = [];
  let offset = 0;
  for (const match of text.matchAll(inlineToken)) {
    const token = match[0];
    const index = match.index ?? 0;
    parts.push(text.slice(offset, index));
    const link = /^(!?)\[([^\]]*)\]\(([^)]+)\)$/.exec(token);
    if (link?.[3]) {
      parts.push(
        link[1] ? (
          <img key={index} src={link[3]} alt={link[2] ?? ""} loading="lazy" />
        ) : (
          <a key={index} href={link[3]}>
            {link[2]}
          </a>
        ),
      );
    } else if (token.startsWith("`")) {
      parts.push(<code key={index}>{token.slice(1, -1)}</code>);
    } else if (token.startsWith("**")) {
      parts.push(<strong key={index}>{token.slice(2, -2)}</strong>);
    } else {
      parts.push(<em key={index}>{token.slice(1, -1)}</em>);
    }
    offset = index + token.length;
  }
  parts.push(text.slice(offset));
  return parts;
}

function cells(line: string) {
  return line
    .trim()
    .replace(/^\||\|$/g, "")
    .split("|")
    .map((cell) => cell.trim());
}

function readBlocks(source: string) {
  const lines = source.replace(/\r\n?/g, "\n").split("\n");
  const blocks: React.ReactNode[] = [];
  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i] ?? "";
    if (!line.trim()) continue;

    if (line.startsWith("```")) {
      const start = i + 1;
      const language = line.slice(3).trim().split(/\s+/)[0] ?? "";
      do i += 1;
      while (i < lines.length && !lines[i]?.startsWith("```"));
      const code = lines.slice(start, i).join("\n");
      blocks.push(
        <CodeBlock key={start} copyable value={code}>
          {language && <CodeBlockHeader>{language}</CodeBlockHeader>}
          <CodeBlockContent ansi={false}>{highlight(code, language)}</CodeBlockContent>
        </CodeBlock>,
      );
      continue;
    }

    const separator = lines[i + 1] ?? "";
    if (
      line.includes("|") &&
      separator.includes("|") &&
      cells(separator).every((cell) => /^:?-{3,}:?$/.test(cell))
    ) {
      const headings = cells(line);
      const rows: string[][] = [];
      const key = i;
      i += 1;
      while (lines[i + 1]?.includes("|")) rows.push(cells(lines[++i] ?? ""));
      blocks.push(
        <div className="dsn-scroll" data-slot="message-table" key={key}>
          <table>
            <thead>
              <tr>
                {headings.map((heading, column) => (
                  <th scope="col" key={column}>
                    {inline(heading)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {headings.map((_, column) => (
                    <td key={column}>{inline(row[column] ?? "")}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
      continue;
    }

    const heading = /^(#{1,6})\s+(.*)$/.exec(line);
    if (heading?.[1]) {
      blocks.push(
        React.createElement(`h${heading[1].length}`, { key: i }, inline(heading[2] ?? "")),
      );
      continue;
    }

    const unordered = /^[-*+]\s+/;
    const ordered = /^\d+\.\s+/;
    const bullet = unordered.test(line) ? unordered : ordered.test(line) ? ordered : undefined;
    if (bullet) {
      const key = i;
      const items = [line.replace(bullet, "")];
      while (bullet.test(lines[i + 1] ?? "")) items.push((lines[++i] ?? "").replace(bullet, ""));
      const List = bullet === ordered ? "ol" : "ul";
      blocks.push(
        <List key={key}>
          {items.map((item, index) => (
            <li key={index}>{inline(item)}</li>
          ))}
        </List>,
      );
      continue;
    }

    blocks.push(<p key={i}>{inline(line)}</p>);
  }
  return blocks;
}

export function MessageMarkdown({ source }: { source: string }) {
  return <div data-slot="message-markdown">{readBlocks(source)}</div>;
}
