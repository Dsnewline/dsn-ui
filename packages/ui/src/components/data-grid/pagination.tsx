"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "@dsnewline/icons";
import { cn } from "@dsnewline/utils";
import { Button } from "../button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../select";

export type DataGridPaginationProps = {
  pageIndex: number;
  pageCount: number;
  pageSize: number;
  total?: number;
  pageSizeOptions?: number[];
  canPreviousPage?: boolean;
  canNextPage?: boolean;
  onPageChange: (pageIndex: number) => void;
  onPageSizeChange?: (pageSize: number) => void;
  compact?: boolean;
  className?: string;
  labels?: {
    rowsPerPage?: string;
    of?: string;
    page?: string;
  };
};

export function DataGridPagination({
  pageIndex,
  pageCount,
  pageSize,
  total,
  pageSizeOptions = [10, 20, 50, 100],
  canPreviousPage = pageIndex > 0,
  canNextPage = pageIndex < Math.max(pageCount - 1, 0),
  onPageChange,
  onPageSizeChange,
  compact = false,
  className,
  labels,
}: DataGridPaginationProps) {
  const rowsLabel = labels?.rowsPerPage ?? "Rows";
  const ofLabel = labels?.of ?? "of";
  const pageLabel = labels?.page ?? "Page";

  return (
    <div data-slot="data-grid-pagination" className={cn("dsn-grid-pagination", compact && "is-compact", className)}>
      {onPageSizeChange ? (
        <div className="dsn-grid-pagination-size">
          <span className="dsn-grid-pagination-label">{rowsLabel}</span>
          <Select
            value={String(pageSize)}
            onValueChange={(value) => onPageSizeChange(Number(value))}
          >
            <SelectTrigger size="sm" className="w-[4.5rem]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {pageSizeOptions.map((option) => (
                <SelectItem key={option} value={String(option)}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      ) : null}

      <div className="dsn-grid-pagination-meta">
        {typeof total === "number" ? (
          <span>
            {Math.min(pageIndex * pageSize + 1, total)}–{Math.min((pageIndex + 1) * pageSize, total)} {ofLabel}{" "}
            {total}
          </span>
        ) : (
          <span>
            {pageLabel} {pageIndex + 1} {ofLabel} {Math.max(pageCount, 1)}
          </span>
        )}
      </div>

      <div className="dsn-grid-pagination-controls">
        {!compact ? (
          <Button
            type="button"
            size="icon-sm"
            variant="ghost"
            disabled={!canPreviousPage}
            aria-label="First page"
            onClick={() => onPageChange(0)}
          >
            <ChevronsLeft />
          </Button>
        ) : null}
        <Button
          type="button"
          size="icon-sm"
          variant="ghost"
          disabled={!canPreviousPage}
          aria-label="Previous page"
          onClick={() => onPageChange(Math.max(0, pageIndex - 1))}
        >
          <ChevronLeft />
        </Button>
        <Button
          type="button"
          size="icon-sm"
          variant="ghost"
          disabled={!canNextPage}
          aria-label="Next page"
          onClick={() => onPageChange(pageIndex + 1)}
        >
          <ChevronRight />
        </Button>
        {!compact ? (
          <Button
            type="button"
            size="icon-sm"
            variant="ghost"
            disabled={!canNextPage}
            aria-label="Last page"
            onClick={() => onPageChange(Math.max(pageCount - 1, 0))}
          >
            <ChevronsRight />
          </Button>
        ) : null}
      </div>
    </div>
  );
}
