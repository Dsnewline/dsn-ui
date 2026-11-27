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
};

export const ToggleGroup = React.forwardRef<
  React.ComponentRef<typeof ToggleGroupPrimitive.Root>,
  ToggleGroupProps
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
ToggleGroupItem.displayName = ToggleGroupPrimitive.Item.displayName;