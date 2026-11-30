"use client";

import * as React from "react";
import {
  File as FileIcon,
  ImageIcon,
  Loader2,
  Megaphone,
  Paperclip,
  Send,
  Settings,
  Square,
  X,
} from "@dsnewline/icons";
import { cn } from "@dsnewline/utils";
import { Button } from "../button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../dropdown-menu";
import { Textarea } from "../textarea";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../tooltip";
import { ModelSelector, type AiModelOption } from "./model-selector";

export type { AiModelCapability, AiModelOption } from "./model-selector";

/** Aligned with apps/docs/lib/ai-composer-contract.ts */
export type PromptAttachment = {
  id: string;
  name: string;
  mimeType: string;
  size: number;
  url?: string;
  file?: File;
};

/** Aligned with apps/docs/lib/ai-composer-contract.ts */
export type PromptSubmitPayload = {
  text: string;
  modelId?: string;
  attachments: PromptAttachment[];
};

export type PromptInputStatus = "ready" | "submitted" | "streaming" | "error";

export type PromptSubmitMode = "enter" | "mod+enter" | "none";

export type PromptToolOption = {
  id: string;
  label: React.ReactNode;
  description?: React.ReactNode;
  icon?: React.ReactNode;
  disabled?: boolean;
};

export type PromptVoiceAdapter = {
  listening: boolean;
  start: (helpers?: { onTranscript: (text: string) => void }) => void | Promise<void>;
  stop: () => void | Promise<void>;
};

export type PromptModelSelectorContext = {
  modelId?: string;
  models: AiModelOption[];
  onModelChange: (modelId: string) => void;
  disabled: boolean;
};

export type PromptInputProps = Omit<React.ComponentProps<"form">, "onSubmit" | "children"> & {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  attachments?: PromptAttachment[];
  defaultAttachments?: PromptAttachment[];
  onAttachmentsChange?: (attachments: PromptAttachment[]) => void;
  modelId?: string;
  defaultModelId?: string;
  onModelChange?: (modelId: string) => void;
  models?: AiModelOption[];
  /** Slot or render prop for ModelSelector / custom picker. */
  modelSelector?: React.ReactNode | ((ctx: PromptModelSelectorContext) => React.ReactNode);
  tools?: PromptToolOption[];
  onToolSelect?: (toolId: string) => void;
  toolsLabel?: string;
  voiceAdapter?: PromptVoiceAdapter;
  onVoiceTranscript?: (transcript: string) => void;
  onSubmit?: (payload: PromptSubmitPayload) => void;
  onStop?: () => void;
  status?: PromptInputStatus;
  submitMode?: PromptSubmitMode;
  placeholder?: string;
  disabled?: boolean;
  loading?: boolean;
  clearOnSubmit?: boolean;
  accept?: string;
  attachOnPaste?: boolean;
  multiple?: boolean;
  maxAttachments?: number;
  minRows?: number;
  maxRows?: number;
  submitLabel?: string;
  submitIconOnly?: boolean;
  stopLabel?: string;
  stopIconOnly?: boolean;
  attachLabel?: string;
  voiceLabel?: string;
  header?: React.ReactNode;
  footer?: React.ReactNode;
  before?: React.ReactNode;
  after?: React.ReactNode;
  toolbarStart?: React.ReactNode;
  textareaProps?: Omit<
    React.ComponentProps<"textarea">,
    "value" | "defaultValue" | "disabled" | "placeholder"
  >;
};

function createAttachmentId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `att_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

function matchesAccept(file: File, accept?: string) {
  const filters = accept?.toLowerCase().split(",").map((filter) => filter.trim()).filter(Boolean);
  if (!filters?.length) return true;
  const type = file.type.toLowerCase();
  return filters.some((filter) => {
    if (filter.startsWith(".")) return file.name.toLowerCase().endsWith(filter);
    if (filter.endsWith("/*")) return type.startsWith(filter.slice(0, -1));
    return type === filter;
  });
}

function formatBytes(size: number) {
  if (size < 1024) return `${size} B`;
  if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`;
  return `${(size / (1024 * 1024)).toFixed(1)} MB`;
}

function isBusyStatus(status?: PromptInputStatus) {
  return status === "streaming" || status === "submitted";
}

function useControllableState<T>(
  controlled: T | undefined,
  defaultValue: T,
  onChange?: (value: T) => void,
) {
  const [inner, setInner] = React.useState(defaultValue);
  const value = controlled !== undefined ? controlled : inner;
  const currentValue = React.useRef(value);
  React.useLayoutEffect(() => {
    currentValue.current = value;
  }, [value]);
  const setValue = React.useCallback(
    (next: T | ((prev: T) => T)) => {
      const resolved =
        typeof next === "function" ? (next as (prev: T) => T)(currentValue.current) : next;
      currentValue.current = resolved;
      if (controlled === undefined) setInner(resolved);
      onChange?.(resolved);
    },
    [controlled, onChange],
  );
  return [value, setValue] as const;
}

function AttachmentPreview({
  attachment,
  disabled,
  onRemove,
  removeLabel,
}: {
  attachment: PromptAttachment;
  disabled?: boolean;
  onRemove: () => void;
  removeLabel: string;
}) {
  const imageFile = attachment.mimeType.startsWith("image/") && !attachment.url
    ? attachment.file
    : undefined;
  const attachPreview = React.useCallback((image: HTMLImageElement | null) => {
    if (!image || !imageFile) return;
    const url = URL.createObjectURL(imageFile);
    image.src = url;
    return () => URL.revokeObjectURL(url);
  }, [imageFile]);
  const imageUrl = attachment.mimeType.startsWith("image/") ? attachment.url : undefined;
  const hasPreview = Boolean(imageUrl || (imageFile && typeof URL.createObjectURL === "function"));
  return (
    <div data-slot="prompt-input-attachment" data-type={hasPreview ? "image" : "file"}>
      {hasPreview ? (
        <img
          ref={attachPreview}
          data-slot="prompt-input-attachment-thumb"
          src={imageUrl}
          alt={attachment.name}
        />
      ) : (
        <span data-slot="prompt-input-attachment-icon" aria-hidden>
          {attachment.mimeType.startsWith("image/") ? <ImageIcon /> : <FileIcon />}
        </span>
      )}
      <div data-slot="prompt-input-attachment-meta">
        <span data-slot="prompt-input-attachment-name">{attachment.name}</span>
        <span data-slot="prompt-input-attachment-size">{formatBytes(attachment.size)}</span>
      </div>
      <Button
        type="button"
        size="icon-sm"
        variant="ghost"
        data-slot="prompt-input-attachment-remove"
        aria-label={`${removeLabel}: ${attachment.name}`}
        disabled={disabled}
        onClick={onRemove}
      >
        <X />
      </Button>
    </div>
  );
}

export const PromptInput = React.forwardRef<HTMLFormElement, PromptInputProps>(function PromptInput(
  {
    value,
    defaultValue = "",
    onValueChange,
    attachments: attachmentsProp,
    defaultAttachments = [],
    onAttachmentsChange,
    modelId: modelIdProp,
    defaultModelId,
    onModelChange,
    models = [],
    modelSelector,
    tools,
    onToolSelect,
    toolsLabel = "Tools",
    voiceAdapter,
    onVoiceTranscript,
    onSubmit,
    onStop,
    status = "ready",
    submitMode = "enter",
    placeholder,
    disabled = false,
    loading = false,
    clearOnSubmit = true,
    accept,
    attachOnPaste = false,
    multiple = true,
    maxAttachments,
    minRows = 1,
    maxRows = 8,
    submitLabel = "Send",
    submitIconOnly = false,
    stopLabel = "Stop",
    stopIconOnly = false,
    attachLabel = "Attach",
    voiceLabel = "Voice input",
    header,
    footer,
    before,
    after,
    toolbarStart,
    textareaProps,
    className,
    onDragEnter,
    onDragOver,
    onDragLeave,
    onDrop,
    onPaste,
    ...formProps
  },
  ref,
) {
  const [text, setText] = useControllableState(value, defaultValue, onValueChange);
  const [attachments, setAttachments] = useControllableState(
    attachmentsProp,
    defaultAttachments,
    onAttachmentsChange,
  );
  const [modelId, setModelId] = useControllableState(
    modelIdProp,
    defaultModelId ?? "",
    onModelChange,
  );
  const [dragging, setDragging] = React.useState(false);
  const dragDepth = React.useRef(0);
  const fileRef = React.useRef<HTMLInputElement>(null);
  const selectedModelId = modelId || models.find((model) => model.available !== false)?.id;

  const busy = isBusyStatus(status);
  const isDisabled = disabled || loading;
  const canSubmit = text.trim().length > 0 || attachments.length > 0;
  const showStop = busy && Boolean(onStop);

  const addFiles = React.useCallback(
    (fileList: FileList | File[]) => {
      if (isDisabled || busy) return;
      const files = Array.from(fileList).filter((file) => matchesAccept(file, accept));
      if (!files.length) return;
      setAttachments((prev) => {
        const remaining = maxAttachments == null ? files.length : Math.max(0, maxAttachments - prev.length);
        const incoming = files.slice(0, multiple ? remaining : Math.min(1, remaining));
        return [
          ...prev,
          ...incoming.map((file) => ({
            id: createAttachmentId(),
            name: file.name,
            mimeType: file.type || "application/octet-stream",
            size: file.size,
            file,
          })),
        ];
      });
    },
    [accept, busy, isDisabled, maxAttachments, multiple, setAttachments],
  );

  const removeAttachment = React.useCallback(
    (id: string) => {
      setAttachments((prev) => prev.filter((item) => item.id !== id));
    },
    [setAttachments],
  );

  const appendTranscript = React.useCallback(
    (transcript: string) => {
      const chunk = transcript.trim();
      if (!chunk) return;
      setText((prev) => (prev.trim() ? `${prev.trimEnd()} ${chunk}` : chunk));
      onVoiceTranscript?.(chunk);
    },
    [onVoiceTranscript, setText],
  );

  const submit = React.useCallback(() => {
    if (isDisabled || busy || !canSubmit || !onSubmit) return;
    const payload: PromptSubmitPayload = {
      text: text.trim(),
      modelId: selectedModelId,
      attachments: attachments.map((item) => ({ ...item })),
    };
    onSubmit(payload);
    if (clearOnSubmit) {
      setText("");
      setAttachments([]);
    }
  }, [
    attachments,
    busy,
    canSubmit,
    clearOnSubmit,
    isDisabled,
    onSubmit,
    selectedModelId,
    setAttachments,
    setText,
    text,
  ]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    textareaProps?.onKeyDown?.(event);
    if (event.defaultPrevented || event.nativeEvent.isComposing) return;
    if (event.key !== "Enter") return;

    if (submitMode === "enter" && !event.shiftKey) {
      event.preventDefault();
      submit();
      return;
    }
    if (submitMode === "mod+enter" && (event.metaKey || event.ctrlKey)) {
      event.preventDefault();
      submit();
    }
  };

  const handleDragEnter = (event: React.DragEvent<HTMLFormElement>) => {
    onDragEnter?.(event);
    if (event.defaultPrevented) return;
    if (isDisabled || busy) return;
    if (![...event.dataTransfer.types].includes("Files")) return;
    event.preventDefault();
    dragDepth.current += 1;
    setDragging(true);
  };

  const handleDragOver = (event: React.DragEvent<HTMLFormElement>) => {
    onDragOver?.(event);
    if (event.defaultPrevented) return;
    if (isDisabled || busy) return;
    if (![...event.dataTransfer.types].includes("Files")) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = "copy";
  };

  const handleDragLeave = (event: React.DragEvent<HTMLFormElement>) => {
    onDragLeave?.(event);
    dragDepth.current = Math.max(0, dragDepth.current - 1);
    if (dragDepth.current === 0) setDragging(false);
  };

  const handleDrop = (event: React.DragEvent<HTMLFormElement>) => {
    onDrop?.(event);
    dragDepth.current = 0;
    setDragging(false);
    if (event.defaultPrevented || !event.dataTransfer.files?.length) return;
    event.preventDefault();
    addFiles(event.dataTransfer.files);
  };

  const handlePaste = (event: React.ClipboardEvent<HTMLFormElement>) => {
    onPaste?.(event);
    if (!attachOnPaste || event.defaultPrevented || !event.clipboardData.files.length) return;
    addFiles(event.clipboardData.files);
    if (!event.clipboardData.getData("text/plain")) event.preventDefault();
  };

  const toggleVoice = async () => {
    if (!voiceAdapter || isDisabled) return;
    if (voiceAdapter.listening) {
      await voiceAdapter.stop();
      return;
    }
    await voiceAdapter.start({ onTranscript: appendTranscript });
  };

  const modelCtx: PromptModelSelectorContext = {
    modelId: selectedModelId,
    models,
    onModelChange: (id) => setModelId(id),
    disabled: isDisabled || busy,
  };

  const fieldLabel =
    textareaProps?.["aria-label"] ??
    (textareaProps?.["aria-labelledby"] ? undefined : (placeholder ?? "Prompt"));
  const resolvedModelSelector =
    typeof modelSelector === "function"
      ? modelSelector(modelCtx)
      : modelSelector !== undefined
        ? modelSelector
        : models.length > 0
          ? (
            <ModelSelector
              models={models}
              value={selectedModelId ?? ""}
              onValueChange={setModelId}
              disabled={isDisabled || busy}
              variant="dropdown"
              side="top"
            />
          )
          : null;

  return (
    <form
      ref={ref}
      data-slot="prompt-input"
      data-status={status}
      data-disabled={isDisabled ? "true" : "false"}
      data-loading={loading ? "true" : "false"}
      data-dragging={dragging ? "true" : "false"}
      data-listening={voiceAdapter?.listening ? "true" : "false"}
      className={cn(className)}
      onSubmit={(event) => {
        event.preventDefault();
        if (showStop) {
          onStop?.();
          return;
        }
        submit();
      }}
      onDragEnter={handleDragEnter}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onPaste={handlePaste}
      {...formProps}
    >
      {header ? <div data-slot="prompt-input-header">{header}</div> : null}

      {attachments.length > 0 ? (
        <div data-slot="prompt-input-attachments" className="dsn-scroll" role="list">
          {attachments.map((attachment) => (
            <div key={attachment.id} role="listitem">
              <AttachmentPreview
                attachment={attachment}
                disabled={isDisabled || busy}
                removeLabel="Remove"
                onRemove={() => removeAttachment(attachment.id)}
              />
            </div>
          ))}
        </div>
      ) : null}

      <div data-slot="prompt-input-body">
        {before}
        <Textarea
          {...textareaProps}
          onSubmit={undefined}
          onResize={undefined}
          autoResize
          animateResize
          variant="minimal"
          minRows={minRows}
          maxRows={maxRows}
          className={cn("dsn-scroll", textareaProps?.className)}
          data-slot="prompt-input-field"
          value={text}
          disabled={isDisabled}
          placeholder={placeholder}
          rows={minRows}
          aria-label={fieldLabel}
          onChange={(event) => {
            setText(event.target.value);
            textareaProps?.onChange?.(event);
          }}
          onKeyDown={handleKeyDown}
        />
        {after}
      </div>

      <div data-slot="prompt-input-toolbar">
        <div data-slot="prompt-input-toolbar-start">
          <input
            ref={fileRef}
            type="file"
            hidden
            multiple={multiple}
            accept={accept}
            tabIndex={-1}
            onChange={(event) => {
              if (event.target.files?.length) addFiles(event.target.files);
              event.currentTarget.value = "";
            }}
          />
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  type="button"
                  size="icon-sm"
                  variant="ghost"
                  data-slot="prompt-input-attach"
                  aria-label={attachLabel}
                  disabled={isDisabled || busy}
                  onClick={() => fileRef.current?.click()}
                >
                  <Paperclip />
                </Button>
              </TooltipTrigger>
              <TooltipContent>{attachLabel}</TooltipContent>
            </Tooltip>
          </TooltipProvider>

          {tools && tools.length > 0 ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  type="button"
                  size="icon-sm"
                  variant="ghost"
                  data-slot="prompt-input-tools"
                  aria-label={toolsLabel}
                  disabled={isDisabled || busy}
                >
                  <Settings />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" side="top" disablePortal>
                <DropdownMenuLabel>{toolsLabel}</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {tools.map((tool) => (
                  <DropdownMenuItem
                    key={tool.id}
                    disabled={tool.disabled}
                    icon={tool.icon}
                    description={tool.description}
                    onSelect={() => onToolSelect?.(tool.id)}
                  >
                    {tool.label}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          ) : null}

          {resolvedModelSelector ? (
            <div data-slot="prompt-input-model-slot">{resolvedModelSelector}</div>
          ) : null}
          {toolbarStart}
        </div>

        <div data-slot="prompt-input-toolbar-end">
          {voiceAdapter ? (
            <Button
              type="button"
              size="icon-sm"
              variant={voiceAdapter.listening ? "secondary" : "ghost"}
              data-slot="prompt-input-voice"
              data-listening={voiceAdapter.listening ? "true" : "false"}
              aria-label={voiceLabel}
              aria-pressed={voiceAdapter.listening}
              disabled={isDisabled || busy}
              onClick={() => void toggleVoice()}
            >
              <Megaphone />
            </Button>
          ) : null}

          {showStop ? (
            <Button
              type="button"
              size={stopIconOnly ? "icon-sm" : "sm"}
              variant="secondary"
              data-slot="prompt-input-stop"
              aria-label={stopLabel}
              disabled={disabled}
              onClick={() => onStop?.()}
            >
              <Square />
              {stopIconOnly ? null : stopLabel}
            </Button>
          ) : (
            <Button
              type="submit"
              size={submitIconOnly ? "icon-sm" : "sm"}
              data-slot="prompt-input-submit"
              aria-label={submitLabel}
              disabled={isDisabled || busy || !canSubmit || !onSubmit}
              loading={loading}
            >
              {loading ? <Loader2 /> : <Send />}
              {submitIconOnly ? null : submitLabel}
            </Button>
          )}
        </div>
      </div>

      {footer ? <div data-slot="prompt-input-footer">{footer}</div> : null}

      {dragging ? (
        <div data-slot="prompt-input-dropzone" aria-hidden>
          Drop files to attach
        </div>
      ) : null}
    </form>
  );
});

PromptInput.displayName = "PromptInput";

/* EXPORTS for coordinator — merge into packages/ui/src/index.ts:
export {
  PromptInput,
  type PromptInputProps,
  type PromptInputStatus,
  type PromptSubmitMode,
  type PromptSubmitPayload,
  type PromptAttachment,
  type PromptToolOption,
  type PromptVoiceAdapter,
  type PromptModelSelectorContext,
  type AiModelOption,
  type AiModelCapability,
} from "./components/ai/prompt-input";
*/
