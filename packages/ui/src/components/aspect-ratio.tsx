"use client";

import * as React from "react";
import { cn } from "@dsnewline/utils";

export type AspectRatioProps = React.ComponentProps<"div"> & {
  /** width / height (e.g. `100 / 62`). */
  ratio?: number;
};

export function AspectRatio({
  ratio = 1,
  className,
  style,
  children,
  ...props
}: AspectRatioProps) {
  return (
    <div
      data-slot="aspect-ratio"
      className={cn("dsn-aspect-ratio", className)}
      style={{ ["--dsn-aspect" as string]: ratio, ...style }}
      {...props}
    >
      <div className="dsn-aspect-ratio-content">{children}</div>
    </div>
  );
}
