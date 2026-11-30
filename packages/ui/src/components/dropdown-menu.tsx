"use client";

import * as React from "react";
import * as DropdownMenuPrimitive from "@radix-ui/react-dropdown-menu";
import { Check, ChevronRight, Circle, Loader2, Search, X } from "@dsnewline/icons";
import { cn } from "@dsnewline/utils";
import { Switch } from "./switch";
import { Avatar, AvatarFallback, AvatarImage } from "./avatar";
import { Button } from "./button";

<<<<<<< HEAD
export function DropdownMenu({ modal = false, ...props }: React.ComponentProps<typeof DropdownMenuPrimitive.Root>) {
  return <DropdownMenuPrimitive.Root modal={modal} {...props} />;
}
=======
export const DropdownMenu = DropdownMenuPrimitive.Root;
>>>>>>> f81a7022d0b802f3075f4ba038bb01295a62613f
export const DropdownMenuTrigger = DropdownMenuPrimitive.Trigger;
export const DropdownMenuGroup = DropdownMenuPrimitive.Group;
export const DropdownMenuPortal = DropdownMenuPrimitive.Portal;
export const DropdownMenuSub = DropdownMenuPrimitive.Sub;
export const DropdownMenuRadioGroup = DropdownMenuPrimitive.RadioGroup;

export type DropdownMenuContentProps = React.ComponentPropsWithoutRef<
  typeof DropdownMenuPrimitive.Content
> & {
  /** Max height before internal scroll. */
  scrollable?: boolean | number;
  /** Mobile bottom-sheet presentation under ~640px. */
  mobileSheet?: boolean;
  /** Render without Portal (useful for docs / inline previews). */
  disablePortal?: boolean;
};

export const DropdownMenuContent = React.forwardRef<
  React.ComponentRef<typeof DropdownMenuPrimitive.Content>,
  DropdownMenuContentProps
>(
  (
    {
      className,
      sideOffset = 4,
      style,
      scrollable = true,
      mobileSheet = false,
      disablePortal = false,
      ...props
    },
    ref,
  ) => {
    const maxHeight =
      typeof scrollable === "number" ? `${scrollable}px` : scrollable ? "min(70vh, 22rem)" : undefined;

    const content = (
      <DropdownMenuPrimitive.Content
        ref={ref}
        data-slot="dropdown-menu-content"
        data-mobile-sheet={mobileSheet ? "true" : undefined}
        sideOffset={sideOffset}
        className={cn("dsn-dropdown-content dsn-scroll", className)}
        style={{
          maxHeight,
          ...style,
        }}
        {...props}
      />
    );

    if (disablePortal) return content;

    return <DropdownMenuPrimitive.Portal>{content}</DropdownMenuPrimitive.Portal>;
  },
);
DropdownMenuContent.displayName = "DropdownMenuContent";

export const DropdownMenuSubTrigger = React.forwardRef<
  React.ComponentRef<typeof DropdownMenuPrimitive.SubTrigger>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.SubTrigger> & {
    inset?: boolean;
    icon?: React.ReactNode;
  }
>(({ className, inset, icon, children, ...props }, ref) => (
  <DropdownMenuPrimitive.SubTrigger
    ref={ref}
    data-slot="dropdown-menu-sub-trigger"
    className={cn("dsn-dropdown-item dsn-dropdown-sub-trigger", inset && "is-inset", className)}
    {...props}
  >
    {icon ? <span className="dsn-dropdown-icon">{icon}</span> : null}
    <span className="dsn-dropdown-label">{children}</span>
    <ChevronRight className="dsn-dropdown-chevron" />
  </DropdownMenuPrimitive.SubTrigger>
));
DropdownMenuSubTrigger.displayName = "DropdownMenuSubTrigger";

export const DropdownMenuSubContent = React.forwardRef<
  React.ComponentRef<typeof DropdownMenuPrimitive.SubContent>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.SubContent>
>(({ className, ...props }, ref) => (
  <DropdownMenuPrimitive.SubContent
    ref={ref}
    data-slot="dropdown-menu-sub-content"
    className={cn("dsn-dropdown-content dsn-dropdown-sub-content dsn-scroll", className)}
    {...props}
  />
));
DropdownMenuSubContent.displayName = "DropdownMenuSubContent";

export type DropdownMenuItemProps = React.ComponentPropsWithoutRef<
  typeof DropdownMenuPrimitive.Item
> & {
  inset?: boolean;
  icon?: React.ReactNode;
  shortcut?: React.ReactNode;
  description?: React.ReactNode;
  destructive?: boolean;
  avatarSrc?: string;
  avatarFallback?: string;
};

export const DropdownMenuItem = React.forwardRef<
  React.ComponentRef<typeof DropdownMenuPrimitive.Item>,
  DropdownMenuItemProps
>(
  (
    {
      className,
      inset,
      icon,
      shortcut,
      description,
      destructive,
      avatarSrc,
      avatarFallback,
      children,
      ...props
    },
    ref,
  ) => (
    <DropdownMenuPrimitive.Item
      ref={ref}
      data-slot="dropdown-menu-item"
      data-destructive={destructive ? "true" : undefined}
      className={cn(
        "dsn-dropdown-item",
        inset && "is-inset",
        description && "is-rich",
        className,
      )}
      {...props}
    >
      {avatarSrc || avatarFallback ? (
        <Avatar size="xs" className="dsn-dropdown-avatar">
          {avatarSrc ? <AvatarImage src={avatarSrc} alt="" /> : null}
          <AvatarFallback>{avatarFallback ?? "?"}</AvatarFallback>
        </Avatar>
      ) : icon ? (
        <span className="dsn-dropdown-icon">{icon}</span>
      ) : null}
      <span className="dsn-dropdown-copy">
        <span className="dsn-dropdown-label">{children}</span>
        {description ? <span className="dsn-dropdown-description">{description}</span> : null}
      </span>
      {shortcut ? <DropdownMenuShortcut>{shortcut}</DropdownMenuShortcut> : null}
    </DropdownMenuPrimitive.Item>
  ),
);
DropdownMenuItem.displayName = "DropdownMenuItem";

export const DropdownMenuCheckboxItem = React.forwardRef<
  React.ComponentRef<typeof DropdownMenuPrimitive.CheckboxItem>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.CheckboxItem> & {
    icon?: React.ReactNode;
    description?: React.ReactNode;
  }
>(({ className, children, checked, icon, description, ...props }, ref) => (
  <DropdownMenuPrimitive.CheckboxItem
    ref={ref}
    data-slot="dropdown-menu-checkbox-item"
    className={cn("dsn-dropdown-item is-check", description && "is-rich", className)}
    checked={checked}
    {...props}
  >
    <span className="dsn-dropdown-indicator">
      <DropdownMenuPrimitive.ItemIndicator>
        <Check className="size-3.5" />
      </DropdownMenuPrimitive.ItemIndicator>
    </span>
    {icon ? <span className="dsn-dropdown-icon">{icon}</span> : null}
    <span className="dsn-dropdown-copy">
      <span className="dsn-dropdown-label">{children}</span>
      {description ? <span className="dsn-dropdown-description">{description}</span> : null}
    </span>
  </DropdownMenuPrimitive.CheckboxItem>
));
DropdownMenuCheckboxItem.displayName = "DropdownMenuCheckboxItem";

export const DropdownMenuRadioItem = React.forwardRef<
  React.ComponentRef<typeof DropdownMenuPrimitive.RadioItem>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.RadioItem> & {
    icon?: React.ReactNode;
    description?: React.ReactNode;
  }
>(({ className, children, icon, description, ...props }, ref) => (
  <DropdownMenuPrimitive.RadioItem
    ref={ref}
    data-slot="dropdown-menu-radio-item"
    className={cn("dsn-dropdown-item is-check", description && "is-rich", className)}
    {...props}
  >
    <span className="dsn-dropdown-indicator">
      <DropdownMenuPrimitive.ItemIndicator>
        <Circle className="size-2 fill-current" />
      </DropdownMenuPrimitive.ItemIndicator>
    </span>
    {icon ? <span className="dsn-dropdown-icon">{icon}</span> : null}
    <span className="dsn-dropdown-copy">
      <span className="dsn-dropdown-label">{children}</span>
      {description ? <span className="dsn-dropdown-description">{description}</span> : null}
    </span>
  </DropdownMenuPrimitive.RadioItem>
));
DropdownMenuRadioItem.displayName = "DropdownMenuRadioItem";

export type DropdownMenuSwitchItemProps = Omit<
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Item>,
  "onSelect"
> & {
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  description?: React.ReactNode;
  icon?: React.ReactNode;
};

export const DropdownMenuSwitchItem = React.forwardRef<
  React.ComponentRef<typeof DropdownMenuPrimitive.Item>,
  DropdownMenuSwitchItemProps
>(({ className, children, checked = false, onCheckedChange, description, icon, ...props }, ref) => (
  <DropdownMenuPrimitive.Item
    ref={ref}
    data-slot="dropdown-menu-switch-item"
    className={cn("dsn-dropdown-item is-rich", className)}
    onSelect={(event) => {
      event.preventDefault();
      onCheckedChange?.(!checked);
    }}
    {...props}
  >
    {icon ? <span className="dsn-dropdown-icon">{icon}</span> : null}
    <span className="dsn-dropdown-copy">
      <span className="dsn-dropdown-label">{children}</span>
      {description ? <span className="dsn-dropdown-description">{description}</span> : null}
    </span>
    <Switch
      size="sm"
      checked={checked}
      className="ml-auto"
      onCheckedChange={onCheckedChange}
      onClick={(event) => event.stopPropagation()}
    />
  </DropdownMenuPrimitive.Item>
));
DropdownMenuSwitchItem.displayName = "DropdownMenuSwitchItem";

export type DropdownMenuColorItemProps = React.ComponentPropsWithoutRef<
  typeof DropdownMenuPrimitive.Item
> & {
  color: string;
  selected?: boolean;
};

export const DropdownMenuColorItem = React.forwardRef<
  React.ComponentRef<typeof DropdownMenuPrimitive.Item>,
  DropdownMenuColorItemProps
>(({ className, color, selected, children, ...props }, ref) => (
  <DropdownMenuPrimitive.Item
    ref={ref}
    data-slot="dropdown-menu-color-item"
    className={cn("dsn-dropdown-item", className)}
    {...props}
  >
    <span className="dsn-dropdown-swatch" style={{ background: color }} aria-hidden />
    <span className="dsn-dropdown-label">{children}</span>
    {selected ? <Check className="ml-auto size-3.5 opacity-80" /> : null}
  </DropdownMenuPrimitive.Item>
));
DropdownMenuColorItem.displayName = "DropdownMenuColorItem";

export const DropdownMenuLabel = React.forwardRef<
  React.ComponentRef<typeof DropdownMenuPrimitive.Label>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Label> & { inset?: boolean }
>(({ className, inset, ...props }, ref) => (
  <DropdownMenuPrimitive.Label
    ref={ref}
    data-slot="dropdown-menu-label"
    className={cn("dsn-dropdown-section-label", inset && "is-inset", className)}
    {...props}
  />
));
DropdownMenuLabel.displayName = "DropdownMenuLabel";

export const DropdownMenuSeparator = React.forwardRef<
  React.ComponentRef<typeof DropdownMenuPrimitive.Separator>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <DropdownMenuPrimitive.Separator
    ref={ref}
    data-slot="dropdown-menu-separator"
    className={cn("dsn-dropdown-separator", className)}
    {...props}
  />
));
DropdownMenuSeparator.displayName = "DropdownMenuSeparator";

export function DropdownMenuShortcut({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span data-slot="dropdown-menu-shortcut" className={cn("dsn-dropdown-shortcut", className)} {...props} />
  );
}

export type DropdownMenuSearchProps = Omit<React.ComponentProps<"input">, "onChange"> & {
  value?: string;
  onValueChange?: (value: string) => void;
  onClear?: () => void;
};

export function DropdownMenuSearch({
  className,
  value,
  onValueChange,
  onClear,
  placeholder = "Search…",
  ...props
}: DropdownMenuSearchProps) {
  return (
    <div
      data-slot="dropdown-menu-search"
      className="dsn-dropdown-search"
      onKeyDown={(event) => event.stopPropagation()}
    >
      <Search className="dsn-dropdown-search-icon" aria-hidden />
      <input
        className={cn("dsn-dropdown-search-input", className)}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onValueChange?.(event.target.value)}
        {...props}
      />
      {value ? (
        <button
          type="button"
          className="dsn-dropdown-search-clear"
          aria-label="Clear search"
          onClick={() => {
            onValueChange?.("");
            onClear?.();
          }}
        >
          <X aria-hidden className="size-3.5" />
        </button>
      ) : null}
    </div>
  );
}

export function DropdownMenuEmpty({
  className,
  children = "Nothing found",
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div data-slot="dropdown-menu-empty" className={cn("dsn-dropdown-empty", className)} {...props}>
      {children}
    </div>
  );
}

export function DropdownMenuLoading({
  className,
  children = "Loading…",
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div data-slot="dropdown-menu-loading" className={cn("dsn-dropdown-loading", className)} {...props}>
      <Loader2 className="dsn-dropdown-spinner" aria-hidden />
      <span>{children}</span>
    </div>
  );
}

export type DropdownMenuFooterProps = React.ComponentProps<"div"> & {
  onApply?: () => void;
  onReset?: () => void;
  applyLabel?: string;
  resetLabel?: string;
  count?: number;
};

export function DropdownMenuFooter({
  className,
  onApply,
  onReset,
  applyLabel = "Apply",
  resetLabel = "Reset",
  count,
  children,
  ...props
}: DropdownMenuFooterProps) {
  return (
    <div data-slot="dropdown-menu-footer" className={cn("dsn-dropdown-footer", className)} {...props}>
      {children ?? (
        <>
          <span className="dsn-dropdown-footer-meta">
            {typeof count === "number" ? `${count} selected` : null}
          </span>
          <div className="dsn-dropdown-footer-actions">
            {onReset ? (
              <Button type="button" size="sm" variant="ghost" onClick={onReset}>
                {resetLabel}
              </Button>
            ) : null}
            {onApply ? (
              <Button type="button" size="sm" onClick={onApply}>
                {applyLabel}
              </Button>
            ) : null}
          </div>
        </>
      )}
    </div>
  );
}

export type DropdownMenuAccountProps = React.ComponentProps<"div"> & {
  name: string;
  email?: string;
  src?: string;
  fallback?: string;
};

export function DropdownMenuAccount({
  className,
  name,
  email,
  src,
  fallback,
  ...props
}: DropdownMenuAccountProps) {
  return (
    <div data-slot="dropdown-menu-account" className={cn("dsn-dropdown-account", className)} {...props}>
      <Avatar size="md" name={name} colorFromName>
        {src ? <AvatarImage src={src} alt={name} /> : null}
        <AvatarFallback name={fallback ?? name} />
      </Avatar>
      <div className="dsn-dropdown-account-copy">
        <div className="dsn-dropdown-account-name">{name}</div>
        {email ? <div className="dsn-dropdown-account-email">{email}</div> : null}
      </div>
    </div>
  );
}
