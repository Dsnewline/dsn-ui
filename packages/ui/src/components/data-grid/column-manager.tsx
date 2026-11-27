"use client";

import * as React from "react";
import type { Table as TanStackTable } from "@tanstack/react-table";
import { Columns3, Eye, EyeOff } from "@dsnewline/icons";
import { cn } from "@dsnewline/utils";
import { Button } from "../button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../dropdown-menu";

export type DataGridColumnManagerProps<TData> = {
  table: TanStackTable<TData>;
  label?: string;
  showAllLabel?: string;
  hideAllLabel?: string;
  className?: string;
};

export function DataGridColumnManager<TData>({
  table,
  label = "Columns",
  showAllLabel = "Show all",
  hideAllLabel = "Hide all",
  className,
}: DataGridColumnManagerProps<TData>) {
  const hideable = table
    .getAllLeafColumns()
    .filter((column) => column.getCanHide() && column.id !== "select" && column.id !== "actions");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          type="button"
          size="sm"
          variant="outline"
          className={cn("dsn-grid-column-manager-trigger", className)}
        >
          <Columns3 />
          {label}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-[14rem]" scrollable={260}>
        <DropdownMenuLabel>{label}</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {hideable.map((column) => {
          const visible = column.getIsVisible();
          const title =
            (column.columnDef.meta?.label as string | undefined) ??
            (typeof column.columnDef.header === "string" ? column.columnDef.header : column.id);
          return (
            <DropdownMenuCheckboxItem
              key={column.id}
              checked={visible}
              onCheckedChange={(checked) => column.toggleVisibility(Boolean(checked))}
              onSelect={(event) => event.preventDefault()}
              icon={visible ? <Eye /> : <EyeOff />}
            >
              {title}
            </DropdownMenuCheckboxItem>
          );
        })}
        <DropdownMenuSeparator />
        <DropdownMenuCheckboxItem
          checked={hideable.every((column) => column.getIsVisible())}
          onCheckedChange={(checked) => {
            table.setColumnVisibility(
              Object.fromEntries(hideable.map((column) => [column.id, Boolean(checked)])),
            );
          }}
          onSelect={(event) => event.preventDefault()}
        >
          {hideable.every((column) => column.getIsVisible()) ? hideAllLabel : showAllLabel}
        </DropdownMenuCheckboxItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
