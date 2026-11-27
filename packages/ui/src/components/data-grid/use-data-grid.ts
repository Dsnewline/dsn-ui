"use client";

import * as React from "react";
import {
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type ColumnFiltersState,
  type ColumnOrderState,
  type ColumnPinningState,
  type PaginationState,
  type RowSelectionState,
  type SortingState,
  type Table,
  type VisibilityState,
} from "@tanstack/react-table";
import type { DataGridCallbacks } from "./types";

export type UseDataGridOptions<TData> = {
  data: TData[];
  columns: ColumnDef<TData, unknown>[];
  getRowId?: (row: TData, index: number) => string;
  enableRowSelection?: boolean;
  enableMultiSort?: boolean;
  enableSorting?: boolean;
  enableFiltering?: boolean;
  enableColumnResizing?: boolean;
  manualPagination?: boolean;
  manualSorting?: boolean;
  manualFiltering?: boolean;
  pageCount?: number;
  initialState?: {
    sorting?: SortingState;
    columnFilters?: ColumnFiltersState;
    columnVisibility?: VisibilityState;
    columnOrder?: ColumnOrderState;
    columnPinning?: ColumnPinningState;
    rowSelection?: RowSelectionState;
    pagination?: PaginationState;
    globalFilter?: string;
  };
  state?: {
    sorting?: SortingState;
    columnFilters?: ColumnFiltersState;
    columnVisibility?: VisibilityState;
    columnOrder?: ColumnOrderState;
    columnPinning?: ColumnPinningState;
    rowSelection?: RowSelectionState;
    pagination?: PaginationState;
    globalFilter?: string;
  };
} & DataGridCallbacks<TData>;

export function useDataGrid<TData>({
  data,
  columns,
  getRowId,
  enableRowSelection = true,
  enableMultiSort = true,
  enableSorting = true,
  enableFiltering = true,
  enableColumnResizing = true,
  manualPagination = false,
  manualSorting = false,
  manualFiltering = false,
  pageCount,
  initialState,
  state,
  onSortingChange,
  onColumnFiltersChange,
  onColumnVisibilityChange,
  onColumnOrderChange,
  onColumnPinningChange,
  onRowSelectionChange,
  onPaginationChange,
  onGlobalFilterChange,
}: UseDataGridOptions<TData>): Table<TData> {
  const [sorting, setSorting] = React.useState<SortingState>(initialState?.sorting ?? []);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    initialState?.columnFilters ?? [],
  );
  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>(
    initialState?.columnVisibility ?? {},
  );
  const [columnOrder, setColumnOrder] = React.useState<ColumnOrderState>(
    initialState?.columnOrder ?? [],
  );
  const [columnPinning, setColumnPinning] = React.useState<ColumnPinningState>(
    initialState?.columnPinning ?? {},
  );
  const [rowSelection, setRowSelection] = React.useState<RowSelectionState>(
    initialState?.rowSelection ?? {},
  );
  const [pagination, setPagination] = React.useState<PaginationState>(
    initialState?.pagination ?? { pageIndex: 0, pageSize: 10 },
  );
  const [globalFilter, setGlobalFilter] = React.useState(initialState?.globalFilter ?? "");

  return useReactTable({
    data,
    columns,
    pageCount,
    getRowId,
    enableRowSelection,
    enableMultiSort,
    enableSorting,
    enableColumnFilters: enableFiltering,
    enableColumnResizing,
    columnResizeMode: "onChange",
    manualPagination,
    manualSorting,
    manualFiltering,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: enableSorting && !manualSorting ? getSortedRowModel() : undefined,
    getFilteredRowModel: enableFiltering && !manualFiltering ? getFilteredRowModel() : undefined,
    getPaginationRowModel: !manualPagination ? getPaginationRowModel() : undefined,
    onSortingChange: onSortingChange ?? setSorting,
    onColumnFiltersChange: onColumnFiltersChange ?? setColumnFilters,
    onColumnVisibilityChange: onColumnVisibilityChange ?? setColumnVisibility,
    onColumnOrderChange: onColumnOrderChange ?? setColumnOrder,
    onColumnPinningChange: onColumnPinningChange ?? setColumnPinning,
    onRowSelectionChange: onRowSelectionChange ?? setRowSelection,
    onPaginationChange: onPaginationChange ?? setPagination,
    onGlobalFilterChange: onGlobalFilterChange ?? setGlobalFilter,
    state: {
      sorting: state?.sorting ?? sorting,
      columnFilters: state?.columnFilters ?? columnFilters,
      columnVisibility: state?.columnVisibility ?? columnVisibility,
      columnOrder: state?.columnOrder ?? columnOrder,
      columnPinning: state?.columnPinning ?? columnPinning,
      rowSelection: state?.rowSelection ?? rowSelection,
      pagination: state?.pagination ?? pagination,
      globalFilter: state?.globalFilter ?? globalFilter,
    },
  });
}
