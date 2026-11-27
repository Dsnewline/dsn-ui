"use client";

import * as React from "react";
import { SearchX } from "@dsnewline/icons";
import { cn } from "@dsnewline/utils";
import { Skeleton } from "../skeleton";

export function DataGridEmpty({
  className,
  title = "No results",
  description,
  children,
}: {
  className?: string;
  title?: string;
  description?: string;
  children?: React.ReactNode;
}) {
  return (
    <div data-slot="data-grid-empty" className={cn("dsn-grid-empty", className)}>
      <SearchX className="dsn-grid-empty-icon" aria-hidden />
      <div className="dsn-grid-empty-title">{title}</div>
      {description ? <div className="dsn-grid-empty-description">{description}</div> : null}
      {children}
    </div>
  );
}

export function DataGridSkeleton({
  rows = 6,
  columns = 5,
  className,
}: {
  rows?: number;
  columns?: number;
  className?: string;
}) {
  return (
    <div data-slot="data-grid-skeleton" className={cn("dsn-grid-skeleton", className)}>
      <div className="dsn-grid-skeleton-head" style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
        {Array.from({ length: columns }, (_, index) => (
          <Skeleton key={`h-${index}`} height={12} width="70%" />
        ))}
      </div>
      {Array.from({ length: rows }, (_, row) => (
        <div
          key={row}
          className="dsn-grid-skeleton-row"
          style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}
        >
          {Array.from({ length: columns }, (_, col) => (
            <Skeleton key={col} height={14} width={col === 0 ? "80%" : "55%"} />
          ))}
        </div>
      ))}
    </div>
  );
}
