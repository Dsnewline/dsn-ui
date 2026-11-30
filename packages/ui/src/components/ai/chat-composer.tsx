"use client";

import * as React from "react";
import { BookOpen, Globe } from "@dsnewline/icons";
import { cn } from "@dsnewline/utils";
import { Toggle } from "../toggle";
import { PromptInput, type PromptInputProps, type PromptSubmitPayload } from "./prompt-input";

export type ChatComposerSubmitPayload = PromptSubmitPayload & {
  webSearch: boolean;
  deepResearch: boolean;
};

export type ChatComposerProps = Omit<PromptInputProps, "onSubmit"> & {
  webSearch?: boolean;
  defaultWebSearch?: boolean;
  onWebSearchChange?: (enabled: boolean) => void;
  webSearchLabel?: string;
  deepResearch?: boolean;
  defaultDeepResearch?: boolean;
  onDeepResearchChange?: (enabled: boolean) => void;
  deepResearchLabel?: string;
  errorMessage?: React.ReactNode;
  onSubmit?: (payload: ChatComposerSubmitPayload) => void;
};

export const ChatComposer = React.forwardRef<HTMLFormElement, ChatComposerProps>(
  function ChatComposer(
    {
      webSearch: webSearchProp,
      defaultWebSearch = false,
      onWebSearchChange,
      webSearchLabel = "Web search",
      deepResearch: deepResearchProp,
      defaultDeepResearch = false,
      onDeepResearchChange,
      deepResearchLabel = "Deep research",
      errorMessage,
      onSubmit,
      attachOnPaste = true,
      submitIconOnly = true,
      stopIconOnly = true,
      className,
      disabled,
      loading,
      status = "ready",
      footer,
      toolbarStart,
      textareaProps,
      ...props
    },
    ref,
  ) {
    const [localWebSearch, setLocalWebSearch] = React.useState(defaultWebSearch);
    const [localDeepResearch, setLocalDeepResearch] = React.useState(defaultDeepResearch);
    const webSearch = webSearchProp ?? localWebSearch;
    const deepResearch = deepResearchProp ?? localDeepResearch;
    const controlsDisabled = disabled || loading || status === "streaming" || status === "submitted";
    const errorId = React.useId();
    const error = errorMessage ?? (status === "error" ? "Couldn’t send the message." : null);
    const descriptionIds = [textareaProps?.["aria-describedby"], error ? errorId : undefined]
      .filter(Boolean)
      .join(" ");

    return (
      <PromptInput
        {...props}
        ref={ref}
        className={cn("dsn-chat-composer", className)}
        data-chat-composer=""
        disabled={disabled}
        loading={loading}
        status={status}
        attachOnPaste={attachOnPaste}
        submitIconOnly={submitIconOnly}
        stopIconOnly={stopIconOnly}
        textareaProps={{ ...textareaProps, "aria-describedby": descriptionIds || undefined }}
        onSubmit={onSubmit ? (payload) => onSubmit({ ...payload, webSearch, deepResearch }) : undefined}
        toolbarStart={
          <>
            <div data-slot="chat-composer-modes">
              <Toggle
                type="button"
                size="sm"
                pressed={webSearch}
                disabled={controlsDisabled}
                onPressedChange={(next) => {
                  if (webSearchProp === undefined) setLocalWebSearch(next);
                  onWebSearchChange?.(next);
                }}
                aria-label={webSearchLabel}
              >
                <Globe aria-hidden />
                <span>{webSearchLabel}</span>
              </Toggle>
              <Toggle
                type="button"
                size="sm"
                pressed={deepResearch}
                disabled={controlsDisabled}
                onPressedChange={(next) => {
                  if (deepResearchProp === undefined) setLocalDeepResearch(next);
                  onDeepResearchChange?.(next);
                }}
                aria-label={deepResearchLabel}
              >
                <BookOpen aria-hidden />
                <span>{deepResearchLabel}</span>
              </Toggle>
            </div>
            {toolbarStart}
          </>
        }
        footer={
          error || footer ? (
            <>
              {error ? <div id={errorId} data-slot="chat-composer-error" role="alert">{error}</div> : null}
              {footer}
            </>
          ) : undefined
        }
      />
    );
  },
);
