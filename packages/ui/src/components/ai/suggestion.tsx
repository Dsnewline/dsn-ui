"use client";

import * as React from "react";
import {
  BookOpen,
  Command,
  File,
  Globe,
  Pencil,
  Search,
  Star,
  Terminal,
  type LucideIcon,
} from "@dsnewline/icons";
import { cn } from "@dsnewline/utils";
import { Badge } from "../badge";
import { Skeleton } from "../skeleton";

/**
 * Named exports for coordinator (`packages/ui/src/index.ts`):
 * Suggestions, Suggestion, SuggestionSkeleton, SuggestionCategory,
 * suggestionPrompt, type SuggestionItem, type SuggestionsProps,
 * type SuggestionProps, type SuggestionsVariant, type SuggestionsAppearance,
 * type SuggestionsLayout, type SuggestionAction.
 */

/** Matches `SuggestionItem` in `apps/docs/lib/ai-composer-contract.ts` (extend freely). */
export type SuggestionItem = {
  id: string;
  label: string;
  description?: string;
  category?: string;
  /** Icon key (`search`, `code`, …) or image URL. */
  icon?: string;
  /** Text filled into Prompt Input; falls back to `label`. */
  prompt?: string;
};

export type SuggestionsVariant = "empty" | "chips";
export type SuggestionsAppearance = "button" | "card" | "chip";
export type SuggestionsLayout = "wrap" | "scroll" | "grid";
export type SuggestionAction = "fill" | "send" | "select";

export type SuggestionSlotProps = {
  root?: React.ComponentProps<"div">;
  title?: React.ComponentProps<"div">;
  viewport?: React.ComponentProps<"div">;
  list?: React.ComponentProps<"div">;
  category?: React.ComponentProps<"div">;
  item?: Omit<React.ComponentProps<"button">, "onClick" | "disabled">;
  icon?: React.ComponentProps<"span">;
  body?: React.ComponentProps<"span">;
};

export type SuggestionsProps = Omit<React.ComponentProps<"div">, "onSelect" | "children"> & {
  items?: SuggestionItem[];
  children?: React.ReactNode;
  /** Accessible name for the suggestion group. */
  label?: string;
  title?: React.ReactNode;
  /** `empty` = starter prompts; `chips` = post-answer follow-ups. */
  variant?: SuggestionsVariant;
  appearance?: SuggestionsAppearance;
  layout?: SuggestionsLayout;
  /** Group items that share `category`. */
  groupByCategory?: boolean;
  loading?: boolean;
  skeletonCount?: number;
  /** Controlled selected item id. */
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (id: string | null) => void;
  /** Always fired with the full item when activated. */
  onSelect?: (item: SuggestionItem) => void;
  /** Fill Prompt Input text (`item.prompt ?? item.label`). */
  onFill?: (prompt: string) => void;
  /** Send immediately (parent submits to the model). */
  onSend?: (item: SuggestionItem) => void;
  /**
   * Default activation mode when both fill/send handlers exist.
   * - `fill` → `onSelect` + `onFill`
   * - `send` → `onSelect` + `onSend`
   * - `select` → `onSelect` only
   */
  action?: SuggestionAction;
  disabled?: boolean;
  /** Optional native props for the structural slots. */
  slotProps?: SuggestionSlotProps;
};

export type SuggestionProps = Omit<
  React.ComponentProps<"button">,
  "onSelect" | "value" | "children" | "id"
> & {
  item?: SuggestionItem;
  id?: string;
  label?: React.ReactNode;
  description?: React.ReactNode;
  category?: string;
  icon?: React.ReactNode;
  prompt?: string;
  appearance?: SuggestionsAppearance;
  selected?: boolean;
  onSelect?: (item: SuggestionItem) => void;
  onFill?: (prompt: string) => void;
  onSend?: (item: SuggestionItem) => void;
  action?: SuggestionAction;
  children?: React.ReactNode;
  slotProps?: Pick<SuggestionSlotProps, "item" | "icon" | "body">;
};

export type SuggestionSkeletonProps = React.ComponentProps<"div"> & {
  appearance?: SuggestionsAppearance;
  count?: number;
};

export type SuggestionCategoryProps = React.ComponentProps<"div"> & {
  title: React.ReactNode;
  children?: React.ReactNode;
};

type SuggestionsContextValue = {
  appearance: SuggestionsAppearance;
  variant: SuggestionsVariant;
  action: SuggestionAction;
  disabled: boolean;
  selectedId: string | null;
  hideCategoryBadge: boolean;
  onActivate: (id: string) => void;
  onSelect?: (item: SuggestionItem) => void;
  onFill?: (prompt: string) => void;
  onSend?: (item: SuggestionItem) => void;
};

const SuggestionsContext = React.createContext<SuggestionsContextValue | null>(null);

const ICON_MAP: Record<string, LucideIcon> = {
  search: Search,
  code: Command,
  command: Command,
  book: BookOpen,
  docs: BookOpen,
  pencil: Pencil,
  write: Pencil,
  file: File,
  globe: Globe,
  web: Globe,
  terminal: Terminal,
  star: Star,
};

export function suggestionPrompt(item: Pick<SuggestionItem, "label" | "prompt">): string {
  return item.prompt?.trim() ? item.prompt : item.label;
}

function resolveIcon(icon?: string): React.ReactNode {
  if (!icon) return null;
  if (/^https?:\/\//i.test(icon) || icon.startsWith("data:") || icon.startsWith("/")) {
    return (
      <img data-slot="suggestion-icon-img" src={icon} alt="" width={16} height={16} loading="lazy" />
    );
  }
  const Icon = ICON_MAP[icon.toLowerCase()];
  if (!Icon) return null;
  return <Icon data-slot="suggestion-icon-svg" aria-hidden />;
}

function activateSuggestion(
  item: SuggestionItem,
  {
    action,
    onSelect,
    onFill,
    onSend,
  }: {
    action: SuggestionAction;
    onSelect?: (item: SuggestionItem) => void;
    onFill?: (prompt: string) => void;
    onSend?: (item: SuggestionItem) => void;
  },
) {
  onSelect?.(item);
  if (action === "select") return;
  if (action === "send") {
    onSend?.(item);
    return;
  }
  // fill (default)
  onFill?.(suggestionPrompt(item));
}

function useControllableId(
  value: string | null | undefined,
  defaultValue: string | null | undefined,
  onValueChange?: (id: string | null) => void,
) {
  const [inner, setInner] = React.useState<string | null>(defaultValue ?? null);
  const selectedId = value !== undefined ? value : inner;
  const setSelectedId = React.useCallback(
    (next: string | null) => {
      onValueChange?.(next);
      if (value === undefined) setInner(next);
    },
    [onValueChange, value],
  );
  return [selectedId, setSelectedId] as const;
}

function defaultAppearance(variant: SuggestionsVariant, appearance?: SuggestionsAppearance) {
  if (appearance) return appearance;
  return variant === "empty" ? "card" : "chip";
}

function defaultLayout(variant: SuggestionsVariant, layout?: SuggestionsLayout) {
  if (layout) return layout;
  return variant === "empty" ? "grid" : "scroll";
}

function groupItems(items: SuggestionItem[]) {
  const order: string[] = [];
  const map = new Map<string, SuggestionItem[]>();
  for (const item of items) {
    const key = item.category?.trim() || "";
    if (!map.has(key)) {
      map.set(key, []);
      order.push(key);
    }
    map.get(key)!.push(item);
  }
  return order.map((key) => ({ category: key || null, items: map.get(key)! }));
}

/** Coordinator export: Suggestions */
export function Suggestions({
  items,
  children,
  label,
  title,
  variant = "chips",
  appearance: appearanceProp,
  layout: layoutProp,
  groupByCategory = false,
  loading = false,
  skeletonCount = 4,
  value,
  defaultValue,
  onValueChange,
  onSelect,
  onFill,
  onSend,
  action = "fill",
  disabled = false,
  slotProps,
  className,
  ...props
}: SuggestionsProps) {
  const appearance = defaultAppearance(variant, appearanceProp);
  const layout = defaultLayout(variant, layoutProp);
  const [selectedId, setSelectedId] = useControllableId(value, defaultValue, onValueChange);

  const ctx = React.useMemo<SuggestionsContextValue>(
    () => ({
      appearance,
      variant,
      action,
      disabled,
      selectedId,
      hideCategoryBadge: groupByCategory,
      onActivate: setSelectedId,
      onSelect,
      onFill,
      onSend,
    }),
    [action, appearance, disabled, groupByCategory, onFill, onSelect, onSend, selectedId, setSelectedId, variant],
  );

  const list =
    items && groupByCategory
      ? groupItems(items).map(({ category, items: group }) => (
          <SuggestionCategory key={category ?? "__all"} title={category || undefined}>
            {group.map((item) => (
              <Suggestion key={item.id} item={item} />
            ))}
          </SuggestionCategory>
        ))
      : items?.map((item) => <Suggestion key={item.id} item={item} />);

  const body = loading ? <SuggestionSkeleton appearance={appearance} count={skeletonCount} /> : (list ?? children);

  return (
    <SuggestionsContext.Provider value={ctx}>
      <div
        data-slot="suggestions"
        data-variant={variant}
        data-appearance={appearance}
        data-layout={layout}
        data-loading={loading || undefined}
        role="group"
        aria-label={label ?? (typeof title === "string" ? title : undefined)}
        aria-busy={loading || undefined}
        {...slotProps?.root}
        {...props}
        className={cn(className, slotProps?.root?.className)}
      >
        {title ? <div data-slot="suggestions-title" {...slotProps?.title}>{title}</div> : null}
        <div
          data-slot="suggestions-viewport"
          {...slotProps?.viewport}
          className={cn(layout === "scroll" && "dsn-scroll", slotProps?.viewport?.className)}
        >
          <div data-slot="suggestions-list" className={slotProps?.list?.className} {...slotProps?.list}>{body}</div>
        </div>
      </div>
    </SuggestionsContext.Provider>
  );
}

/** Coordinator export: Suggestion */
export function Suggestion({
  item,
  id,
  label,
  description,
  category,
  icon,
  prompt,
  appearance: appearanceProp,
  selected: selectedProp,
  onSelect: onSelectProp,
  onFill: onFillProp,
  onSend: onSendProp,
  action: actionProp,
  disabled: disabledProp,
  className,
  children,
  onClick,
  ...props
}: SuggestionProps) {
  const ctx = React.useContext(SuggestionsContext);
  const resolved: SuggestionItem = item ?? {
    id: id ?? (typeof label === "string" ? label : typeof children === "string" ? children : "suggestion"),
    label: typeof label === "string" ? label : typeof children === "string" ? children : String(id ?? "Suggestion"),
    description: typeof description === "string" ? description : undefined,
    category,
    prompt,
    icon: typeof icon === "string" ? icon : undefined,
  };

  const appearance = appearanceProp ?? ctx?.appearance ?? "chip";
  const action = actionProp ?? ctx?.action ?? "fill";
  const disabled = Boolean(disabledProp || ctx?.disabled);
  const selected = selectedProp ?? (ctx ? ctx.selectedId === resolved.id : false);

  const labelNode = children ?? label ?? resolved.label;
  const descriptionNode = description ?? resolved.description;
  const iconNode = icon ?? resolveIcon(resolved.icon);
  const showDescription = appearance === "card" && descriptionNode;
  const showCategoryBadge =
    Boolean(resolved.category) && appearance === "card" && !ctx?.hideCategoryBadge;

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    onClick?.(event);
    if (event.defaultPrevented || disabled) return;
    ctx?.onActivate(resolved.id);
    activateSuggestion(resolved, {
      action,
      onSelect: onSelectProp ?? ctx?.onSelect,
      onFill: onFillProp ?? ctx?.onFill,
      onSend: onSendProp ?? ctx?.onSend,
    });
  };

  return (
    <button
      type="button"
      data-slot="suggestion"
      data-appearance={appearance}
      data-selected={selected || undefined}
      data-category={resolved.category || undefined}
      aria-pressed={selected || undefined}
      aria-label={
        typeof labelNode === "string"
          ? descriptionNode && typeof descriptionNode === "string"
            ? `${labelNode}. ${descriptionNode}`
            : labelNode
          : undefined
      }
      disabled={disabled}
      className={cn(className)}
      onClick={handleClick}
      {...props}
    >
      {iconNode ? <span data-slot="suggestion-icon">{iconNode}</span> : null}
      <span data-slot="suggestion-body">
        <span data-slot="suggestion-label">{labelNode}</span>
        {showDescription ? <span data-slot="suggestion-description">{descriptionNode}</span> : null}
      </span>
      {showCategoryBadge ? (
        <Badge data-slot="suggestion-category-badge" variant="secondary" appearance="soft" size="sm">
          {resolved.category}
        </Badge>
      ) : null}
    </button>
  );
}

/** Coordinator export: SuggestionSkeleton */
export function SuggestionSkeleton({
  appearance = "chip",
  count = 4,
  className,
  ...props
}: SuggestionSkeletonProps) {
  return (
    <div data-slot="suggestion-skeletons" data-appearance={appearance} className={cn(className)} {...props}>
      {Array.from({ length: count }, (_, index) => (
        <div key={index} data-slot="suggestion-skeleton" data-appearance={appearance}>
          {appearance === "card" ? (
            <>
              <Skeleton width={18} height={18} variant="rounded" />
              <div data-slot="suggestion-skeleton-text">
                <Skeleton width="72%" height={12} />
                <Skeleton width="92%" height={10} />
              </div>
            </>
          ) : (
            <Skeleton width={index % 2 === 0 ? 96 : 120} height={28} radius={999} />
          )}
        </div>
      ))}
    </div>
  );
}

/** Coordinator export: SuggestionCategory */
export function SuggestionCategory({ title, children, className, ...props }: SuggestionCategoryProps) {
  if (!title) {
    return (
      <div data-slot="suggestion-category" data-untitled="" className={cn(className)} {...props}>
        <div data-slot="suggestion-category-items">{children}</div>
      </div>
    );
  }
  return (
    <div data-slot="suggestion-category" className={cn(className)} {...props}>
      <div data-slot="suggestion-category-title">{title}</div>
      <div data-slot="suggestion-category-items">{children}</div>
    </div>
  );
}
