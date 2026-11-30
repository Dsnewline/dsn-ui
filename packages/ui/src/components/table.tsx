"use client";

import * as React from "react";
import { cn } from "@dsnewline/utils";

export type TableSize = "xs" | "sm" | "md" | "lg" | "xl";
export type TableDensity = "compact" | "comfortable" | "spacious";
export type TableVariant =
  | "default"
  | "bordered"
  | "borderless"
  | "striped"
  | "minimal"
  | "elevated";

export type TableProps = React.ComponentProps<"table"> & {
  size?: TableSize;
  density?: TableDensity;
  variant?: TableVariant;
  hoverable?: boolean;
  stickyHeader?: boolean;
  /** Skip outer scroll frame (used inside DataGrid viewport). */
  unframed?: boolean;
};

export const Table = React.forwardRef<HTMLTableElement, TableProps>(
  (
    {
      className,
      size = "md",
      density = "comfortable",
      variant = "default",
      hoverable = false,
      stickyHeader = false,
      unframed = false,
      ...props
    },
    ref,
  ) => {
    const table = (
      <table
        ref={ref}
        data-slot="table"
        data-size={size}
        data-density={density}
        data-variant={variant}
        data-hoverable={hoverable ? "true" : undefined}
        data-sticky-header={stickyHeader ? "true" : undefined}
        className={cn("dsn-table", className)}
        {...props}
      />
    );

    if (unframed) return table;

    return (
      <div data-slot="table-frame" className="dsn-table-frame dsn-scroll">
        {table}
      </div>
    );
  },
);
Table.displayName = "Table";

export const TableHeader = React.forwardRef<
  HTMLTableSectionElement,
  React.ComponentProps<"thead">
>(({ className, ...props }, ref) => (
  <thead ref={ref} data-slot="table-header" className={cn("dsn-table-header", className)} {...props} />
));
TableHeader.displayName = "TableHeader";

export const TableBody = React.forwardRef<
  HTMLTableSectionElement,
  React.ComponentProps<"tbody">
>(({ className, ...props }, ref) => (
  <tbody ref={ref} data-slot="table-body" className={cn("dsn-table-body", className)} {...props} />
));
TableBody.displayName = "TableBody";

export const TableFooter = React.forwardRef<
  HTMLTableSectionElement,
  React.ComponentProps<"tfoot">
>(({ className, ...props }, ref) => (
  <tfoot ref={ref} data-slot="table-footer" className={cn("dsn-table-footer", className)} {...props} />
));
TableFooter.displayName = "TableFooter";

export const TableRow = React.forwardRef<
  HTMLTableRowElement,
  React.ComponentProps<"tr"> & {
    selected?: boolean;
    clickable?: boolean;
  }
>(({ className, selected, clickable, ...props }, ref) => (
  <tr
    ref={ref}
    data-slot="table-row"
    data-selected={selected ? "true" : undefined}
    data-clickable={clickable ? "true" : undefined}
    className={cn("dsn-table-row", className)}
    {...props}
  />
));
TableRow.displayName = "TableRow";

export const TableHead = React.forwardRef<
  HTMLTableCellElement,
  React.ComponentProps<"th"> & {
    align?: "left" | "center" | "right";
    sticky?: "left" | "right";
  }
>(({ className, align = "left", sticky, style, ...props }, ref) => (
  <th
    ref={ref}
    data-slot="table-head"
    data-align={align}
    data-sticky={sticky}
    className={cn("dsn-table-head", className)}
    style={style}
    {...props}
  />
));
TableHead.displayName = "TableHead";

export const TableCell = React.forwardRef<
  HTMLTableCellElement,
  React.ComponentProps<"td"> & {
    align?: "left" | "center" | "right";
    sticky?: "left" | "right";
    truncated?: boolean;
  }
>(({ className, align = "left", sticky, truncated, ...props }, ref) => (
  <td
    ref={ref}
    data-slot="table-cell"
    data-align={align}
    data-sticky={sticky}
    data-truncated={truncated ? "true" : undefined}
    className={cn("dsn-table-cell", className)}
    {...props}
  />
));
TableCell.displayName = "TableCell";

export const TableCaption = React.forwardRef<
  HTMLTableCaptionElement,
  React.ComponentProps<"caption">
>(({ className, ...props }, ref) => (
  <caption
    ref={ref}
    data-slot="table-caption"
    className={cn("dsn-table-caption", className)}
    {...props}
  />
));
TableCaption.displayName = "TableCaption";
