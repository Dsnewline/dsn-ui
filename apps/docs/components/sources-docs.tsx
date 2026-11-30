"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Button, Message, MessageContent, Source, Sources, SourcesCitation } from "@dsnewline/ui";
import { CodeBlock } from "@/components/code-block";

type Phase = "done" | "boot" | "c1" | "c2" | "c3" | "answer" | "sources";

const PHASES: Phase[] = ["boot", "c1", "c2", "c3", "answer", "sources", "done"];

const DEMO = [
  {
    href: "https://nextjs.org/docs/app/api-reference/components/image",
    title: "Image component",
    description: "Image optimization and remote patterns in the App Router.",
  },
  {
    href: "https://vercel.com/docs/image-optimization",
    title: "Image Optimization",
    description: "How Vercel serves resized images at the edge.",
  },
  {
    href: "https://web.dev/articles/lcp",
    title: "Largest Contentful Paint",
    description: "Why hero images dominate perceived load time.",
  },
  {
    href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/img",
    title: "HTML img element",
    description: "Native attributes, decoding, and loading hints.",
  },
  {
    href: "https://www.w3.org/TR/WCAG22/#non-text-content",
    title: "WCAG non-text content",
    description: "Alt text requirements for informative images.",
  },
] as const;

function ChatReplay({ locale }: { locale: "en" | "ru" }) {
  const ru = locale === "ru";
  const [phase, setPhase] = useState<Phase>("done");
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (phase === "done") return;
    const delay = phase === "answer" ? 600 : phase === "sources" ? 700 : 550;
    const index = PHASES.indexOf(phase);
    const timer = window.setTimeout(() => setPhase(PHASES[index + 1] ?? "done"), delay);
    return () => window.clearTimeout(timer);
  }, [phase]);

  const playing = phase !== "done";
  const showC1 = ["c1", "c2", "c3", "answer", "sources", "done"].includes(phase);
  const showC2 = ["c2", "c3", "answer", "sources", "done"].includes(phase);
  const showC3 = ["c3", "answer", "sources", "done"].includes(phase);
  const showAnswer = ["answer", "sources", "done"].includes(phase);
  const showSources = ["sources", "done"].includes(phase);

  return (
    <div className="flex flex-col gap-4">
      <Message role="user">
        <MessageContent>
          {ru ? "Почему картинки в Next.js тормозят сборку?" : "Why do images slow down our Next.js build?"}
        </MessageContent>
      </Message>
      {showAnswer ? (
        <Message role="assistant">
          <MessageContent>
        <p className="text-sm leading-relaxed text-foreground">
          {ru ? "Оптимизация изображений тянет время сборки" : "Image optimization dominates build time"}
          {showC1 ? (
            <>
              <SourcesCitation index={1} href={DEMO[0].href} title={DEMO[0].title} description={DEMO[0].description} />
            </>
          ) : null}
          {showC2 ? (
            <>
              {ru ? " и LCP" : " and hurts LCP"}
              <SourcesCitation index={2} href={DEMO[2].href} title={DEMO[2].title} description={DEMO[2].description} />
            </>
          ) : null}
          {showC3 ? (
            <>
              {ru ? "; remote patterns задают доверенные хосты" : "; remote patterns define trusted image hosts"}
              <SourcesCitation index={3} href={DEMO[3].href} title={DEMO[3].title} description={DEMO[3].description} />
            </>
          ) : null}
          .
        </p>
          </MessageContent>
        </Message>
      ) : null}
      {showSources ? (
        <Sources
          key={run}
          title={ru ? "4 источника" : "4 sources"}
          sources={DEMO.slice(0, 4)}
          defaultOpen
          moreLabel={(count) => (ru ? `Ещё ${count}` : `Show ${count} more`)}
        />
      ) : null}
      <Button
        variant="outline"
        size="sm"
        className="self-start"
        disabled={playing && phase !== "sources" && phase !== "answer"}
        onClick={() => {
          setRun((value) => value + 1);
          setPhase("boot");
        }}
      >
        Replay
      </Button>
    </div>
  );
}

function Example({ id, title, children, code }: { id: string; title: string; children: ReactNode; code: string }) {
  return (
    <section>
      <h2 id={id}>{title}</h2>
      <p className="text-sm text-muted-foreground">Preview</p>
      <div className="not-prose my-3 max-w-md">{children}</div>
      <p className="text-sm text-muted-foreground">Code</p>
      <CodeBlock code={code} />
    </section>
  );
}

const rows: Array<[string, string, string]> = [
  ["title", "ReactNode", "—"],
  ["sources", "{ id?, href, title, description?, icon? }[]", "—"],
  ["limit", "number", "4"],
  ["moreLabel", "(hidden: number) => ReactNode", "Show N more"],
  ["open", "boolean", "—"],
  ["defaultOpen", "boolean", "false"],
  ["onOpenChange", "(open: boolean) => void", "—"],
  ["size", "sm | md | lg", "md"],
  ["variant", "default | minimal | card", "default"],
  ["className", "string", "—"],
  ["href", "string", "—"],
  ["title", "ReactNode", "—"],
  ["description", "ReactNode", "—"],
  ["icon", "string", "favicon from href"],
  ["index", "number", "—"],
  ["index", "number (citation)", "—"],
];

export function SourcesDocs({ locale }: { locale: "en" | "ru" }) {
  const ru = locale === "ru";
  return (
    <div className="prose-dsn">
      <h1>Sources</h1>
      <p>
        {ru
          ? "Компактные источники внутри ответа ассистента: нумерованные сноски в тексте и свёрнутый список ссылок без карточек. Заголовок группы — через AiTraceRow, превью сноски — Popover."
          : "Compact sources inside an assistant answer: inline numbered citations in the paragraph and a collapsible link list without card chrome. The group header uses AiTraceRow; citation hover preview uses Popover."}
      </p>

      <h2 id="preview">{ru ? "Чат" : "Full AI chat"}</h2>
      <p className="text-sm text-muted-foreground">Preview</p>
      <div className="not-prose my-3 max-w-md">
        <ChatReplay locale={locale} />
      </div>
      <p className="text-sm text-muted-foreground">Code</p>
      <CodeBlock
        code={`<p>
  Image optimization dominates build time
  <SourcesCitation index={1} href="..." title="Image component" description="..." />
  and hurts LCP
  <SourcesCitation index={2} href="..." title="Largest Contentful Paint" description="..." />.
</p>
<Sources title="4 sources" sources={sources} defaultOpen />`}
      />

      <Example
        id="citations"
        title={ru ? "Сноски в тексте" : "Inline citations"}
        code={`<p className="text-sm">
  Remote patterns define trusted hosts
  <SourcesCitation index={1} href="https://nextjs.org/docs/..." title="Image component" description="Remote patterns in the App Router." />
  .
</p>`}
      >
        <p className="text-sm text-foreground">
          {ru ? "Remote patterns задают доверенные хосты" : "Remote patterns define trusted hosts"}
          <SourcesCitation index={1} href={DEMO[0].href} title={DEMO[0].title} description={DEMO[0].description} />.
        </p>
      </Example>

      <Example
        id="group"
        title={ru ? "Группа" : "Group"}
        code={`<Sources title="2 sources" defaultOpen>
  <Source href="https://nextjs.org/docs/..." title="Image component" description="nextjs.org" />
  <Source href="https://vercel.com/docs/image-optimization" title="Image Optimization" description="vercel.com" />
</Sources>`}
      >
        <Sources title={ru ? "2 источника" : "2 sources"} defaultOpen>
          <Source href={DEMO[0].href} title={DEMO[0].title} description="nextjs.org" />
          <Source href={DEMO[1].href} title={DEMO[1].title} description="vercel.com" />
        </Sources>
      </Example>

      <Example
        id="overflow"
        title={ru ? "Показать ещё" : "Overflow"}
        code={`<Sources title="5 sources" sources={sources} limit={4} defaultOpen />`}
      >
        <Sources
          title={ru ? "5 источников" : "5 sources"}
          sources={[...DEMO]}
          limit={4}
          defaultOpen
          moreLabel={(count) => (ru ? `Ещё ${count}` : `Show ${count} more`)}
        />
      </Example>

      <Example
        id="popover"
        title={ru ? "Превью Popover" : "Popover preview"}
        code={`<SourcesCitation
  index={2}
  href="https://web.dev/articles/lcp"
  title="Largest Contentful Paint"
  description="Why hero images dominate perceived load time."
/>`}
      >
        <p className="text-sm text-foreground">
          LCP
          <SourcesCitation index={2} href={DEMO[2].href} title={DEMO[2].title} description={DEMO[2].description} />
        </p>
      </Example>

      <Example
        id="compact"
        title={ru ? "Компактный размер" : "Compact"}
        code={`<Sources title="4 sources" size="sm" sources={sources} defaultOpen />`}
      >
        <Sources title={ru ? "4 источника" : "4 sources"} size="sm" sources={DEMO.slice(0, 4)} defaultOpen />
      </Example>

      <h2 id="playground">{ru ? "Песочница" : "Playground"}</h2>
      <div className="not-prose my-3 max-w-md space-y-3">
        <Sources title={ru ? "3 источника" : "3 sources"} defaultOpen>
          <Source href={DEMO[0].href} title={DEMO[0].title} description="nextjs.org" />
          <Source href={DEMO[1].href} title={DEMO[1].title} description="vercel.com" />
          <Source href={DEMO[2].href} title={DEMO[2].title} description="web.dev" />
        </Sources>
      </div>

      <h2 id="reference">API</h2>
      <p>
        {ru
          ? "Sources — группа со списком. Source — одна строка. SourcesCitation — сноска [n] с превью. Массив sources или children. Старый вызов с title и Source остаётся."
          : "Sources is the group list. Source is one row. SourcesCitation is the [n] superscript with preview. Pass a sources array or children. The previous title plus Source children API still works."}
      </p>
      <div className="dsn-scroll not-prose overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="py-2 pr-3 font-medium">Prop</th>
              <th className="py-2 pr-3 font-medium">Type</th>
              <th className="py-2 font-medium">{ru ? "По умолчанию" : "Default"}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([prop, type, fallback], index) => (
              <tr key={`${prop}-${index}`} className="border-b border-border">
                <td className="py-2 pr-3 font-mono text-xs">{prop}</td>
                <td className="py-2 pr-3 text-muted-foreground">{type}</td>
                <td className="py-2 font-mono text-xs">{fallback}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
