export const aiElementPages = {
  "ai-elements": {
    title: "AI Elements",
    en: "Client components for agent transcripts: messages, tool calls, plans, and the surrounding chrome.",
    ru: "Клиентские компоненты для ленты агента: сообщения, вызовы инструментов, планы и оболочка вокруг них.",
  },
  "ai-elements/chain-of-thought": {
    title: "Chain of Thought",
    en: "A quiet timeline of agent actions inside an assistant message. Each step opens on its own.",
    ru: "Тихая шкала действий агента внутри сообщения ассистента. Каждый шаг раскрывается отдельно.",
    code: `import { ChainOfThought, ChainOfThoughtCode, ChainOfThoughtStep } from "@dsnewline/ui";

<ChainOfThought title="Researched in 3 steps" status="complete" defaultOpen>
  <ChainOfThoughtStep title="Read the build log for dpl_8Kx2" status="complete" defaultOpen>
    <ChainOfThoughtCode>{"install    41s\\ncompile    38s\\nimages   3m 52s"}</ChainOfThoughtCode>
  </ChainOfThoughtStep>
  <ChainOfThoughtStep title="Searched the web for next.js image cache key" status="complete" />
  <ChainOfThoughtStep title="Searched the code for cacheKey" status="complete" />
</ChainOfThought>`,
  },
  "ai-elements/chat": {
    title: "Chat",
    en: "A composable AI chat with a streaming transport, an anchored transcript, message parts, and a built-in composer. Includes twelve interactive scenarios.",
    ru: "Компоненты AI-чата с потоковым транспортом, привязкой прокрутки к сообщению и встроенным полем ввода. Двенадцать интерактивных сценариев.",
  },
  "ai-elements/checkpoint": {
    title: "Checkpoint",
    en: "A saved point in the thread with expandable details and optional confirmation before restore.",
    ru: "Контрольная точка в диалоге с раскрываемыми подробностями и подтверждением восстановления.",
    code: `import { Checkpoint } from "@dsnewline/ui";

<Checkpoint
  label="Saved after the plan"
  actionLabel="Restore"
  onRestore={restoreSavedVersion}
  details={{ label: "Changed files", content: <code>next.config.ts</code> }}
  confirmation={{
    title: "Restore checkpoint?",
    description: "Restore the saved version of the changed files.",
    cancelLabel: "Cancel",
  }}
/>`,
  },
  "ai-elements/confirmation": {
    title: "Confirmation",
    en: "Asks the user to approve or reject an action before it runs.",
    ru: "Спрашивает подтверждение или отказ до выполнения действия.",
    code: `import { Confirmation } from "@dsnewline/ui";

<Confirmation
  title="Delete the preview deployment?"
  approveLabel="Delete"
  rejectLabel="Keep"
  onApprove={approveDeletion}
  onReject={keepPreview}
/>`,
  },
  "ai-elements/context": {
    title: "Context",
    en: "Show token usage and disclose an application-supplied breakdown, cost, or warning.",
    ru: "Покажите расход токенов и предоставленные приложением разбивку, стоимость или предупреждение.",
    code: `import { Context } from "@dsnewline/ui";

<Context
  label="Context"
  used={18400}
  max={32000}
  variant="ring"
  details={{
    label: "Token usage",
    breakdown: [{ id: "messages", label: "Messages", tokens: 18400 }],
  }}
/>`,
  },
  "ai-elements/file-tree": {
    title: "File Tree",
    en: "A nested list of folders and files the agent is looking at.",
    ru: "Вложенный список папок и файлов, которые смотрит агент.",
    code: `import { FileTree, FileTreeFolder, FileTreeFile } from "@dsnewline/ui";

<FileTree>
  <FileTreeFolder name="app">
    <FileTreeFile name="page.tsx" selected={selected === "page.tsx"} onSelect={() => setSelected("page.tsx")} />
  </FileTreeFolder>
</FileTree>`,
  },
  "ai-elements/inline-citation": {
    title: "Inline Citation",
    en: "A numbered link that sits inside a sentence and points at a source.",
    ru: "Номерная ссылка внутри предложения, которая ведёт на источник.",
    code: `import { InlineCitation } from "@dsnewline/ui";

<p>
  Cache the image directory
  <InlineCitation index={1} href="https://nextjs.org/docs" title="Next.js docs" description="Image optimization" />
</p>`,
  },
  "ai-elements/message": {
    title: "Message",
    en: "One turn in a conversation. The role controls alignment and color.",
    ru: "Одна реплика в разговоре. Роль задаёт выравнивание и цвет.",
    code: `import { Message, MessageContent } from "@dsnewline/ui";

<Message role="user">
  <MessageContent>Why is the deploy slow?</MessageContent>
</Message>`,
  },
  "ai-elements/model-selector": {
    title: "Model Selector",
    en: "ChatGPT/Cursor-style model picker with providers, search, favorites, recent, pricing, and dropdown/popover/dialog variants.",
    ru: "Селектор моделей в стиле ChatGPT/Cursor: провайдеры, поиск, избранное, недавние, цена и варианты dropdown/popover/dialog.",
    code: `import { ModelSelector } from "@dsnewline/ui";

<ModelSelector
  models={[
    { id: "gpt-4.1", name: "GPT-4.1", provider: "OpenAI", capabilities: ["text", "vision", "tools"] },
    { id: "claude-sonnet", name: "Claude Sonnet", provider: "Anthropic", capabilities: ["text", "reasoning"] },
  ]}
  defaultValue="gpt-4.1"
  variant="dropdown"
/>`,
  },
  "ai-elements/plan": {
    title: "Plan",
    en: "Interactive agent plan with nested steps, checkboxes, progress, dependencies, and confirm/cancel.",
    ru: "Интерактивный план агента: вложенные шаги, чекбоксы, прогресс, зависимости, подтверждение и отмена.",
    code: `import { Plan, PlanStep } from "@dsnewline/ui";

<Plan title="Fix the image cache" onConfirm={run} onCancel={cancel}>
  <PlanStep id="read" title="Read the build log" status="completed" />
  <PlanStep id="key" title="Change the cache key" status="running" dependsOn={["read"]} />
</Plan>`,
  },
  "ai-elements/prompt-input": {
    title: "Prompt Input",
    en: "Chat composer with autosize, attachments, model/tools/voice slots, submit and stop.",
    ru: "Композер чата: автовысота, вложения, слоты модели/инструментов/голоса, отправка и стоп.",
    code: `import { PromptInput } from "@dsnewline/ui";

<PromptInput
  placeholder="Ask a question"
  onSubmit={(payload) => console.log(payload.text, payload.attachments)}
  onStop={() => abort()}
/>`,
  },
  "ai-elements/queue": {
    title: "Queue",
    en: "Cursor-style task queue with DnD reorder, priorities, pause/resume/cancel/retry.",
    ru: "Очередь задач в стиле Cursor: DnD, приоритеты, пауза/продолжить/отмена/повтор.",
    code: `import { Queue, queueItemFromSubmit } from "@dsnewline/ui";

<Queue
  defaultItems={items}
  onPause={pause}
  onResume={resume}
  onReorder={reorder}
/>`,
  },
  "ai-elements/reasoning": {
    title: "Reasoning",
    en: "A compact disclosure for a user-facing action summary. Hidden model reasoning stays out of the UI.",
    ru: "Компактное раскрытие пользовательской сводки действий. Скрытые рассуждения модели в интерфейс не попадают.",
    code: `import { Reasoning } from "@dsnewline/ui";

<Reasoning
  title="Thinking"
  summary="Scanning the checkout cache examples."
  status="complete"
  duration="1.5s"
/>`,
  },
  "ai-elements/sources": {
    title: "Sources",
    en: "Compact sources inside an assistant answer: numbered citations, favicons, and a short link list.",
    ru: "Компактные источники внутри ответа: нумерованные сноски, значки сайтов и короткий список ссылок.",
    code: `import { Sources, Source, SourcesCitation } from "@dsnewline/ui";

<p>
  Remote patterns define trusted hosts
  <SourcesCitation index={1} href="https://nextjs.org/docs" title="Image component" />.
</p>
<Sources title="2 sources" defaultOpen>
  <Source href="https://nextjs.org/docs" title="Next.js docs" />
</Sources>`,
  },
  "ai-elements/stack-trace": {
    title: "Stack Trace",
    en: "A nested error trace: file, line, call stack, the failing source line, and copy.",
    ru: "Вложенная трассировка ошибки: файл, строка, стек вызовов, проблемный код и копирование.",
    code: `import { StackTrace, StackTraceFrame } from "@dsnewline/ui";

<StackTrace title="TypeError" message="cache key is undefined" defaultOpen>
  <StackTraceFrame name="optimizeImages" file="scripts/optimize-images.ts" line={42} active />
</StackTrace>`,
  },
  "ai-elements/subagent": {
    title: "Subagent",
    en: "Child agents with a name, task, duration, and an action history that opens on its own.",
    ru: "Дочерние агенты с названием, задачей, длительностью и отдельно раскрываемой историей действий.",
    code: `import { Subagent, SubagentGroup } from "@dsnewline/ui";

<SubagentGroup parallel>
  <Subagent name="Research" task="Read the checkout log" status="complete" duration="1.2s" />
  <Subagent name="Tests" task="Run the cache suite" status="running" />
</SubagentGroup>`,
  },
  "ai-elements/suggestion": {
    title: "Suggestion",
    en: "Interactive prompt chips for empty chats and follow-ups after an answer. Fill Prompt Input or send via callbacks.",
    ru: "Интерактивные подсказки для пустого чата и follow-up после ответа. Заполняют Prompt Input или отправляют через callback.",
    code: `import { Suggestions, Suggestion } from "@dsnewline/ui";

<Suggestions
  variant="empty"
  appearance="card"
  layout="grid"
  items={items}
  action="fill"
  onFill={setPrompt}
  onSend={send}
/>`,
  },
  "ai-elements/task": {
    title: "Task",
    en: "A task with child items and a status for each item.",
    ru: "Задача с пунктами и статусом у каждого пункта.",
    code: `import { Task, TaskItem } from "@dsnewline/ui";

<Task title="Review the checkout deploy" status="running" defaultOpen>
  <TaskItem title="Read the log" status="complete" />
  <TaskItem title="Find the cache key" status="running" />
</Task>`,
  },
  "ai-elements/terminal": {
    title: "Terminal",
    en: "A shell command the agent runs. Compact Trace rows stream output into a rounded CodeBlock with ANSI, copy, and auto-scroll.",
    ru: "Команда агента в shell. Компактные строки Trace стримят вывод в скруглённый CodeBlock с ANSI, копированием и автопрокруткой.",
    code: `import { Terminal, TerminalGroup } from "@dsnewline/ui";

<TerminalGroup>
  <Terminal command="pnpm lint" status="success" output={lint} exitCode={0} />
  <Terminal command="pnpm build" status="success" output={build} duration="4.2s" defaultOpen />
</TerminalGroup>`,
  },
  "ai-elements/test-results": {
    title: "Test Results",
    en: "A compact test trace. The run, each group, and each failure open on their own. Passing tests stay muted, failures stay red.",
    ru: "Компактная шкала тестов. Прогон, группы и ошибки раскрываются отдельно. Успешные тесты приглушены, ошибки красные.",
    code: `import { TestResults, TestGroup, TestResult } from "@dsnewline/ui";

<TestResults title="4 tests, 1 failed" status="failed" defaultOpen>
  <TestGroup name="checkout" status="failed">
    <TestResult name="button renders" status="passed" duration="12ms" />
    <TestResult
      name="cache key"
      status="failed"
      duration="40ms"
      error="expected undefined to be checkout"
      stack="components/cache.test.tsx:18"
    />
  </TestGroup>
</TestResults>`,
  },
  "ai-elements/tool": {
    title: "Tool",
    en: "Tool calls inside an assistant message. Each call opens on its own, with a timeline, command output, and optional approval.",
    ru: "Вызовы инструментов внутри сообщения ассистента. Каждый вызов раскрывается отдельно: шкала, вывод команды и подтверждение.",
    code: `import { Tool, ToolGroup } from "@dsnewline/ui";

<ToolGroup>
  <Tool id="node" type="terminal" name="node --version" status="success" input="node --version" output="v22.14.0" defaultOpen />
  <Tool id="pnpm" type="terminal" name="pnpm --version" status="error" input="pnpm --version" error="command not found: pnpm" />
</ToolGroup>`,
  },
} as const;

export type AiElementSlug = keyof typeof aiElementPages;

export function isAiElementsSlug(slug: string): slug is AiElementSlug {
  return slug in aiElementPages;
}

export function aiElementsMeta(slug: string) {
  return isAiElementsSlug(slug) ? aiElementPages[slug] : undefined;
}
