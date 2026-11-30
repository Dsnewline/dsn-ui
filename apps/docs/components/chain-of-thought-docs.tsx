"use client";

import { useEffect, useState, type ReactNode } from "react";
import {
  Button,
  ChainOfThought,
  ChainOfThoughtCode,
  ChainOfThoughtImage,
  ChainOfThoughtSource,
  ChainOfThoughtSources,
  ChainOfThoughtStep,
  Message,
  MessageContent,
  type ChainOfThoughtStatus,
} from "@dsnewline/ui";
import { CodeBlock } from "@/components/code-block";
import type { Locale } from "@/lib/i18n";

const ANSWER =
  "Image optimization takes almost four minutes because its cache key includes the commit hash. Key it on the image directory instead.";

const LOG = "install    41s\ncompile    38s\nimages   3m 52s";

type Phase = "done" | "s1" | "s1done" | "s2" | "s2done" | "s3" | "s3done" | "answer";

const PHASES: Phase[] = ["s1", "s1done", "s2", "s2done", "s3", "s3done", "answer", "done"];

function ChatReplay() {
  const [phase, setPhase] = useState<Phase>("done");
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (phase === "done") return;
    const delay = phase === "answer" ? 650 : 980;
    const index = PHASES.indexOf(phase);
    const timer = window.setTimeout(() => setPhase(PHASES[index + 1] ?? "done"), delay);
    return () => window.clearTimeout(timer);
  }, [phase]);

  const playing = phase !== "done";
  const show2 = phase === "done" || phase === "answer" || ["s2", "s2done", "s3", "s3done"].includes(phase);
  const show3 = phase === "done" || phase === "answer" || phase === "s3" || phase === "s3done";
  const showAnswer = phase === "done" || phase === "answer";
  const researching = phase === "s1" || phase === "s2" || phase === "s3";

  return (
    <div className="flex flex-col gap-4">
      <Message role="user">
        <MessageContent>Why is the checkout deploy so slow?</MessageContent>
      </Message>
      <div className="flex flex-col gap-3">
        <ChainOfThought
          key={run}
          title={researching ? "Researching" : "Researched in 3 steps"}
          status={researching ? "running" : "complete"}
          defaultOpen
          shimmer
        >
          <ChainOfThoughtStep
              id="log"
              title="Read the build log for dpl_8Kx2"
              status={phase === "s1" ? "running" : "complete"}
              defaultOpen
            >
              {phase === "s1" ? null : <ChainOfThoughtCode>{LOG}</ChainOfThoughtCode>}
            </ChainOfThoughtStep>
          {show2 ? (
            <ChainOfThoughtStep
              id="web"
              title="Searched the web for next.js image cache key"
              status={phase === "s2" ? "running" : "complete"}
            >
              {phase === "s2" ? null : (
                <ChainOfThoughtSources>
                  <ChainOfThoughtSource href="https://nextjs.org/docs/app/api-reference/components/image">
                    Image component · nextjs.org
                  </ChainOfThoughtSource>
                  <ChainOfThoughtSource href="https://vercel.com/docs/deployments/troubleshoot-a-build">
                    Build cache · vercel.com
                  </ChainOfThoughtSource>
                </ChainOfThoughtSources>
              )}
            </ChainOfThoughtStep>
          ) : null}
          {show3 ? (
            <ChainOfThoughtStep
              id="code"
              title="Searched the code for cacheKey"
              status={phase === "s3" ? "running" : "complete"}
            >
              {phase === "s3" ? null : (
                <ChainOfThoughtCode>{"next.config.ts\nscripts/optimize-images.ts"}</ChainOfThoughtCode>
              )}
            </ChainOfThoughtStep>
          ) : null}
        </ChainOfThought>
        {showAnswer ? <p className="text-sm text-foreground">{ANSWER}</p> : null}
      </div>
      <Button
        variant="outline"
        size="sm"
        className="self-start"
        disabled={playing && phase !== "answer"}
        onClick={() => {
          setRun((value) => value + 1);
          setPhase("s1");
        }}
      >
        Replay
      </Button>
    </div>
  );
}

function Example({
  id,
  title,
  children,
  code,
}: {
  id: string;
  title: string;
  children: ReactNode;
  code: string;
}) {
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

function StreamingExample() {
  const [text, setText] = useState("Reading ");
  useEffect(() => {
    const chunks = ["the ", "build ", "log…"];
    let index = 0;
    const timer = window.setInterval(() => {
      setText((current) => current + (chunks[index] ?? ""));
      index += 1;
      if (index >= chunks.length) window.clearInterval(timer);
    }, 400);
    return () => window.clearInterval(timer);
  }, []);
  return (
    <ChainOfThought title="Researching" status="running" defaultOpen shimmer autoOpenActive>
      <ChainOfThoughtStep id="stream" title={text} status="running" defaultOpen>
        <p>Waiting for the rest of the log.</p>
      </ChainOfThoughtStep>
    </ChainOfThought>
  );
}

function RetryExample() {
  const [status, setStatus] = useState<ChainOfThoughtStatus>("error");
  return (
    <ChainOfThought title="Researched in 1 step" status={status === "error" ? "error" : "complete"} defaultOpen>
      <ChainOfThoughtStep
        title="Read the build log for dpl_8Kx2"
        status={status}
        defaultOpen
        retryLabel="Retry"
        onRetry={() => {
          setStatus("retrying");
          window.setTimeout(() => setStatus("complete"), 700);
        }}
      >
        {status === "error" ? <p>The log request timed out.</p> : <ChainOfThoughtCode>{LOG}</ChainOfThoughtCode>}
      </ChainOfThoughtStep>
    </ChainOfThought>
  );
}

function ControlledExample() {
  const [rootOpen, setRootOpen] = useState(true);
  const [stepOpen, setStepOpen] = useState(false);
  return (
    <div className="flex flex-col gap-3">
      <ChainOfThought title="Researched in 1 step" open={rootOpen} onOpenChange={setRootOpen}>
        <ChainOfThoughtStep title="Searched the code for cacheKey" open={stepOpen} onOpenChange={setStepOpen}>
          <ChainOfThoughtCode>next.config.ts</ChainOfThoughtCode>
        </ChainOfThoughtStep>
      </ChainOfThought>
      <Button variant="outline" size="sm" className="self-start" onClick={() => setStepOpen((value) => !value)}>
        {stepOpen ? "Close step" : "Open step"}
      </Button>
    </div>
  );
}

const previewSvg =
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="96"><rect width="320" height="96" fill="#e7e5e4"/><rect x="16" y="28" width="40" height="40" fill="#a8a29e"/><rect x="64" y="44" width="120" height="8" fill="#78716c"/><rect x="64" y="58" width="80" height="8" fill="#a8a29e"/></svg>`,
  );

export function ChainOfThoughtDocs({ locale }: { locale: Locale }) {
  const ru = locale === "ru";

  return (
    <div className="prose-dsn">
      <h1>Chain of Thought</h1>
      <p>
        {ru
          ? "Шкала действий агента внутри сообщения ассистента. Корневой контейнер прозрачный, шаги раскрываются независимо, линии тянутся по высоте содержимого."
          : "A timeline of agent actions inside an assistant message. The root is transparent, each step opens on its own, and the rules follow the content height."}
      </p>

      <h2 id="preview">{ru ? "Чат" : "Full AI chat"}</h2>
      <p className="text-sm text-muted-foreground">Preview</p>
      <div className="not-prose my-3 max-w-md">
        <ChatReplay />
      </div>
      <p className="text-sm text-muted-foreground">Code</p>
      <CodeBlock
        code={`<Message role="user">
  <MessageContent>Why is the checkout deploy so slow?</MessageContent>
</Message>
<ChainOfThought title="Researched in 3 steps" status="complete" defaultOpen>
  <ChainOfThoughtStep title="Read the build log for dpl_8Kx2" status="complete" defaultOpen>
    <ChainOfThoughtCode>{"install    41s\\ncompile    38s\\nimages   3m 52s"}</ChainOfThoughtCode>
  </ChainOfThoughtStep>
  <ChainOfThoughtStep title="Searched the web for next.js image cache key" status="complete">
    <ChainOfThoughtSources>
      <ChainOfThoughtSource href="https://nextjs.org/docs">Image component</ChainOfThoughtSource>
    </ChainOfThoughtSources>
  </ChainOfThoughtStep>
  <ChainOfThoughtStep title="Searched the code for cacheKey" status="complete">
    <ChainOfThoughtCode>next.config.ts</ChainOfThoughtCode>
  </ChainOfThoughtStep>
</ChainOfThought>`}
      />

      <h2 id="usage">{ru ? "Использование" : "Usage"}</h2>
      <p>
        {ru
          ? "Старый вызов с title и ChainOfThoughtStep по-прежнему работает. Варианты: default, minimal, timeline, detailed, card. Размеры: sm, md, lg. statusVariant neutral оставляет успешные шаги приглушёнными. expandAll и collapseAll раскрывают или сворачивают шаги, не сбрасывая корень."
          : "The existing title and ChainOfThoughtStep call still works. Variants are default, minimal, timeline, detailed, and card. Sizes are sm, md, and lg. statusVariant neutral keeps successful steps muted. expandAll and collapseAll change the steps and leave the root state alone."}
      </p>

      <Example
        id="collapsed"
        title="Collapsed"
        code={`<ChainOfThought title="Researched in 3 steps" status="complete">
  <ChainOfThoughtStep title="Read the build log for dpl_8Kx2" status="complete">
    <ChainOfThoughtCode>{log}</ChainOfThoughtCode>
  </ChainOfThoughtStep>
</ChainOfThought>`}
      >
        <ChainOfThought title="Researched in 3 steps" status="complete">
          <ChainOfThoughtStep title="Read the build log for dpl_8Kx2" status="complete">
            <ChainOfThoughtCode>{LOG}</ChainOfThoughtCode>
          </ChainOfThoughtStep>
        </ChainOfThought>
      </Example>

      <Example
        id="expanded"
        title="Expanded"
        code={`<ChainOfThought title="Researched in 2 steps" defaultOpen expandAll>
  <ChainOfThoughtStep title="Read the build log for dpl_8Kx2" defaultOpen>
    <ChainOfThoughtCode>{log}</ChainOfThoughtCode>
  </ChainOfThoughtStep>
  <ChainOfThoughtStep title="Searched the code for cacheKey" defaultOpen>
    <ChainOfThoughtCode>next.config.ts</ChainOfThoughtCode>
  </ChainOfThoughtStep>
</ChainOfThought>`}
      >
        <ChainOfThought title="Researched in 2 steps" defaultOpen>
          <ChainOfThoughtStep title="Read the build log for dpl_8Kx2" status="complete" defaultOpen>
            <ChainOfThoughtCode>{LOG}</ChainOfThoughtCode>
          </ChainOfThoughtStep>
          <ChainOfThoughtStep title="Searched the code for cacheKey" status="complete" defaultOpen>
            <ChainOfThoughtCode>next.config.ts</ChainOfThoughtCode>
          </ChainOfThoughtStep>
        </ChainOfThought>
      </Example>

      <Example
        id="streaming"
        title="Streaming"
        code={`<ChainOfThought title="Researching" status="running" defaultOpen shimmer autoOpenActive>
  <ChainOfThoughtStep title={streamedText} status="running" defaultOpen>
    <p>Waiting for the rest of the log.</p>
  </ChainOfThoughtStep>
</ChainOfThought>`}
      >
        <StreamingExample />
      </Example>

      <Example
        id="running"
        title="Running"
        code={`<ChainOfThought title="Researching" status="running" defaultOpen shimmer>
  <ChainOfThoughtStep title="Read the build log for dpl_8Kx2" status="running" defaultOpen />
</ChainOfThought>`}
      >
        <ChainOfThought title="Researching" status="running" defaultOpen shimmer>
          <ChainOfThoughtStep title="Read the build log for dpl_8Kx2" status="running" defaultOpen>
            <p>install…</p>
          </ChainOfThoughtStep>
        </ChainOfThought>
      </Example>

      <Example
        id="sources"
        title="With sources"
        code={`<ChainOfThoughtStep title="Searched the web for next.js image cache key" defaultOpen>
  <ChainOfThoughtSources>
    <ChainOfThoughtSource href="https://nextjs.org/docs">Image component</ChainOfThoughtSource>
  </ChainOfThoughtSources>
</ChainOfThoughtStep>`}
      >
        <ChainOfThought title="Researched in 1 step" defaultOpen>
          <ChainOfThoughtStep title="Searched the web for next.js image cache key" status="complete" defaultOpen>
            <ChainOfThoughtSources>
              <ChainOfThoughtSource href="https://nextjs.org/docs/app/api-reference/components/image">
                Image component · nextjs.org
              </ChainOfThoughtSource>
              <ChainOfThoughtSource href="https://vercel.com/docs/deployments/troubleshoot-a-build">
                Build cache · vercel.com
              </ChainOfThoughtSource>
            </ChainOfThoughtSources>
          </ChainOfThoughtStep>
        </ChainOfThought>
      </Example>

      <Example
        id="images"
        title="With images"
        code={`<ChainOfThoughtStep title="Captured the build chart" defaultOpen>
  <ChainOfThoughtImage src={chart} alt="Build time chart" />
</ChainOfThoughtStep>`}
      >
        <ChainOfThought title="Researched in 1 step" defaultOpen>
          <ChainOfThoughtStep title="Captured the build chart" status="complete" defaultOpen>
            <ChainOfThoughtImage src={previewSvg} alt="Build time chart" />
          </ChainOfThoughtStep>
        </ChainOfThought>
      </Example>

      <Example
        id="code"
        title="With code"
        code={`<ChainOfThoughtStep title="Read the build log for dpl_8Kx2" defaultOpen>
  <ChainOfThoughtCode>{log}</ChainOfThoughtCode>
</ChainOfThoughtStep>`}
      >
        <ChainOfThought title="Researched in 1 step" defaultOpen>
          <ChainOfThoughtStep title="Read the build log for dpl_8Kx2" status="complete" defaultOpen>
            <ChainOfThoughtCode>{LOG}</ChainOfThoughtCode>
          </ChainOfThoughtStep>
        </ChainOfThought>
      </Example>

      <Example
        id="tool-results"
        title="With tool results"
        code={`<ChainOfThoughtStep title="readBuildLog" defaultOpen>
  <ChainOfThoughtCode>{"{\\n  \\"deployment\\": \\"dpl_8Kx2\\"\\n}"}</ChainOfThoughtCode>
</ChainOfThoughtStep>`}
      >
        <ChainOfThought title="1 tool call" defaultOpen>
          <ChainOfThoughtStep title="readBuildLog" status="complete" badge="tool" defaultOpen>
            <ChainOfThoughtCode>{'{\n  "deployment": "dpl_8Kx2",\n  "images": "3m 52s"\n}'}</ChainOfThoughtCode>
          </ChainOfThoughtStep>
        </ChainOfThought>
      </Example>

      <Example
        id="nested"
        title="Nested steps"
        code={`<ChainOfThoughtStep title="Inspect the checkout app" defaultOpen>
  <ChainOfThoughtStep title="Open next.config.ts" />
  <ChainOfThoughtStep title="Open scripts/optimize-images.ts" />
</ChainOfThoughtStep>`}
      >
        <ChainOfThought title="Researched in 1 step" defaultOpen>
          <ChainOfThoughtStep title="Inspect the checkout app" status="complete" defaultOpen>
            <ChainOfThoughtStep title="Open next.config.ts" status="complete" />
            <ChainOfThoughtStep title="Open scripts/optimize-images.ts" status="complete" />
          </ChainOfThoughtStep>
        </ChainOfThought>
      </Example>

      <Example
        id="error"
        title="With error"
        code={`<ChainOfThoughtStep title="Read the build log for dpl_8Kx2" status="error" defaultOpen>
  <p>The log request timed out.</p>
</ChainOfThoughtStep>`}
      >
        <ChainOfThought title="Research failed" status="error" defaultOpen>
          <ChainOfThoughtStep title="Read the build log for dpl_8Kx2" status="error" defaultOpen>
            <p>The log request timed out.</p>
          </ChainOfThoughtStep>
        </ChainOfThought>
      </Example>

      <Example
        id="retry"
        title="With retry"
        code={`<ChainOfThoughtStep status={status} onRetry={() => setStatus("retrying")} retryLabel="Retry" defaultOpen>
  {status === "error" ? <p>The log request timed out.</p> : <ChainOfThoughtCode>{log}</ChainOfThoughtCode>}
</ChainOfThoughtStep>`}
      >
        <RetryExample />
      </Example>

      <Example
        id="controlled"
        title="Controlled"
        code={`const [open, setOpen] = useState(false);

<ChainOfThought title="Researched in 1 step" defaultOpen>
  <ChainOfThoughtStep title="Searched the code for cacheKey" open={open} onOpenChange={setOpen}>
    <ChainOfThoughtCode>next.config.ts</ChainOfThoughtCode>
  </ChainOfThoughtStep>
</ChainOfThought>`}
      >
        <ControlledExample />
      </Example>

      <Example
        id="multiple"
        title="Multiple expanded steps"
        code={`<ChainOfThought title="Researched in 2 steps" defaultOpen>
  <ChainOfThoughtStep title="Read the build log for dpl_8Kx2" defaultOpen>
    <ChainOfThoughtCode>{log}</ChainOfThoughtCode>
  </ChainOfThoughtStep>
  <ChainOfThoughtStep title="Searched the web for next.js image cache key" defaultOpen>
    <ChainOfThoughtSources>
      <ChainOfThoughtSource href="https://nextjs.org/docs">Image component</ChainOfThoughtSource>
    </ChainOfThoughtSources>
  </ChainOfThoughtStep>
</ChainOfThought>`}
      >
        <ChainOfThought title="Researched in 2 steps" defaultOpen>
          <ChainOfThoughtStep title="Read the build log for dpl_8Kx2" status="complete" defaultOpen>
            <ChainOfThoughtCode>{LOG}</ChainOfThoughtCode>
          </ChainOfThoughtStep>
          <ChainOfThoughtStep title="Searched the web for next.js image cache key" status="complete" defaultOpen>
            <ChainOfThoughtSources>
              <ChainOfThoughtSource href="https://nextjs.org/docs/app/api-reference/components/image">
                Image component · nextjs.org
              </ChainOfThoughtSource>
            </ChainOfThoughtSources>
          </ChainOfThoughtStep>
        </ChainOfThought>
      </Example>

      <Example
        id="compact"
        title="Compact"
        code={`<ChainOfThought title="Researched in 2 steps" size="sm" defaultOpen>
  <ChainOfThoughtStep title="Read the build log for dpl_8Kx2" />
  <ChainOfThoughtStep title="Searched the code for cacheKey" />
</ChainOfThought>`}
      >
        <ChainOfThought title="Researched in 2 steps" size="sm" defaultOpen>
          <ChainOfThoughtStep title="Read the build log for dpl_8Kx2" status="complete" />
          <ChainOfThoughtStep title="Searched the code for cacheKey" status="complete" />
        </ChainOfThought>
      </Example>
    </div>
  );
}
