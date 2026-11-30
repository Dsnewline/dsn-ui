"use client";

import * as React from "react";
import type { Table as TanStackTable } from "@tanstack/react-table";
import { cn } from "@dsnewline/utils";
import { DataGridSearch } from "./search";
import { DataGridColumnManager } from "./column-manager";

export type DataGridToolbarProps<TData> = {
  table: TanStackTable<TData>;
  search?: string;
  onSearchChange?: (value: string) => void;
  searchPlaceholder?: string;
  children?: React.ReactNode;
  className?: string;
  showColumnManager?: boolean;
  columnManagerLabel?: string;
};

export function DataGridToolbar<TData>({
  table,
  search,
  onSearchChange,
  searchPlaceholder,
  children,
  className,
  showColumnManager = true,
  columnManagerLabel,
}: DataGridToolbarProps<TData>) {
  return (
    <div data-slot="data-grid-toolbar" className={cn("dsn-grid-toolbar", className)}>
      <div className="dsn-grid-toolbar-start">
        {onSearchChange ? (
          <DataGridSearch
            value={search ?? ""}
            onValueChange={onSearchChange}
            placeholder={searchPlaceholder}
          />
        ) : null}
        {children}
      </div>
      <div className="dsn-grid-toolbar-end">
        {showColumnManager ? (
          <DataGridColumnManager table={table} label={columnManagerLabel} />
        ) : null}
      </div>
    </div>
  );
}
