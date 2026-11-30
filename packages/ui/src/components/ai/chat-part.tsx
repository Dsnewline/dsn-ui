"use client";

import type { ReactNode } from "react";
import type { ChatMessagePart, ChatToolPart } from "./transcript";
import { Message, MessageContent } from "./message";
import type { ChatMessage } from "./chat-provider";
import { Reasoning } from "./reasoning";
import { ChainOfThought, ChainOfThoughtStep } from "./chain-of-thought";
import { Sources } from "./sources";
import { InlineCitation } from "./inline-citation";
import { Tool } from "./tool";
import { Terminal } from "./terminal";
import { FileTree, FileTreeFile } from "./file-tree";
import { StackTrace } from "./stack-trace";
import { TestResults, TestResult } from "./test-results";
import { Task, TaskItem } from "./task";
import { Plan, PlanSteps, PlanStep } from "./plan";
import { Queue } from "./queue";
import { Subagent } from "./subagent";
import { Suggestions } from "./suggestion";
import { Confirmation } from "./confirmation";
import { Checkpoint } from "./checkpoint";
import { Context } from "./context";

export type ChatPartProps = {
  part: ChatMessagePart;
  renderTool?: (tool: ChatToolPart) => ReactNode;
  onSuggestion?: (text: string) => void;
  onDecision?: (id: string, approved: boolean) => void;
  onRestore?: (id: string) => void;
  labels?: {
    approve?: string;
    reject?: string;
    restore?: string;
    files?: string;
    reasoning?: string;
    context?: string;
  };
};

export type ChatMessageViewProps = Omit<ChatPartProps, "part"> & {
  message: ChatMessage;
  renderMessage?: (message: ChatMessage) => ReactNode;
  children?: ReactNode;
};

export function ChatMessageView({
  message,
  renderMessage,
  children,
  ...partProps
}: ChatMessageViewProps) {
  return (
    <Message role={message.role} data-chat-message-view="">
      {renderMessage ? (
        renderMessage(message)
      ) : (
        <>
          {message.attachments?.map((file) => (
            <span key={file.id} data-slot="chat-file">
              {file.name}
            </span>
          ))}
          {message.data?.map((part, i) => (
            <ChatPart key={i} part={part} {...partProps} />
          ))}
          {message.content &&
            (message.role === "assistant" ? (
              <MessageContent markdown={message.content} />
            ) : (
              <MessageContent>{message.content}</MessageContent>
            ))}
        </>
      )}
      {children}
    </Message>
  );
}

export function ChatPart({
  part,
  renderTool,
  onSuggestion,
  onDecision,
  onRestore,
  labels,
}: ChatPartProps) {
  switch (part.type) {
    case "text":
      return <MessageContent>{part.text}</MessageContent>;
    case "markdown":
      return <MessageContent markdown={part.text} />;
    case "image":
      return (
        <MessageContent>
          <img data-slot="chat-image" src={part.url} alt={part.alt ?? part.name ?? ""} loading="lazy" />
        </MessageContent>
      );
    case "attachment":
      return <span>{part.attachment.name}</span>;
    case "reasoning":
      return (
        <Reasoning
          title={part.title ?? labels?.reasoning ?? "Reasoning"}
          summary={part.text}
          status={part.status}
          duration={part.duration}
          startedAt={part.startedAt}
          streaming={part.streaming}
        />
      );
    case "chain-of-thought":
      return (
        <ChainOfThought title={part.title} status={part.status}>
          {part.steps.map((step, i) => (
            <ChainOfThoughtStep key={step.id ?? i} title={step.title} status={step.status}>
              {step.description}
            </ChainOfThoughtStep>
          ))}
        </ChainOfThought>
      );
    case "tool":
      return renderTool ? (
        renderTool(part)
      ) : (
        <Tool
          name={part.name}
          type={part.toolType}
          status={part.status}
          input={part.input}
          output={part.output}
          error={part.error}
        />
      );
    case "terminal":
      return <Terminal command={part.command} output={part.output} status={part.status} exitCode={part.exitCode} duration={part.duration} />;
    case "sources":
      return <Sources title={part.title} sources={part.items} />;
    case "citation":
      return <InlineCitation {...part} />;
    case "file-tree":
      return (
        <FileTree>
          {part.files.map((file) => (
            <FileTreeFile key={file} name={file} />
          ))}
        </FileTree>
      );
    case "stack-trace":
      return <StackTrace title={part.title} stack={part.frames} />;
    case "test-results":
      return (
        <TestResults title={part.title}>
          {part.tests.map((test) => (
            <TestResult key={test.name} {...test} />
          ))}
        </TestResults>
      );
    case "task":
      return (
        <Task title={part.title}>
          {part.items.map((item, i) => (
            <TaskItem key={i} {...item} />
          ))}
        </Task>
      );
    case "plan":
      return (
        <Plan title={part.title} variant="timeline">
          <PlanSteps>
            {part.steps.map((step, i) => (
              <PlanStep key={i} id={String(i)} {...step} />
            ))}
          </PlanSteps>
        </Plan>
      );
    case "queue":
      return (
        <Queue
          title={part.title}
          showAdd={false}
          items={part.items.map((item, i) => ({
            id: item.id ?? String(i),
            content: item.title,
            status: item.status === "complete" ? "completed" : (item.status ?? "pending"),
          }))}
        />
      );
    case "subagent":
      return (
        <Subagent name={part.name} status={part.status}>
          {part.text}
        </Subagent>
      );
    case "suggestions":
      return (
        <Suggestions
          items={part.items.map((label, i) => ({ id: String(i), label }))}
          onFill={onSuggestion}
        />
      );
    case "confirmation":
      return (
        <Confirmation
          title={part.title}
          description={part.description}
          state={part.state}
          approveLabel={labels?.approve ?? "Approve"}
          rejectLabel={labels?.reject ?? "Reject"}
          result={part.state}
          onApprove={onDecision && (() => onDecision(part.id, true))}
          onReject={onDecision && (() => onDecision(part.id, false))}
        />
      );
    case "checkpoint":
      return (
        <Checkpoint
          label={part.label}
          actionLabel={labels?.restore ?? "Restore"}
          timestamp={part.createdAt}
          onRestore={onRestore && (() => onRestore(part.id))}
          details={
            part.files?.length
              ? {
                  label: labels?.files ?? "Files",
                  content: part.files.map((f) => <div key={f.path}>{f.path}</div>),
                }
              : undefined
          }
        />
      );
    case "context":
      return (
        <Context
          label={part.label ?? labels?.context ?? "Context"}
          used={part.used}
          max={part.max}
        />
      );
  }
}
