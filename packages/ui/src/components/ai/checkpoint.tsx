"use client";

import * as React from "react";
import { cn } from "@dsnewline/utils";
import { Button } from "../button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
  DialogTrigger,
} from "../dialog";

export function Checkpoint({
  label,
  actionLabel,
  onRestore,
  timestamp,
  details,
  confirmation,
  className,
}: {
  label: React.ReactNode;
  actionLabel?: string;
  onRestore?: () => void;
  timestamp?: React.ReactNode;
  details?: { label: string; content: React.ReactNode };
  confirmation?: { title: React.ReactNode; description: React.ReactNode; cancelLabel: string };
  className?: string;
}) {
  const restore = (
    <Button
      type="button"
      variant="outline"
      size="sm"
      disabled={!onRestore}
      onClick={confirmation ? undefined : onRestore}
    >
      {actionLabel}
    </Button>
  );

  return (
    <div data-slot="checkpoint" className={cn(className)}>
      <div>
        <span data-slot="checkpoint-label">{label}</span>
        {timestamp && <span className="text-muted-foreground ms-2 text-xs">{timestamp}</span>}
        {details && (
          <details className="mt-1 text-xs">
            <summary className="cursor-pointer">{details.label}</summary>
            {details.content}
          </details>
        )}
      </div>
      {actionLabel ? (
        confirmation ? (
          <Dialog>
            <DialogTrigger asChild>{restore}</DialogTrigger>
            <DialogContent>
              <DialogTitle>{confirmation.title}</DialogTitle>
              <DialogDescription>{confirmation.description}</DialogDescription>
              <DialogFooter>
                <DialogClose asChild>
                  <Button type="button" variant="outline">
                    {confirmation.cancelLabel}
                  </Button>
                </DialogClose>
                <DialogClose asChild>
                  <Button type="button" onClick={onRestore}>
                    {actionLabel}
                  </Button>
                </DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        ) : (
          restore
        )
      ) : null}
    </div>
  );
}
