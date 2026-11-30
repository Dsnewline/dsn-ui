import type { ColumnDef, RowData, SortingState, ColumnFiltersState, VisibilityState, RowSelectionState, ColumnOrderState, ColumnPinningState, PaginationState, OnChangeFn } from "@tanstack/react-table";
import type { TableDensity, TableSize, TableVariant } from "../table";

export type DataGridAlign = "left" | "center" | "right";

export type DataGridColumnMeta = {
  align?: DataGridAlign;
  hideable?: boolean;
  truncatable?: boolean;
  sticky?: "left" | "right";
  label?: string;
};

declare module "@tanstack/react-table" {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  interface ColumnMeta<TData extends RowData, TValue> extends DataGridColumnMeta {}
}

export type DataGridColumnDef<TData> = ColumnDef<TData, unknown>;

export type DataGridDensity = TableDensity;
export type DataGridSize = TableSize;
export type DataGridVariant = TableVariant;

export type DataGridState = {
  sorting?: SortingState;
  columnFilters?: ColumnFiltersState;
  columnVisibility?: VisibilityState;
  columnOrder?: ColumnOrderState;
  columnPinning?: ColumnPinningState;
  rowSelection?: RowSelectionState;
  pagination?: PaginationState;
  globalFilter?: string;
};

export type DataGridCallbacks<TData> = {
  onSortingChange?: OnChangeFn<SortingState>;
  onColumnFiltersChange?: OnChangeFn<ColumnFiltersState>;
  onColumnVisibilityChange?: OnChangeFn<VisibilityState>;
  onColumnOrderChange?: OnChangeFn<ColumnOrderState>;
  onColumnPinningChange?: OnChangeFn<ColumnPinningState>;
  onRowSelectionChange?: OnChangeFn<RowSelectionState>;
  onPaginationChange?: OnChangeFn<PaginationState>;
  onGlobalFilterChange?: OnChangeFn<string>;
  onRowClick?: (row: TData) => void;
  onRowDoubleClick?: (row: TData) => void;
};

export type { SortingState, ColumnFiltersState, VisibilityState, RowSelectionState, ColumnOrderState, ColumnPinningState, PaginationState };
