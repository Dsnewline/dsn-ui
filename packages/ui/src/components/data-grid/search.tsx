"use client";

import * as React from "react";
import { Search } from "@dsnewline/icons";
import { cn } from "@dsnewline/utils";
import { Input } from "../input";

export type DataGridSearchProps = {
  value: string;
  onValueChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  debounceMs?: number;
};

export function DataGridSearch({
  value,
  onValueChange,
  placeholder = "Search…",
  className,
  debounceMs = 200,
}: DataGridSearchProps) {
  const [local, setLocal] = React.useState(value);

  React.useEffect(() => {
    setLocal(value);
  }, [value]);

  React.useEffect(() => {
    const timer = window.setTimeout(() => {
      if (local !== value) onValueChange(local);
    }, debounceMs);
    return () => window.clearTimeout(timer);
  }, [local, value, onValueChange, debounceMs]);

  return (
    <div data-slot="data-grid-search" className={cn("dsn-grid-search", className)}>
      <Input
        value={local}
        onChange={(event) => setLocal(event.target.value)}
        placeholder={placeholder}
        before={<Search />}
        clearable
        onClear={() => {
          setLocal("");
          onValueChange("");
        }}
        className="dsn-grid-search-input"
      />
    </div>
  );
}
