/**
 * Shared contracts so Model Selector, Prompt Input, Queue, and Suggestion
 * compose without SDK coupling. Agents implementing those AI Elements must
 * honor these shapes (extend freely, do not rename/break).
 */

export type AiModelCapability =
  | "text"
  | "vision"
  | "audio"
  | "video"
  | "tools"
  | "reasoning"
  | "code"
  | "json";

export type AiModelOption = {
  id: string;
  name: string;
  provider: string;
  description?: string;
  contextWindow?: number;
  inputPricePer1M?: number;
  outputPricePer1M?: number;
  capabilities?: AiModelCapability[];
  available?: boolean;
  custom?: boolean;
  logoUrl?: string;
  logo?: string;
};

export type PromptAttachment = {
  id: string;
  name: string;
  mimeType: string;
  size: number;
  url?: string;
  file?: File;
};

export type PromptSubmitPayload = {
  text: string;
  modelId?: string;
  attachments: PromptAttachment[];
};

export type SuggestionItem = {
  id: string;
  label: string;
  description?: string;
  category?: string;
  icon?: string;
  prompt?: string;
};

export type QueueItemStatus = "pending" | "running" | "paused" | "completed" | "cancelled" | "error";

export type QueueItemData = {
  id: string;
  content: string;
  modelId?: string;
  status: QueueItemStatus;
  priority?: "low" | "normal" | "high";
  attachments?: PromptAttachment[];
};
