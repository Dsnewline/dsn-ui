"use client";

import * as React from "react";
import { cn } from "@dsnewline/utils";
import { Button } from "../button";

export type ConfirmationState = "pending" | "approved" | "rejected" | "cancelled" | "expired";

export function Confirmation({
  title,
  description,
  approveLabel,
  rejectLabel,
  onApprove,
  onReject,
  actions,
  children,
  state = "pending",
  result,
  className,
}: {
  title: React.ReactNode;
  description?: React.ReactNode;
  approveLabel: string;
  rejectLabel: string;
  onApprove?: () => void;
  onReject?: () => void;
  actions?: React.ReactNode;
  children?: React.ReactNode;
  state?: ConfirmationState;
  result?: React.ReactNode;
  className?: string;
}) {
  const titleId = React.useId();
  return (
    <div
      data-slot="confirmation"
      data-state={state}
      className={cn(className)}
      role="group"
      aria-labelledby={titleId}
    >
      <div data-slot="confirmation-copy">
        <p id={titleId} data-slot="confirmation-title">
          {title}
        </p>
        {description ? <p data-slot="confirmation-description">{description}</p> : null}
        {children}
      </div>
      {state === "pending" ? (
        <div data-slot="confirmation-actions">
          <Button type="button" variant="outline" size="sm" onClick={onReject} disabled={!onReject}>
            {rejectLabel}
          </Button>
          <Button type="button" size="sm" onClick={onApprove} disabled={!onApprove}>
            {approveLabel}
          </Button>
          {actions}
        </div>
      ) : (
        result != null && (
          <p data-slot="confirmation-result" role="status">
            {result}
          </p>
        )
      )}
    </div>
  );
}
