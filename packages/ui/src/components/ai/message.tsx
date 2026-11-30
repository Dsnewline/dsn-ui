"use client";

import * as React from "react";
import { cn } from "@dsnewline/utils";
import { MessageMarkdown } from "./message-markdown";

export type MessageRole = "user" | "assistant" | "system" | "tool";

export function Message({
  role = "assistant",
  className,
  ...props
}: React.ComponentProps<"div"> & { role?: MessageRole }) {
  return <div data-slot="message" data-role={role} className={cn(className)} {...props} />;
}

export function MessageContent({
  className,
  markdown,
  children,
  ...props
}: React.ComponentProps<"div"> & { markdown?: string }) {
  if (markdown !== undefined) {
    return (
      <div data-slot="message-content" className={cn(className)} {...props}>
        <MessageMarkdown source={markdown} />
        {children}
      </div>
    );
  }
  return (
    <div data-slot="message-content" className={cn(className)} {...props}>
      {children}
    </div>
  );
}
