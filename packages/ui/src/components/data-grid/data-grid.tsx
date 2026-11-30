"use client";

import * as React from "react";
import { flexRender, type ColumnDef } from "@tanstack/react-table";
import { useVirtualizer } from "@tanstack/react-virtual";
import {
  DndContext,
  PointerSensor,
  closestCenter,
  type DragEndEvent,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  horizontalListSortingStrategy,
  useSortable,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical } from "@dsnewline/icons";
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
import { DataGridEmpty, DataGridSkeleton } from "./empty";
import { DataGridPagination } from "./pagination";
import { DataGridToolbar } from "./toolbar";
import { useDataGrid, type UseDataGridOptions } from "./use-data-grid";

export type DataGridProps<TData> = {
  data: TData[];
  columns: ColumnDef<TData, unknown>[];
  getRowId?: (row: TData, index: number) => string;
  height?: number | string;
  estimateRowHeight?: number;
  overscan?: number;
  virtualized?: boolean;
  searchable?: boolean;
  searchPlaceholder?: string;
  selectable?: boolean;
  hideableColumns?: boolean;
  reorderableColumns?: boolean;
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
  footer?: React.ReactNode;
  onRowClick?: (row: TData) => void;
  onRowDoubleClick?: (row: TData) => void;
} & Pick<
  UseDataGridOptions<TData>,
  | "manualPagination"
  | "manualSorting"
  | "manualFiltering"
  | "pageCount"
  | "state"
  | "initialState"
  | "onSortingChange"
  | "onColumnFiltersChange"
  | "onColumnVisibilityChange"
  | "onColumnOrderChange"
  | "onRowSelectionChange"
  | "onPaginationChange"
  | "onGlobalFilterChange"
>;

function createSelectColumn<TData>(): ColumnDef<TData, unknown> {
  return {
    id: "select",
    size: 44,
    enableSorting: false,
    enableHiding: false,
    enableResizing: false,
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

function SortableHeader({
  id,
  children,
  enabled,
}: {
  id: string;
  children: React.ReactNode;
  enabled: boolean;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id,
    disabled: !enabled,
  });

  return (
    <div
      ref={setNodeRef}
      className={cn("dsn-grid-sortable-head", isDragging && "is-dragging")}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
      }}
    >
      {enabled ? (
        <button
          type="button"
          className="dsn-grid-drag-handle"
          aria-label="Reorder column"
          {...attributes}
          {...listeners}
        >
          <GripVertical />
        </button>
      ) : null}
      <div className="dsn-grid-sortable-head-content">{children}</div>
    </div>
  );
}

export function DataGrid<TData>({
  data,
  columns,
  getRowId,
  height = 420,
  estimateRowHeight = 44,
  overscan = 8,
  virtualized = true,
  searchable = true,
  searchPlaceholder,
  selectable = true,
  hideableColumns = true,
  reorderableColumns = true,
  pageSize = 25,
  pageSizeOptions = [10, 25, 50, 100],
  size = "md",
  density = "comfortable",
  variant = "default",
  hoverable = true,
  stickyHeader = true,
  loading = false,
  emptyTitle,
  emptyDescription,
  className,
  toolbar,
  footer,
  onRowClick,
  onRowDoubleClick,
  manualPagination,
  manualSorting,
  manualFiltering,
  pageCount,
  state,
  initialState,
  onSortingChange,
  onColumnFiltersChange,
  onColumnVisibilityChange,
  onColumnOrderChange,
  onRowSelectionChange,
  onPaginationChange,
  onGlobalFilterChange,
}: DataGridProps<TData>) {
  const resolvedColumns = React.useMemo(() => {
    const next = [...columns];
    if (selectable) next.unshift(createSelectColumn<TData>());
    return next;
  }, [columns, selectable]);

  const table = useDataGrid({
    data,
    columns: resolvedColumns,
    getRowId,
    enableRowSelection: selectable,
    enableColumnResizing: true,
    manualPagination,
    manualSorting,
    manualFiltering,
    pageCount,
    state,
    initialState: {
      pagination: { pageIndex: 0, pageSize },
      ...initialState,
    },
    onSortingChange,
    onColumnFiltersChange,
    onColumnVisibilityChange,
    onColumnOrderChange,
    onRowSelectionChange,
    onPaginationChange,
    onGlobalFilterChange,
  });

  const parentRef = React.useRef<HTMLDivElement | null>(null);
  const rows = table.getRowModel().rows;
  const columnOrder = table.getState().columnOrder;
  const leafColumns = table.getVisibleLeafColumns();
  const sortableIds = leafColumns.map((column) => column.id);

  React.useEffect(() => {
    if (!reorderableColumns) return;
    if (columnOrder.length) return;
    table.setColumnOrder(table.getAllLeafColumns().map((column) => column.id));
  }, [reorderableColumns, columnOrder.length, table]);

  const rowVirtualizer = useVirtualizer({
    count: rows.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => estimateRowHeight,
    overscan,
    enabled: virtualized,
  });

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }));

  const onDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const order = table.getState().columnOrder.length
      ? [...table.getState().columnOrder]
      : table.getAllLeafColumns().map((column) => column.id);
    const oldIndex = order.indexOf(String(active.id));
    const newIndex = order.indexOf(String(over.id));
    if (oldIndex < 0 || newIndex < 0) return;
    table.setColumnOrder(arrayMove(order, oldIndex, newIndex));
  };

  const virtualRows = virtualized ? rowVirtualizer.getVirtualItems() : null;
  const paddingTop = virtualRows?.length ? virtualRows[0]!.start : 0;
  const paddingBottom = virtualRows?.length
    ? rowVirtualizer.getTotalSize() - virtualRows[virtualRows.length - 1]!.end
    : 0;

  return (
    <div data-slot="data-grid" className={cn("dsn-data-grid", className)}>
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
        <DataGridSkeleton rows={8} columns={Math.min(columns.length + (selectable ? 1 : 0), 7)} />
      ) : (
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onDragEnd}>
          <div
            ref={parentRef}
            className="dsn-data-grid-viewport dsn-scroll"
            style={{ height }}
          >
            <Table
              size={size}
              density={density}
              variant={variant}
              hoverable={hoverable}
              stickyHeader={stickyHeader}
              unframed
              className="dsn-data-grid-table"
            >
              <TableHeader>
                {table.getHeaderGroups().map((headerGroup) => (
                  <TableRow key={headerGroup.id}>
                    <SortableContext
                      items={sortableIds}
                      strategy={horizontalListSortingStrategy}
                    >
                      {headerGroup.headers.map((header) => {
                        const align = header.column.columnDef.meta?.align ?? "left";
                        return (
                          <TableHead
                            key={header.id}
                            align={align}
                            sticky={header.column.columnDef.meta?.sticky}
                            style={{
                              width: header.getSize(),
                              position: "relative",
                            }}
                          >
                            <SortableHeader
                              id={header.column.id}
                              enabled={
                                reorderableColumns &&
                                header.column.id !== "select" &&
                                header.column.id !== "actions"
                              }
                            >
                              {header.isPlaceholder ? null : typeof header.column.columnDef
                                  .header === "string" ? (
                                <DataGridColumnHeader
                                  column={header.column}
                                  title={header.column.columnDef.header}
                                />
                              ) : (
                                flexRender(header.column.columnDef.header, header.getContext())
                              )}
                            </SortableHeader>
                            {header.column.getCanResize() ? (
                              <div
                                role="separator"
                                aria-orientation="vertical"
                                onMouseDown={header.getResizeHandler()}
                                onTouchStart={header.getResizeHandler()}
                                className={cn(
                                  "dsn-grid-resizer",
                                  header.column.getIsResizing() && "is-resizing",
                                )}
                              />
                            ) : null}
                          </TableHead>
                        );
                      })}
                    </SortableContext>
                  </TableRow>
                ))}
              </TableHeader>
              <TableBody>
                {rows.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={leafColumns.length}>
                      <DataGridEmpty title={emptyTitle} description={emptyDescription} />
                    </TableCell>
                  </TableRow>
                ) : virtualized && virtualRows ? (
                  <>
                    {paddingTop > 0 ? (
                      <tr aria-hidden>
                        <td style={{ height: paddingTop }} colSpan={leafColumns.length} />
                      </tr>
                    ) : null}
                    {virtualRows.map((virtualRow) => {
                      const row = rows[virtualRow.index]!;
                      return (
                        <TableRow
                          key={row.id}
                          selected={row.getIsSelected()}
                          clickable={Boolean(onRowClick || onRowDoubleClick)}
                          data-index={virtualRow.index}
                          ref={rowVirtualizer.measureElement}
                          onClick={() => onRowClick?.(row.original)}
                          onDoubleClick={() => onRowDoubleClick?.(row.original)}
                        >
                          {row.getVisibleCells().map((cell) => (
                            <TableCell
                              key={cell.id}
                              align={cell.column.columnDef.meta?.align ?? "left"}
                              sticky={cell.column.columnDef.meta?.sticky}
                              truncated={cell.column.columnDef.meta?.truncatable}
                              style={{ width: cell.column.getSize() }}
                            >
                              {flexRender(cell.column.columnDef.cell, cell.getContext())}
                            </TableCell>
                          ))}
                        </TableRow>
                      );
                    })}
                    {paddingBottom > 0 ? (
                      <tr aria-hidden>
                        <td style={{ height: paddingBottom }} colSpan={leafColumns.length} />
                      </tr>
                    ) : null}
                  </>
                ) : (
                  rows.map((row) => (
                    <TableRow
                      key={row.id}
                      selected={row.getIsSelected()}
                      clickable={Boolean(onRowClick || onRowDoubleClick)}
                      onClick={() => onRowClick?.(row.original)}
                      onDoubleClick={() => onRowDoubleClick?.(row.original)}
                    >
                      {row.getVisibleCells().map((cell) => (
                        <TableCell
                          key={cell.id}
                          align={cell.column.columnDef.meta?.align ?? "left"}
                          sticky={cell.column.columnDef.meta?.sticky}
                          truncated={cell.column.columnDef.meta?.truncatable}
                          style={{ width: cell.column.getSize() }}
                        >
                          {flexRender(cell.column.columnDef.cell, cell.getContext())}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </DndContext>
      )}

      {footer}
      {!manualPagination || typeof pageCount === "number" ? (
        <DataGridPagination
          pageIndex={table.getState().pagination.pageIndex}
          pageCount={manualPagination ? (pageCount ?? 1) : table.getPageCount()}
          pageSize={table.getState().pagination.pageSize}
          total={manualPagination ? undefined : table.getFilteredRowModel().rows.length}
          pageSizeOptions={pageSizeOptions}
          canPreviousPage={table.getCanPreviousPage()}
          canNextPage={table.getCanNextPage()}
          onPageChange={(pageIndex) => table.setPageIndex(pageIndex)}
          onPageSizeChange={(next) => table.setPageSize(next)}
        />
      ) : null}
    </div>
  );
}
