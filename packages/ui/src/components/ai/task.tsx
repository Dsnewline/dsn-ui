"use client";

import * as React from "react";
import { cn } from "@dsnewline/utils";
import { AiDisclosure, AiStatusIcon, type AiStatus } from "./disclosure";

export function Task({
  title,
  status,
  defaultOpen,
  children,
  className,
}: {
  title: React.ReactNode;
  status?: AiStatus;
  defaultOpen?: boolean;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div data-slot="task" className={cn(className)}>
      <AiDisclosure title={title} status={status} defaultOpen={defaultOpen}>
        <ul data-slot="task-items">{children}</ul>
      </AiDisclosure>
    </div>
  );
}

export function TaskItem({
  title,
  status = "pending",
}: {
  title: React.ReactNode;
  status?: AiStatus;
}) {
  return (
    <li data-slot="task-item" data-status={status}>
      <AiStatusIcon status={status} />
      <span>{title}</span>
    </li>
  );
}
