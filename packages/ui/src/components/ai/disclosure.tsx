"use client";

import * as React from "react";
import { AlertCircle, Check, ChevronDown, Circle, Loader2 } from "@dsnewline/icons";
import { cn } from "@dsnewline/utils";

export type AiStatus = "pending" | "running" | "complete" | "error";

export function AiStatusIcon({ status = "complete" }: { status?: AiStatus }) {
  const Icon =
    status === "running" ? Loader2 : status === "error" ? AlertCircle : status === "pending" ? Circle : Check;

  return (
    <span data-slot="ai-status" data-status={status} aria-hidden>
      <Icon />
    </span>
  );
}

export function AiDisclosure({
  title,
  status,
  defaultOpen = false,
  open,
  onOpenChange,
  children,
  className,
}: {
  title: React.ReactNode;
  status?: AiStatus;
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children?: React.ReactNode;
  className?: string;
}) {
  const [inner, setInner] = React.useState(defaultOpen);
  const isOpen = open ?? inner;

  return (
    <div data-slot="ai-disclosure" data-state={isOpen ? "open" : "closed"} className={cn(className)}>
      <button
        type="button"
        data-slot="ai-disclosure-trigger"
        aria-expanded={isOpen}
        onClick={() => {
          const next = !isOpen;
          onOpenChange?.(next);
          if (open === undefined) setInner(next);
        }}
      >
        {status ? <AiStatusIcon status={status} /> : null}
        <span data-slot="ai-disclosure-title">{title}</span>
        <ChevronDown data-slot="ai-chevron" />
      </button>
      {isOpen ? <div data-slot="ai-disclosure-content">{children}</div> : null}
    </div>
  );
}
