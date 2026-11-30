"use client";

import * as React from "react";
import * as ToggleGroupPrimitive from "@radix-ui/react-toggle-group";
import { cn } from "@dsnewline/utils";
import { type ToggleProps } from "./toggle";

const ToggleGroupContext = React.createContext<Pick<ToggleProps, "size" | "variant">>({
  size: "md",
  variant: "default",
});

export type ToggleGroupProps = React.ComponentPropsWithoutRef<typeof ToggleGroupPrimitive.Root> & {
  size?: ToggleProps["size"];
  variant?: ToggleProps["variant"];
<<<<<<< HEAD
  allowEmpty?: boolean;
  minSelected?: number;
  maxSelected?: number;
=======
>>>>>>> f81a7022d0b802f3075f4ba038bb01295a62613f
};

export const ToggleGroup = React.forwardRef<
  React.ComponentRef<typeof ToggleGroupPrimitive.Root>,
  ToggleGroupProps
<<<<<<< HEAD
>(
  (
    {
      allowEmpty = true,
      children,
      className,
      maxSelected = Number.POSITIVE_INFINITY,
      minSelected = 0,
      size = "md",
      variant = "default",
      ...props
    },
    ref,
  ) => {
    const [single, setSingle] = React.useState(
      props.type === "single" ? (props.defaultValue ?? "") : "",
    );
    const [multiple, setMultiple] = React.useState(
      props.type === "multiple" ? (props.defaultValue ?? []) : [],
    );
    const minimum = Math.max(allowEmpty ? 0 : 1, minSelected);
    const selectionProps =
      props.type === "single"
        ? {
            ...props,
            value: props.value ?? single,
            onValueChange(next: string) {
              if (!next && minimum > 0) return;
              if (props.value === undefined) setSingle(next);
              props.onValueChange?.(next);
            },
          }
        : {
            ...props,
            value: props.value ?? multiple,
            onValueChange(next: string[]) {
              const count = (props.value ?? multiple).length;
              if (
                (next.length < minimum && next.length < count) ||
                (next.length > maxSelected && next.length > count)
              ) {
                return;
              }
              if (props.value === undefined) setMultiple(next);
              props.onValueChange?.(next);
            },
          };

    return (
      <ToggleGroupPrimitive.Root
        ref={ref}
        data-slot="toggle-group"
        data-size={size}
        data-variant={variant}
        className={cn("dsn-toggle-group", className)}
        {...selectionProps}
      >
        <ToggleGroupContext.Provider value={{ size, variant }}>
          {children}
        </ToggleGroupContext.Provider>
      </ToggleGroupPrimitive.Root>
    );
  },
);
ToggleGroup.displayName = ToggleGroupPrimitive.Root.displayName;

export type ToggleGroupItemProps = React.ComponentPropsWithoutRef<
  typeof ToggleGroupPrimitive.Item
> &
=======
>(({ className, size = "md", variant = "default", children, ...props }, ref) => (
  <ToggleGroupPrimitive.Root
    ref={ref}
    data-slot="toggle-group"
    data-size={size}
    data-variant={variant}
    className={cn("dsn-toggle-group", className)}
    {...props}
  >
    <ToggleGroupContext.Provider value={{ size, variant }}>{children}</ToggleGroupContext.Provider>
  </ToggleGroupPrimitive.Root>
));
ToggleGroup.displayName = ToggleGroupPrimitive.Root.displayName;

export type ToggleGroupItemProps = React.ComponentPropsWithoutRef<typeof ToggleGroupPrimitive.Item> &
>>>>>>> f81a7022d0b802f3075f4ba038bb01295a62613f
  Pick<ToggleProps, "size" | "variant">;

export const ToggleGroupItem = React.forwardRef<
  React.ComponentRef<typeof ToggleGroupPrimitive.Item>,
  ToggleGroupItemProps
>(({ className, size: sizeProp, variant: variantProp, children, ...props }, ref) => {
  const ctx = React.useContext(ToggleGroupContext);
  const size = sizeProp ?? ctx.size;
  const variant = variantProp ?? ctx.variant;

  return (
    <ToggleGroupPrimitive.Item
      ref={ref}
      data-slot="toggle-group-item"
      data-size={size}
      data-variant={variant}
      className={cn("dsn-toggle", "dsn-toggle-group-item", className)}
      {...props}
    >
      {children}
    </ToggleGroupPrimitive.Item>
  );
});
<<<<<<< HEAD
ToggleGroupItem.displayName = ToggleGroupPrimitive.Item.displayName;
=======
ToggleGroupItem.displayName = ToggleGroupPrimitive.Item.displayName;
>>>>>>> f81a7022d0b802f3075f4ba038bb01295a62613f
