"use client";

import * as React from "react";
import type { Column } from "@tanstack/react-table";
import { ArrowDown, ArrowUp, ArrowUpDown, EyeOff } from "@dsnewline/icons";
import { cn } from "@dsnewline/utils";
import { Button } from "../button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../dropdown-menu";

export type DataGridColumnHeaderProps<TData, TValue> = {
  column: Column<TData, TValue>;
  title: string;
  className?: string;
};

export function DataGridColumnHeader<TData, TValue>({
  column,
  title,
  className,
}: DataGridColumnHeaderProps<TData, TValue>) {
  const sorted = column.getIsSorted();
  const canSort = column.getCanSort();
  const canHide = column.getCanHide();

  if (!canSort && !canHide) {
    return <div className={cn("dsn-grid-column-title", className)}>{title}</div>;
  }

  return (
    <div className={cn("dsn-grid-column-header", className)}>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button type="button" variant="ghost" size="sm" className="dsn-grid-column-header-btn">
            <span>{title}</span>
            {sorted === "desc" ? (
              <ArrowDown />
            ) : sorted === "asc" ? (
              <ArrowUp />
            ) : canSort ? (
              <ArrowUpDown />
            ) : null}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start">
          {canSort ? (
            <>
              <DropdownMenuItem icon={<ArrowUp />} onSelect={() => column.toggleSorting(false)}>
                Asc
              </DropdownMenuItem>
              <DropdownMenuItem icon={<ArrowDown />} onSelect={() => column.toggleSorting(true)}>
                Desc
              </DropdownMenuItem>
              {sorted ? (
                <DropdownMenuItem onSelect={() => column.clearSorting()}>Clear</DropdownMenuItem>
              ) : null}
              {canHide ? <DropdownMenuSeparator /> : null}
            </>
          ) : null}
          {canHide ? (
            <DropdownMenuItem icon={<EyeOff />} onSelect={() => column.toggleVisibility(false)}>
              Hide
            </DropdownMenuItem>
          ) : null}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
