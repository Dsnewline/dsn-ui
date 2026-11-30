"use client";

import { MultiSelect, type MultiSelectOption, type MultiSelectProps } from "./multi-select";

export type ComboboxOption = MultiSelectOption;

export type ComboboxProps = Omit<
  MultiSelectProps,
  "multiple" | "value" | "defaultValue" | "onValueChange"
> & {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
};

export function Combobox({ value, defaultValue, onValueChange, ...props }: ComboboxProps) {
  const controlled = value !== undefined ? (value ? [value] : []) : undefined;

  return (
    <MultiSelect
      {...props}
      multiple={false}
      value={controlled}
      defaultValue={defaultValue ? [defaultValue] : undefined}
      onValueChange={(next) => {
        onValueChange?.(next[0] ?? "");
      }}
    />
  );
}
