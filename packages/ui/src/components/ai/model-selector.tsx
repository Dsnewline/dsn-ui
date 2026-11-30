"use client";

import * as React from "react";
import { Check, ChevronDown, Clock, Search, Star } from "@dsnewline/icons";
import { cn } from "@dsnewline/utils";
import { Badge } from "../badge";
import { Button } from "../button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../dialog";
import { Input } from "../input";
import { Popover, PopoverContent, PopoverTrigger } from "../popover";
import { Separator } from "../separator";

/* ——— Contract (compatible with apps/docs/lib/ai-composer-contract.ts) ——— */

export type AiModelCapability =
  | "text"
  | "vision"
  | "audio"
  | "video"
  | "tools"
  | "reasoning"
  | "code"
  | "json";

export type AiModelOption = {
  id: string;
  name: string;
  provider: string;
  description?: string;
  contextWindow?: number;
  inputPricePer1M?: number;
  outputPricePer1M?: number;
  capabilities?: AiModelCapability[];
  available?: boolean;
  custom?: boolean;
  logoUrl?: string;
  logo?: string;
};

/** Legacy alias — prefer `AiModelOption`. `label` maps to `name` when normalizing. */
export type ModelOption = AiModelOption & {
  label?: string;
};

export type ModelSelectorVariant = "dropdown" | "popover" | "dialog";

export type ModelSelectorProviderProps = {
  models: Array<AiModelOption | ModelOption>;
  children: React.ReactNode;
};

const ModelSelectorContext = React.createContext<Array<AiModelOption | ModelOption> | undefined>(undefined);

/** Supplies a shared model catalog to selectors without prop drilling. */
export function ModelSelectorProvider({ models, children }: ModelSelectorProviderProps) {
  return <ModelSelectorContext.Provider value={models}>{children}</ModelSelectorContext.Provider>;
}

export type ModelSelectorProps = {
  /** The available model catalog. Can be supplied by ModelSelectorProvider. */
  models?: Array<AiModelOption | ModelOption>;
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  onModelSelect?: (model: AiModelOption) => void;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  variant?: ModelSelectorVariant;
  label?: string;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyText?: string;
  favoritesLabel?: string;
  recentLabel?: string;
  favorites?: string[];
  defaultFavorites?: string[];
  onFavoritesChange?: (ids: string[]) => void;
  recent?: string[];
  defaultRecent?: string[];
  onRecentChange?: (ids: string[]) => void;
  recentLimit?: number;
  groupByProvider?: boolean;
  showSearch?: boolean;
  showFavorites?: boolean;
  showRecent?: boolean;
  showPricing?: boolean;
  showCapabilities?: boolean;
  showContextWindow?: boolean;
  showUnavailable?: boolean;
  persistKey?: string;
  disabled?: boolean;
  className?: string;
  triggerClassName?: string;
  contentClassName?: string;
  align?: "start" | "center" | "end";
  side?: "top" | "right" | "bottom" | "left";
  renderLogo?: (model: AiModelOption) => React.ReactNode;
  renderMeta?: (model: AiModelOption) => React.ReactNode;
  filterFn?: (model: AiModelOption, query: string) => boolean;
};

type NormalizedModel = AiModelOption & { available: boolean };

type PersistState = {
  favorites: string[];
  recent: string[];
};

function readPersist(key: string | undefined): PersistState | null {
  if (!key || typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as PersistState;
    return {
      favorites: Array.isArray(parsed.favorites) ? parsed.favorites.map(String) : [],
      recent: Array.isArray(parsed.recent) ? parsed.recent.map(String) : [],
    };
  } catch {
    return null;
  }
}

function writePersist(key: string | undefined, state: PersistState) {
  if (!key || typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(state));
  } catch {
    /* ignore quota / private mode */
  }
}

export function normalizeModelOption(model: AiModelOption | ModelOption): NormalizedModel {
  const legacy = model as ModelOption;
  return {
    ...model,
    name: model.name || legacy.label || model.id,
    provider: model.provider || "Other",
    available: model.available !== false,
  };
}

export function formatContextWindow(tokens?: number): string | null {
  if (tokens == null || !Number.isFinite(tokens)) return null;
  if (tokens >= 1_000_000) {
    const millions = tokens / 1_000_000;
    const rounded = Math.round(millions * 10) / 10;
    return `${Number.isInteger(rounded) ? rounded.toFixed(0) : rounded}M`;
  }
  if (tokens >= 1_000) return `${Math.round(tokens / 1_000)}K`;
  return String(tokens);
}

export function formatModelPrice(input?: number, output?: number): string | null {
  const parts: string[] = [];
  if (input != null && Number.isFinite(input)) parts.push(`$${input}/M in`);
  if (output != null && Number.isFinite(output)) parts.push(`$${output}/M out`);
  return parts.length ? parts.join(" · ") : null;
}

export function modelMatchesQuery(model: AiModelOption, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  const hay = [
    model.name,
    model.provider,
    model.description,
    model.id,
    ...(model.capabilities ?? []),
    model.custom ? "custom" : "",
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
  return hay.includes(q);
}

export function groupModelsByProvider<T extends AiModelOption>(models: T[]): Array<{ provider: string; models: T[] }> {
  const map = new Map<string, T[]>();
  for (const model of models) {
    const key = model.provider || "Other";
    const list = map.get(key);
    if (list) list.push(model);
    else map.set(key, [model]);
  }
  return Array.from(map.entries()).map(([provider, group]) => ({ provider, models: group }));
}

const CAPABILITY_LABEL: Record<AiModelCapability, string> = {
  text: "Text",
  vision: "Vision",
  audio: "Audio",
  video: "Video",
  tools: "Tools",
  reasoning: "Reasoning",
  code: "Code",
  json: "JSON",
};

function useControllableIds({
  value,
  defaultValue,
  onChange,
}: {
  value?: string[];
  defaultValue?: string[];
  onChange?: (ids: string[]) => void;
}) {
  const [inner, setInner] = React.useState<string[]>(() => defaultValue ?? []);
  const current = value ?? inner;
  const set = React.useCallback(
    (next: string[] | ((prev: string[]) => string[])) => {
      const resolved = typeof next === "function" ? next(value ?? inner) : next;
      if (value === undefined) setInner(resolved);
      onChange?.(resolved);
    },
    [inner, onChange, value],
  );
  return [current, set] as const;
}

function ModelLogo({
  model,
  renderLogo,
}: {
  model: AiModelOption;
  renderLogo?: (model: AiModelOption) => React.ReactNode;
}) {
  const [failed, setFailed] = React.useState(false);
  if (renderLogo) return <>{renderLogo(model)}</>;
  const src = model.logoUrl || model.logo;
  if (src && !failed) {
    return (
      <img
        data-slot="model-selector-logo"
        src={src}
        alt=""
        width={18}
        height={18}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
      />
    );
  }
  const initial = (model.name || model.provider || "?").slice(0, 1).toUpperCase();
  return (
    <span data-slot="model-selector-logo-fallback" aria-hidden>
      {initial}
    </span>
  );
}

function ModelMetaBadges({
  model,
  showPricing,
  showCapabilities,
  showContextWindow,
  renderMeta,
}: {
  model: AiModelOption;
  showPricing: boolean;
  showCapabilities: boolean;
  showContextWindow: boolean;
  renderMeta?: (model: AiModelOption) => React.ReactNode;
}) {
  if (renderMeta) return <>{renderMeta(model)}</>;

  const ctx = showContextWindow ? formatContextWindow(model.contextWindow) : null;
  const price = showPricing ? formatModelPrice(model.inputPricePer1M, model.outputPricePer1M) : null;
  const caps =
    showCapabilities && model.capabilities?.length
      ? model.capabilities.filter((c) => c === "reasoning" || c === "vision" || c === "tools" || c === "audio" || c === "video")
      : [];

  if (!ctx && !price && !caps.length && !model.custom && model.available !== false) {
    if (model.description) {
      return <span data-slot="model-selector-item-description">{model.description}</span>;
    }
    return null;
  }

  return (
    <span data-slot="model-selector-item-meta">
      {model.description ? <span data-slot="model-selector-item-description">{model.description}</span> : null}
      <span data-slot="model-selector-item-tags">
        {ctx ? (
          <Badge variant="secondary" appearance="soft" size="sm">
            {ctx} ctx
          </Badge>
        ) : null}
        {price ? (
          <Badge variant="outline" size="sm">
            {price}
          </Badge>
        ) : null}
        {caps.map((cap) => (
          <Badge key={cap} variant="secondary" appearance="soft" size="sm">
            {CAPABILITY_LABEL[cap]}
          </Badge>
        ))}
        {model.custom ? (
          <Badge variant="info" appearance="soft" size="sm">
            Custom
          </Badge>
        ) : null}
        {model.available === false ? (
          <Badge variant="warning" appearance="soft" size="sm">
            Unavailable
          </Badge>
        ) : null}
      </span>
    </span>
  );
}

type ModelSelectorTriggerButtonProps = {
  model?: AiModelOption | null;
  label: string;
  placeholder: string;
  open: boolean;
  disabled?: boolean;
  className?: string;
  renderLogo?: (model: AiModelOption) => React.ReactNode;
} & Omit<React.ComponentPropsWithoutRef<typeof Button>, "children" | "before" | "after" | "variant" | "size">;

const ModelSelectorTriggerButton = React.forwardRef<HTMLButtonElement, ModelSelectorTriggerButtonProps>(
  function ModelSelectorTriggerButton(
    { model, label, placeholder, open, disabled, className, renderLogo, ...props },
    ref,
  ) {
    const modelNameId = React.useId();
    return (
      <Button
        ref={ref}
        type="button"
        variant="outline"
        size="sm"
        disabled={disabled}
        data-slot="model-selector-trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={label}
        aria-describedby={model ? modelNameId : undefined}
        className={cn(className)}
        after={<ChevronDown data-slot="model-selector-chevron" data-state={open ? "open" : "closed"} aria-hidden />}
        {...props}
      >
        {model ? (
          <span data-slot="model-selector-trigger-value">
            <ModelLogo model={model} renderLogo={renderLogo} />
            <span id={modelNameId} data-slot="model-selector-trigger-name">{model.name}</span>
          </span>
        ) : (
          <span data-slot="model-selector-trigger-placeholder">{placeholder}</span>
        )}
      </Button>
    );
  },
) as React.ForwardRefExoticComponent<ModelSelectorTriggerButtonProps & React.RefAttributes<HTMLButtonElement>>;
ModelSelectorTriggerButton.displayName = "ModelSelectorTrigger";

type PanelProps = {
  models: NormalizedModel[];
  selectedId: string;
  onSelect: (id: string) => void;
  query: string;
  onQueryChange: (q: string) => void;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  recent: string[];
  searchPlaceholder: string;
  emptyText: string;
  favoritesLabel: string;
  recentLabel: string;
  groupByProvider: boolean;
  showSearch: boolean;
  showFavorites: boolean;
  showRecent: boolean;
  showPricing: boolean;
  showCapabilities: boolean;
  showContextWindow: boolean;
  showUnavailable: boolean;
  filterFn: (model: AiModelOption, query: string) => boolean;
  renderLogo?: (model: AiModelOption) => React.ReactNode;
  renderMeta?: (model: AiModelOption) => React.ReactNode;
  listId: string;
  className?: string;
};

function ModelRow({
  model,
  selected,
  favorite,
  onSelect,
  onToggleFavorite,
  showPricing,
  showCapabilities,
  showContextWindow,
  renderLogo,
  renderMeta,
}: {
  model: NormalizedModel;
  selected: boolean;
  favorite: boolean;
  onSelect: () => void;
  onToggleFavorite: () => void;
  showPricing: boolean;
  showCapabilities: boolean;
  showContextWindow: boolean;
  renderLogo?: (model: AiModelOption) => React.ReactNode;
  renderMeta?: (model: AiModelOption) => React.ReactNode;
}) {
  const unavailable = !model.available;
  return (
    <div
      data-slot="model-selector-item"
      data-active={selected ? "true" : "false"}
      data-available={model.available ? "true" : "false"}
      data-custom={model.custom ? "true" : "false"}
      role="option"
      tabIndex={unavailable ? undefined : 0}
      aria-label={model.name}
      aria-selected={selected}
      aria-disabled={unavailable || undefined}
      onClick={() => {
        if (!unavailable) onSelect();
      }}
      onKeyDown={(event) => {
        if (unavailable || event.target !== event.currentTarget) return;
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onSelect();
        }
      }}
    >
      <button
        type="button"
        data-slot="model-selector-item-button"
        tabIndex={-1}
        disabled={unavailable}
        aria-hidden
        onClick={(event) => {
          event.stopPropagation();
          onSelect();
        }}
      >
        <ModelLogo model={model} renderLogo={renderLogo} />
        <span data-slot="model-selector-item-copy">
          <span data-slot="model-selector-label">{model.name}</span>
          <ModelMetaBadges
            model={model}
            showPricing={showPricing}
            showCapabilities={showCapabilities}
            showContextWindow={showContextWindow}
            renderMeta={renderMeta}
          />
        </span>
        {selected ? <Check data-slot="model-selector-check" aria-hidden /> : <span data-slot="model-selector-check-spacer" />}
      </button>
      <button
        type="button"
        data-slot="model-selector-favorite"
        data-active={favorite ? "true" : "false"}
        aria-label={favorite ? `Remove ${model.name} from favorites` : `Add ${model.name} to favorites`}
        aria-pressed={favorite}
        onClick={(event) => {
          event.preventDefault();
          event.stopPropagation();
          onToggleFavorite();
        }}
      >
        <Star aria-hidden data-filled={favorite ? "true" : "false"} />
      </button>
    </div>
  );
}

function Section({
  title,
  icon,
  children,
}: {
  title: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div data-slot="model-selector-section">
      <div data-slot="model-selector-section-label">
        {icon}
        <span>{title}</span>
      </div>
      <div data-slot="model-selector-section-list" role="group" aria-label={title}>
        {children}
      </div>
    </div>
  );
}

function ModelSelectorPanel({
  models,
  selectedId,
  onSelect,
  query,
  onQueryChange,
  favorites,
  onToggleFavorite,
  recent,
  searchPlaceholder,
  emptyText,
  favoritesLabel,
  recentLabel,
  groupByProvider,
  showSearch,
  showFavorites,
  showRecent,
  showPricing,
  showCapabilities,
  showContextWindow,
  showUnavailable,
  filterFn,
  renderLogo,
  renderMeta,
  listId,
  className,
}: PanelProps) {
  const listRef = React.useRef<HTMLDivElement>(null);
  const visible = React.useMemo(() => {
    return models.filter((model) => {
      if (!showUnavailable && !model.available) return false;
      return filterFn(model, query);
    });
  }, [filterFn, models, query, showUnavailable]);

  const byId = React.useMemo(() => new Map(visible.map((m) => [m.id, m])), [visible]);
  const favoriteModels = showFavorites
    ? favorites.map((id) => byId.get(id)).filter((m): m is NormalizedModel => Boolean(m))
    : [];
  const recentModels = showRecent
    ? recent.map((id) => byId.get(id)).filter((m): m is NormalizedModel => m != null && !favorites.includes(m.id))
    : [];

  const restIds = new Set([...favoriteModels, ...recentModels].map((m) => m.id));
  const remaining = visible.filter((m) => !restIds.has(m.id));
  const groups = groupByProvider ? groupModelsByProvider(remaining) : [{ provider: "", models: remaining }];

  const empty = visible.length === 0;

  const navigateOptions = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const isOption = event.target instanceof HTMLElement && event.target.getAttribute("role") === "option";
    const isSearch = event.target instanceof HTMLInputElement;
    if (!isOption && !isSearch) return;
    const options = Array.from(
      listRef.current?.querySelectorAll<HTMLElement>('[role="option"]:not([aria-disabled="true"])') ?? [],
    );
    if (!options.length) return;
    const current = options.indexOf(event.target as HTMLElement);
    let next: number;
    if (event.key === "ArrowDown") next = current + 1;
    else if (event.key === "ArrowUp") next = current < 0 ? options.length - 1 : current - 1;
    else if (isOption && event.key === "Home") next = 0;
    else if (isOption && event.key === "End") next = options.length - 1;
    else return;
    event.preventDefault();
    options[(next + options.length) % options.length]?.focus();
  };

  return (
    <div data-slot="model-selector-panel" className={cn(className)} onKeyDown={navigateOptions}>
      {showSearch ? (
        <div data-slot="model-selector-search">
          <Input
            size="sm"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder={searchPlaceholder}
            aria-label={searchPlaceholder}
            before={<Search aria-hidden />}
            clearable
            onClear={() => onQueryChange("")}
            aria-controls={listId}
            autoComplete="off"
          />
        </div>
      ) : null}

      <div
        ref={listRef}
        id={listId}
        data-slot="model-selector-list"
        className="dsn-scroll"
        role="listbox"
        aria-label="Models"
      >
        {empty ? (
          <div data-slot="model-selector-empty" role="status">
            {emptyText}
          </div>
        ) : (
          <>
            {favoriteModels.length ? (
              <Section title={favoritesLabel} icon={<Star aria-hidden />}>
                {favoriteModels.map((model) => (
                  <ModelRow
                    key={`fav-${model.id}`}
                    model={model}
                    selected={model.id === selectedId}
                    favorite
                    onSelect={() => onSelect(model.id)}
                    onToggleFavorite={() => onToggleFavorite(model.id)}
                    showPricing={showPricing}
                    showCapabilities={showCapabilities}
                    showContextWindow={showContextWindow}
                    renderLogo={renderLogo}
                    renderMeta={renderMeta}
                  />
                ))}
              </Section>
            ) : null}

            {recentModels.length ? (
              <Section title={recentLabel} icon={<Clock aria-hidden />}>
                {recentModels.map((model) => (
                  <ModelRow
                    key={`recent-${model.id}`}
                    model={model}
                    selected={model.id === selectedId}
                    favorite={favorites.includes(model.id)}
                    onSelect={() => onSelect(model.id)}
                    onToggleFavorite={() => onToggleFavorite(model.id)}
                    showPricing={showPricing}
                    showCapabilities={showCapabilities}
                    showContextWindow={showContextWindow}
                    renderLogo={renderLogo}
                    renderMeta={renderMeta}
                  />
                ))}
              </Section>
            ) : null}

            {(favoriteModels.length > 0 || recentModels.length > 0) && remaining.length > 0 ? (
              <Separator data-slot="model-selector-separator" />
            ) : null}

            {groups.map(({ provider, models: groupModels }) =>
              groupModels.length === 0 ? null : (
                <Section key={provider || "all"} title={groupByProvider ? provider : "Models"}>
                  {groupModels.map((model) => (
                    <ModelRow
                      key={model.id}
                      model={model}
                      selected={model.id === selectedId}
                      favorite={favorites.includes(model.id)}
                      onSelect={() => onSelect(model.id)}
                      onToggleFavorite={() => onToggleFavorite(model.id)}
                      showPricing={showPricing}
                      showCapabilities={showCapabilities}
                      showContextWindow={showContextWindow}
                      renderLogo={renderLogo}
                      renderMeta={renderMeta}
                    />
                  ))}
                </Section>
              ),
            )}
          </>
        )}
      </div>
    </div>
  );
}

export function ModelSelector({
  models: modelsProp,
  value,
  defaultValue,
  onValueChange,
  onModelSelect,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  variant = "dropdown",
  label = "Model",
  placeholder = "Select model",
  searchPlaceholder = "Search models…",
  emptyText = "No models found",
  favoritesLabel = "Favorites",
  recentLabel = "Recently used",
  favorites: favoritesProp,
  defaultFavorites,
  onFavoritesChange,
  recent: recentProp,
  defaultRecent,
  onRecentChange,
  recentLimit = 5,
  groupByProvider = true,
  showSearch = true,
  showFavorites = true,
  showRecent = true,
  showPricing = true,
  showCapabilities = true,
  showContextWindow = true,
  showUnavailable = true,
  persistKey,
  disabled,
  className,
  triggerClassName,
  contentClassName,
  align = "start",
  side = "bottom",
  renderLogo,
  renderMeta,
  filterFn = modelMatchesQuery,
}: ModelSelectorProps) {
  const contextModels = React.useContext(ModelSelectorContext);
  const listId = React.useId();
  const normalized = React.useMemo(
    () => (modelsProp ?? contextModels ?? []).map(normalizeModelOption),
    [contextModels, modelsProp],
  );

  const [innerValue, setInnerValue] = React.useState(defaultValue);
  const selectedId = value ?? innerValue ?? normalized.find((model) => model.available)?.id ?? "";

  const [openInner, setOpenInner] = React.useState(defaultOpen);
  const open = openProp ?? openInner;
  const setOpen = React.useCallback(
    (next: boolean) => {
      if (openProp === undefined) setOpenInner(next);
      onOpenChange?.(next);
    },
    [onOpenChange, openProp],
  );

  const [query, setQuery] = React.useState("");
  const [wasOpen, setWasOpen] = React.useState(open);
  if (wasOpen !== open) {
    setWasOpen(open);
    if (!open) setQuery("");
  }
  const [favorites, setFavorites] = useControllableIds({
    value: favoritesProp,
    defaultValue: defaultFavorites ?? [],
    onChange: onFavoritesChange,
  });
  const [recent, setRecent] = useControllableIds({
    value: recentProp,
    defaultValue: defaultRecent ?? [],
    onChange: onRecentChange,
  });
  const hydratedPersist = React.useRef(false);

  React.useEffect(() => {
    if (!persistKey || hydratedPersist.current) return;
    hydratedPersist.current = true;
    const stored = readPersist(persistKey);
    if (!stored) return;
    if (favoritesProp === undefined) setFavorites(stored.favorites);
    if (recentProp === undefined) setRecent(stored.recent);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- hydrate once from storage
  }, [persistKey]);

  React.useEffect(() => {
    if (!persistKey || !hydratedPersist.current) return;
    writePersist(persistKey, { favorites, recent });
  }, [favorites, persistKey, recent]);

  const selected = normalized.find((m) => m.id === selectedId) ?? null;

  const selectModel = React.useCallback(
    (id: string) => {
      const model = normalized.find((m) => m.id === id);
      if (!model || !model.available) return;
      if (value === undefined) setInnerValue(id);
      onValueChange?.(id);
      onModelSelect?.(model);
      setRecent((prev) => [id, ...prev.filter((item) => item !== id)].slice(0, recentLimit));
      setOpen(false);
    },
    [normalized, onModelSelect, onValueChange, recentLimit, setOpen, setRecent, value],
  );

  const toggleFavorite = React.useCallback(
    (id: string) => {
      setFavorites((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
    },
    [setFavorites],
  );

  const panel = (
    <ModelSelectorPanel
      models={normalized}
      selectedId={selectedId}
      onSelect={selectModel}
      query={query}
      onQueryChange={setQuery}
      favorites={favorites}
      onToggleFavorite={toggleFavorite}
      recent={recent}
      searchPlaceholder={searchPlaceholder}
      emptyText={emptyText}
      favoritesLabel={favoritesLabel}
      recentLabel={recentLabel}
      groupByProvider={groupByProvider}
      showSearch={showSearch}
      showFavorites={showFavorites}
      showRecent={showRecent}
      showPricing={showPricing}
      showCapabilities={showCapabilities}
      showContextWindow={showContextWindow}
      showUnavailable={showUnavailable}
      filterFn={filterFn}
      renderLogo={renderLogo}
      renderMeta={renderMeta}
      listId={listId}
      className={contentClassName}
    />
  );

  const trigger = (
    <ModelSelectorTriggerButton
      model={selected}
      label={label}
      placeholder={placeholder}
      open={open}
      disabled={disabled}
      className={triggerClassName}
      renderLogo={renderLogo}
    />
  );

  if (variant === "dialog") {
    return (
      <div data-slot="model-selector" data-variant="dialog" className={cn(className)}>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>{trigger}</DialogTrigger>
          <DialogContent size="sm" compact className="dsn-model-selector-dialog" aria-describedby={undefined}>
            <DialogHeader>
              <DialogTitle>{label}</DialogTitle>
              <DialogDescription data-slot="model-selector-dialog-description">
                Choose an AI model
              </DialogDescription>
            </DialogHeader>
            {panel}
          </DialogContent>
        </Dialog>
      </div>
    );
  }

  return (
    <div data-slot="model-selector" data-variant={variant} className={cn(className)}>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>{trigger}</PopoverTrigger>
        <PopoverContent
          data-slot="model-selector-content"
          data-density={variant === "dropdown" ? "compact" : undefined}
          aria-label={label}
          align={align}
          side={side}
          className="dsn-model-selector-content"
        >
          {panel}
        </PopoverContent>
      </Popover>
    </div>
  );
}

export {
  ModelLogo as ModelSelectorLogo,
  ModelSelectorPanel,
  ModelSelectorTriggerButton as ModelSelectorTrigger,
};

/**
 * EXPORTS.snippet.ts
 *
 * Named exports for coordinator merge into packages/ui/src/index.ts:
 *
 * ModelSelector
 * ModelSelectorLogo
 * ModelSelectorPanel
 * ModelSelectorTrigger
 * normalizeModelOption
 * formatContextWindow
 * formatModelPrice
 * modelMatchesQuery
 * groupModelsByProvider
 *
 * Types:
 * AiModelCapability
 * AiModelOption
 * ModelOption
 * ModelSelectorVariant
 * ModelSelectorProps
 */
