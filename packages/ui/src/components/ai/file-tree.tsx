"use client";

import * as React from "react";
import { ChevronDown, File, Folder } from "@dsnewline/icons";
import { cn } from "@dsnewline/utils";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "../context-menu";
import { Input } from "../input";

const SearchContext = React.createContext("");

type FileTreeAction = {
  id: string;
  label: React.ReactNode;
  onSelect: () => void;
  destructive?: boolean;
};

function matchesSearch(node: React.ReactNode, query: string): boolean {
  return React.Children.toArray(node).some((child) => {
    if (!React.isValidElement<{ name?: string; children?: React.ReactNode }>(child)) return false;
    return (
      child.props.name?.toLocaleLowerCase().includes(query) ||
      matchesSearch(child.props.children, query)
    );
  });
}

function TreeItemMenu({
  children,
  actions,
}: {
  children: React.ReactElement;
  actions?: readonly FileTreeAction[];
}) {
  if (!actions?.length) return children;
  return (
    <ContextMenu>
      <ContextMenuTrigger asChild>{children}</ContextMenuTrigger>
      <ContextMenuContent className="dsn-scroll max-h-64 overflow-y-auto">
        {actions.map((action) => (
          <ContextMenuItem
            key={action.id}
            className={action.destructive ? "text-destructive" : undefined}
            onSelect={action.onSelect}
          >
            {action.label}
          </ContextMenuItem>
        ))}
      </ContextMenuContent>
    </ContextMenu>
  );
}

function visibleItems(tree: HTMLElement) {
  return Array.from(tree.querySelectorAll<HTMLElement>('[role="treeitem"]')).filter(
    (item) => !item.closest("[hidden]"),
  );
}

export function FileTree({
  label = "Files",
  multiple,
  searchLabel,
  searchPlaceholder,
  search: controlledSearch,
  defaultSearch = "",
  onSearchChange,
  emptyLabel = "No matching files",
  className,
  children,
}: {
  label?: string;
  multiple?: boolean;
  /** Accessible name for the optional search field. */
  searchLabel?: string;
  searchPlaceholder?: string;
  search?: string;
  defaultSearch?: string;
  onSearchChange?: (search: string) => void;
  emptyLabel?: React.ReactNode;
  className?: string;
  children?: React.ReactNode;
}) {
  const [localSearch, setSearch] = React.useState(defaultSearch);
  const search = controlledSearch ?? localSearch;
  const query = search.trim().toLocaleLowerCase();
  const searchId = React.useId();
  function navigate(event: React.KeyboardEvent<HTMLDivElement>) {
    if (!(event.target instanceof HTMLElement) || event.target.getAttribute("role") !== "treeitem")
      return;
    const current = event.target;
    const items = visibleItems(event.currentTarget);
    const index = items.indexOf(current);
    const folder = current.getAttribute("aria-expanded");
    const group = current.parentElement?.closest('[role="treeitem"]');
    let next: HTMLElement | undefined;

    const rtl = getComputedStyle(event.currentTarget).direction === "rtl";

    switch (event.key) {
      case "Home":
        next = items[0];
        break;
      case "End":
        next = items.at(-1);
        break;
      case "ArrowUp":
        next = items[index - 1];
        break;
      case "ArrowDown":
        next = items[index + 1];
        break;
      case rtl ? "ArrowLeft" : "ArrowRight":
        if (folder === "false") current.querySelector("button")?.click();
        if (folder === "true") next = visibleItems(current)[0];
        break;
      case rtl ? "ArrowRight" : "ArrowLeft":
        if (folder === "true") current.querySelector("button")?.click();
        else if (group instanceof HTMLElement) next = group;
        break;
      case " ":
      case "Enter":
        if (folder !== null) current.querySelector("button")?.click();
        else current.click();
        break;
      default:
        return;
    }
    event.preventDefault();
    next?.focus();
  }

  const tree = (
    <SearchContext.Provider value={query}>
      <div
        data-slot="file-tree"
        id={searchId}
        role="tree"
        aria-label={label}
        aria-multiselectable={multiple}
        className={cn(className)}
        tabIndex={0}
        onKeyDown={navigate}
        onFocus={(event) => {
          if (event.target === event.currentTarget) visibleItems(event.currentTarget)[0]?.focus();
        }}
      >
        {children}
      </div>
    </SearchContext.Provider>
  );

  if (!searchLabel) return tree;
  return (
    <div className="flex min-w-0 flex-col gap-2">
      <Input
        type="search"
        aria-label={searchLabel}
        aria-controls={searchId}
        placeholder={searchPlaceholder}
        value={search}
        onChange={(event) => {
          if (controlledSearch === undefined) setSearch(event.currentTarget.value);
          onSearchChange?.(event.currentTarget.value);
        }}
      />
      {tree}
      {query && !matchesSearch(children, query) && (
        <p role="status" className="text-muted-foreground text-sm">
          {emptyLabel}
        </p>
      )}
    </div>
  );
}

export function FileTreeFolder({
  name,
  defaultOpen = true,
  open: controlledOpen,
  onOpenChange,
  actions,
  children,
}: {
  name: string;
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  actions?: readonly FileTreeAction[];
  children?: React.ReactNode;
}) {
  const [localOpen, setOpen] = React.useState(defaultOpen);
  const query = React.useContext(SearchContext);
  const nameMatches = query && name.toLocaleLowerCase().includes(query);
  const descendantMatches = query && matchesSearch(children, query);
  const hidden = Boolean(query && !nameMatches && !descendantMatches);
  const open = Boolean(descendantMatches) || (controlledOpen ?? localOpen);

  return (
    <TreeItemMenu actions={actions}>
      <div
        data-slot="file-tree-folder"
        role="treeitem"
        aria-expanded={open}
        aria-label={name}
        tabIndex={-1}
        hidden={hidden}
      >
        <button
          type="button"
          tabIndex={-1}
          data-slot="file-tree-folder-trigger"
          onClick={(event) => {
            (event.currentTarget.parentElement as HTMLElement | null)?.focus();
            if (descendantMatches) return;
            if (controlledOpen === undefined) setOpen(!open);
            onOpenChange?.(!open);
          }}
        >
          <ChevronDown data-slot="ai-chevron" data-state={open ? "open" : "closed"} />
          <Folder aria-hidden />
          <span>{name}</span>
        </button>
        {open ? (
          <div data-slot="file-tree-children" role="group">
            <SearchContext.Provider value={nameMatches ? "" : query}>
              {children}
            </SearchContext.Provider>
          </div>
        ) : null}
      </div>
    </TreeItemMenu>
  );
}

export function FileTreeFile({
  name,
  selected,
  status,
  icon,
  onSelect,
  onContextMenu,
  gitStatus,
  actions,
}: {
  name: string;
  selected?: boolean;
  status?: React.ReactNode;
  icon?: React.ReactNode;
  onSelect?: () => void;
  onContextMenu?: React.MouseEventHandler<HTMLDivElement>;
  gitStatus?: { code: "M" | "A" | "D" | "R" | "U" | "?"; label: string };
  actions?: readonly FileTreeAction[];
}) {
  const query = React.useContext(SearchContext);
  const hidden = query !== "" && !name.toLocaleLowerCase().includes(query);
  const statusId = React.useId();
  return (
    <TreeItemMenu actions={actions}>
      <div
        data-slot="file-tree-file"
        role="treeitem"
        aria-selected={selected}
        aria-label={name}
        tabIndex={-1}
        hidden={hidden}
        style={hidden ? { display: "none" } : undefined}
        aria-describedby={gitStatus ? statusId : undefined}
        onClick={
          onSelect
            ? (event) => {
                event.currentTarget.focus();
                onSelect();
              }
            : undefined
        }
        onContextMenu={onContextMenu}
      >
        {icon ?? <File aria-hidden />}
        <span>{name}</span>
        {status && <span className="text-muted-foreground ms-auto text-xs">{status}</span>}
        {gitStatus && (
          <span
            id={statusId}
            className="text-muted-foreground ms-auto text-xs"
            title={gitStatus.label}
          >
            <span aria-hidden="true">{gitStatus.code}</span>
            <span className="sr-only">{gitStatus.label}</span>
          </span>
        )}
      </div>
    </TreeItemMenu>
  );
}
