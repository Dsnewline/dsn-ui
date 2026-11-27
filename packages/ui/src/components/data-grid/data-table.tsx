"use client";

import * as React from "react";
import { flexRender, type ColumnDef } from "@tanstack/react-table";
import { cn } from "@dsnewline/utils";
import { Checkbox } from "../checkbox";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  type TableDensity,
  type TableSize,
  type TableVariant,
} from "../table";
import { DataGridColumnHeader } from "./column-header";
import { DataGridColumnManager } from "./column-manager";
import { DataGridEmpty, DataGridSkeleton } from "./empty";
import { DataGridPagination } from "./pagination";
import { DataGridToolbar } from "./toolbar";
import { useDataGrid } from "./use-data-grid";

export type DataTableProps<TData> = {
  data: TData[];
  columns: ColumnDef<TData, unknown>[];
  getRowId?: (row: TData, index: number) => string;
  searchable?: boolean;
  searchPlaceholder?: string;
  selectable?: boolean;
  hideableColumns?: boolean;
  pageSize?: number;
  pageSizeOptions?: number[];
  size?: TableSize;
  density?: TableDensity;
  variant?: TableVariant;
  hoverable?: boolean;
  stickyHeader?: boolean;
  loading?: boolean;
  emptyTitle?: string;
  emptyDescription?: string;
  className?: string;
  toolbar?: React.ReactNode;
};

function createSelectColumn<TData>(): ColumnDef<TData, unknown> {
  return {
    id: "select",
    size: 40,
    enableSorting: false,
    enableHiding: false,
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected()
            ? true
            : table.getIsSomePageRowsSelected()
              ? "indeterminate"
              : false
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(value === true)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        disabled={!row.getCanSelect()}
        onCheckedChange={(value) => row.toggleSelected(value === true)}
        aria-label="Select row"
      />
    ),
  };
}

export function DataTable<TData>({
  data,
  columns,
  getRowId,
  searchable = true,
  searchPlaceholder,
  selectable = false,
  hideableColumns = true,
  pageSize = 10,
  pageSizeOptions,
  size = "md",
  density = "comfortable",
  variant = "default",
  hoverable = true,
  stickyHeader = false,
  loading = false,
  emptyTitle,
  emptyDescription,
  className,
  toolbar,
}: DataTableProps<TData>) {
  const resolvedColumns = React.useMemo(() => {
    const next = [...columns];
    if (selectable) next.unshift(createSelectColumn<TData>());
    return next.map((column) => {
      if (column.enableHiding === false) return column;
      return {
        ...column,
        enableHiding: column.enableHiding ?? true,
      };
    });
  }, [columns, selectable]);

  const table = useDataGrid({
    data,
    columns: resolvedColumns,
    getRowId,
    enableRowSelection: selectable,
    initialState: {
      pagination: { pageIndex: 0, pageSize },
    },
  });

  const rows = table.getRowModel().rows;

  return (
    <div data-slot="data-table" className={cn("dsn-data-table", className)}>
      <DataGridToolbar
        table={table}
        search={searchable ? (table.getState().globalFilter as string) : undefined}
        onSearchChange={searchable ? (value) => table.setGlobalFilter(value) : undefined}
        searchPlaceholder={searchPlaceholder}
        showColumnManager={hideableColumns}
      >
        {toolbar}
      </DataGridToolbar>

      {loading ? (
        <DataGridSkeleton rows={Math.min(pageSize, 8)} columns={Math.min(columns.length, 6)} />
      ) : (
        <Table
          size={size}
          density={density}
          variant={variant}
          hoverable={hoverable}
          stickyHeader={stickyHeader}
        >
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  const align = header.column.columnDef.meta?.align ?? "left";
                  return (
                    <TableHead
                      key={header.id}
                      align={align}
                      style={{ width: header.getSize() !== 150 ? header.getSize() : undefined }}
                    >
                      {header.isPlaceholder ? null : typeof header.column.columnDef.header ===
                        "string" ? (
                        <DataGridColumnHeader
                          column={header.column}
                          title={header.column.columnDef.header}
                        />
                      ) : (
                        flexRender(header.column.columnDef.header, header.getContext())
                      )}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {rows.length ? (
              rows.map((row) => (
                <TableRow key={row.id} selected={row.getIsSelected()}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell
                      key={cell.id}
                      align={cell.column.columnDef.meta?.align ?? "left"}
                      truncated={cell.column.columnDef.meta?.truncatable}
                    >
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={table.getVisibleLeafColumns().length}>
                  <DataGridEmpty title={emptyTitle} description={emptyDescription} />
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      )}

      <DataGridPagination
        pageIndex={table.getState().pagination.pageIndex}
        pageCount={table.getPageCount()}
        pageSize={table.getState().pagination.pageSize}
        total={table.getFilteredRowModel().rows.length}
        pageSizeOptions={pageSizeOptions}
        canPreviousPage={table.getCanPreviousPage()}
        canNextPage={table.getCanNextPage()}
        onPageChange={(pageIndex) => table.setPageIndex(pageIndex)}
        onPageSizeChange={(next) => table.setPageSize(next)}
      />
    </div>
  );
}

export { DataGridColumnManager };
