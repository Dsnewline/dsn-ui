import type { AiStatus } from "./disclosure";
import type { StackTraceFrameData } from "./stack-trace";
import type { TestStatus } from "./test-results";

export type ChatRole = "user" | "assistant" | "system" | "tool";

export type ChatMessageStatus = "pending" | "streaming" | "complete" | "error" | "stopped";

export type ChatFeedback = "up" | "down";

export type ChatAttachment = {
  id: string;
  name: string;
  mediaType?: string;
  url?: string;
  size?: number;
};

export type ChatMessageVersion = {
  id: string;
  text: string;
};

export type ChatSourceRef = {
  id?: string;
  href: string;
  title: string;
  description?: string;
  icon?: string;
  kind?: "web" | "document" | "file";
};

export type ChatReasoningPart = {
  type: "reasoning";
  title?: string;
  text: string;
  status?: "pending" | "running" | "complete" | "error";
  streaming?: boolean;
  startedAt?: number;
  duration?: string;
};

export type ChatChainPart = {
  type: "chain-of-thought";
  title?: string;
  status?: "pending" | "running" | "complete" | "error";
  steps: Array<{
    id?: string;
    title: string;
    description?: string;
    status?: "pending" | "running" | "complete" | "error";
  }>;
};

export type ChatSourcesPart = {
  type: "sources";
  title?: string;
  items: ChatSourceRef[];
};

export type ChatCitationPart = {
  type: "citation";
  index: number;
  href: string;
  title: string;
  description?: string;
  icon?: string;
  kind?: "web" | "document" | "file";
  sources?: ChatSourceRef[];
};

export type ChatToolPart = {
  type: "tool";
  id?: string;
  name: string;
  toolType?:
    | "terminal"
    | "web-search"
    | "file"
    | "api"
    | "database"
    | "code"
    | "image"
    | "mcp"
    | "browser"
    | "custom";
  status?:
    | "pending"
    | "running"
    | "streaming"
    | "success"
    | "complete"
    | "error"
    | "cancelled"
    | "approval-required";
  input?: unknown;
  output?: unknown;
  error?: string;
};

export type ChatTerminalPart = {
  type: "terminal";
  command: string;
  output?: string;
  status?: "running" | "success" | "error" | "cancelled";
  exitCode?: number;
  duration?: string;
};

export type ChatPlanPart = {
  type: "plan";
  title?: string;
  steps: Array<{ title: string; status?: "pending" | "running" | "complete" | "error" }>;
};

export type ChatQueuePart = {
  type: "queue";
  title?: string;
  items: Array<{
    id?: string;
    title: string;
    status?: "pending" | "running" | "complete" | "error";
    detail?: string;
  }>;
};

export type ChatSubagentPart = {
  type: "subagent";
  name: string;
  status?: "pending" | "running" | "complete" | "error";
  text?: string;
};

export type ChatSuggestionsPart = {
  type: "suggestions";
  items: string[];
};

export type ChatConfirmationState = "pending" | "approved" | "rejected" | "expired";

export type ChatConfirmationAction = "approve" | "reject" | "allow-once" | "always" | "cancel";

export type ChatConfirmationPart = {
  type: "confirmation";
  id: string;
  title: string;
  description?: string;
  kind?: "generic" | "terminal" | "file" | "api" | "mcp";
  state?: ChatConfirmationState;
  command?: string;
  arguments?: Record<string, unknown>;
  warning?: string;
};

export type ChatCheckpointFile = {
  path: string;
  additions?: number;
  deletions?: number;
  status?: "added" | "modified" | "deleted" | "renamed";
};

export type ChatCheckpointPart = {
  type: "checkpoint";
  id: string;
  label: string;
  createdAt?: string | number;
  files?: ChatCheckpointFile[];
};

export type ChatContextPart = {
  type: "context";
  label?: string;
  used: number;
  max: number;
  cost?: { amount: number; currency?: string };
};

export type ChatTextPart = { type: "text"; text: string };
export type ChatMarkdownPart = { type: "markdown"; text: string };
export type ChatImagePart = { type: "image"; url: string; alt?: string; name?: string };
export type ChatAttachmentPart = { type: "attachment"; attachment: ChatAttachment };

export type ChatMessagePart =
  | { type: "file-tree"; files: string[] }
  | { type: "stack-trace"; title: string; frames: StackTraceFrameData[] }
  | { type: "test-results"; title: string; tests: { name: string; status: TestStatus }[] }
  | { type: "task"; title: string; items: { title: string; status?: AiStatus }[] }
  | ChatTextPart
  | ChatMarkdownPart
  | ChatImagePart
  | ChatAttachmentPart
  | ChatReasoningPart
  | ChatChainPart
  | ChatSourcesPart
  | ChatCitationPart
  | ChatToolPart
  | ChatTerminalPart
  | ChatPlanPart
  | ChatQueuePart
  | ChatSubagentPart
  | ChatSuggestionsPart
  | ChatConfirmationPart
  | ChatCheckpointPart
  | ChatContextPart;

export type ChatTranscriptMessage = {
  id: string;
  role: ChatRole;
  status?: ChatMessageStatus;
  createdAt?: string | number;
  name?: string;
  parts: ChatMessagePart[];
  attachments?: ChatAttachment[];
  versions?: ChatMessageVersion[];
  activeVersionId?: string;
  feedback?: ChatFeedback | null;
  error?: string;
};

export type ChatSendPayload = {
  text: string;
  attachments?: ChatAttachment[];
};

export type ChatExperienceStatus = "ready" | "submitted" | "streaming" | "error";
