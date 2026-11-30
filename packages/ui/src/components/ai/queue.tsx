"use client";

/**
 * Coordinator exports (wire in packages/ui/src/index.ts):
 *   Queue,
 *   QueueItem,
 *   QueueSection,
 *   QueueAttachments,
 *   QueueEmpty,
 *   createQueueItem,
 *   queueItemFromSubmit,
 *   type QueueItemData,
 *   type QueueItemStatus,
 *   type QueueItemPriority,
 *   type QueueAttachment,
 *   type QueueProps,
 *   type QueueItemProps,
 *   type QueueHandle,
 *   type QueueSectionProps,
 *
 * Styles: append packages/ui/src/components/ai/queue.slots.css into styles.css
 * Docs: import QueueDocs from @/components/queue-docs for slug ai-elements/queue
 */

import * as React from "react";
import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  type DragEndEvent,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  Circle,
  CircleAlert,
  CircleCheck,
  CircleX,
  GripVertical,
  LoaderCircle,
  Paperclip,
  Pencil,
  Plus,
  RefreshCw,
  Trash2,
  X,
} from "@dsnewline/icons";
import { cn } from "@dsnewline/utils";
import { Badge } from "../badge";
import { Button } from "../button";
import { Input } from "../input";

/* ─── Contract-aligned types (apps/docs/lib/ai-composer-contract.ts) ─── */

export type QueueItemStatus =
  | "pending"
  | "running"
  | "paused"
  | "completed"
  | "cancelled"
  | "error";

export type QueueItemPriority = "low" | "normal" | "high";

export type QueueAttachment = {
  id: string;
  name: string;
  mimeType: string;
  size: number;
  url?: string;
  file?: File;
};

export type QueueItemData = {
  id: string;
  content: string;
  modelId?: string;
  status: QueueItemStatus;
  priority?: QueueItemPriority;
  attachments?: QueueAttachment[];
};

export type QueueHandle = {
  addItem: (item: Omit<QueueItemData, "id"> & { id?: string }) => string;
  removeItem: (id: string) => void;
  updateItem: (id: string, patch: Partial<Omit<QueueItemData, "id">>) => void;
  reorder: (activeId: string, overId: string) => void;
  clear: (statuses?: QueueItemStatus[]) => void;
  getItems: () => QueueItemData[];
};

export type QueueProps = Omit<React.ComponentProps<"section">, "children" | "title" | "onChange"> & {
  items?: QueueItemData[];
  defaultItems?: QueueItemData[];
  onItemsChange?: (items: QueueItemData[]) => void;
  onAdd?: (item: QueueItemData) => void;
  onRemove?: (id: string) => void;
  onEdit?: (id: string, content: string) => void;
  onReorder?: (items: QueueItemData[]) => void;
  onPause?: (id: string) => void;
  onResume?: (id: string) => void;
  onCancel?: (id: string) => void;
  onRetry?: (id: string) => void;
  title?: React.ReactNode;
  emptyLabel?: React.ReactNode;
  addPlaceholder?: string;
  reorderable?: boolean;
  editable?: boolean;
  showAdd?: boolean;
  maxHeight?: number | string;
  /** Accessible labels for icon-only actions and drag handles. */
  labels?: QueueActionLabels;
  children?: React.ReactNode;
};

export type QueueItemProps = {
  item?: QueueItemData;
  /** @deprecated Prefer `item.content` / data-driven Queue */
  title?: React.ReactNode;
  content?: React.ReactNode;
  status?: QueueItemStatus;
  priority?: QueueItemPriority;
  attachments?: QueueAttachment[];
  detail?: React.ReactNode;
  dragHandle?: boolean;
  sortable?: boolean;
  editing?: boolean;
  onEditStart?: () => void;
  onEditCommit?: (content: string) => void;
  onEditCancel?: () => void;
  onRemove?: () => void;
  onPause?: () => void;
  onResume?: () => void;
  onCancel?: () => void;
  onRetry?: () => void;
  labels?: QueueActionLabels;
  className?: string;
  style?: React.CSSProperties;
};

export type QueueSectionProps = React.ComponentProps<"div"> & {
  title?: React.ReactNode;
  count?: number;
};

export type QueueActionLabels = {
  drag?: string;
  edit?: string;
  save?: string;
  cancelEdit?: string;
  remove?: string;
  pause?: string;
  resume?: string;
  cancel?: string;
  retry?: string;
};

type EditStore = React.MutableRefObject<Map<string, boolean>>;

const QueueEditStoreContext = React.createContext<EditStore | null>(null);
const QueueCallbacksContext = React.createContext<{
  onRemove?: (id: string) => void;
  onEdit?: (id: string, content: string) => void;
  onPause?: (id: string) => void;
  onResume?: (id: string) => void;
  onCancel?: (id: string) => void;
  onRetry?: (id: string) => void;
  editable: boolean;
  reorderable: boolean;
  labels: QueueActionLabels;
} | null>(null);

const DEFAULT_LABELS: Required<QueueActionLabels> = {
  drag: "Reorder",
  edit: "Edit",
  save: "Save",
  cancelEdit: "Cancel edit",
  remove: "Remove",
  pause: "Pause",
  resume: "Resume",
  cancel: "Cancel",
  retry: "Retry",
};

function PauseGlyph(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden {...props}>
      <rect x="6" y="5" width="4" height="14" rx="1" />
      <rect x="14" y="5" width="4" height="14" rx="1" />
    </svg>
  );
}

function PlayGlyph(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden {...props}>
      <path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86a1 1 0 0 0-1.5.86Z" />
    </svg>
  );
}

const STATUS_ICON: Record<QueueItemStatus, React.ComponentType<React.SVGProps<SVGSVGElement>>> = {
  pending: Circle,
  running: LoaderCircle,
  paused: PauseGlyph,
  completed: CircleCheck,
  cancelled: CircleX,
  error: CircleAlert,
};

const PRIORITY_VARIANT = {
  low: "secondary",
  normal: "outline",
  high: "warning",
} as const;

const ACTIVE_STATUSES: QueueItemStatus[] = ["running", "paused"];
const PENDING_STATUSES: QueueItemStatus[] = ["pending"];
const TERMINAL_STATUSES: QueueItemStatus[] = ["completed", "cancelled", "error"];

function uid() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
  return `q_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

/** Build a QueueItemData with a stable id. */
export function createQueueItem(
  partial: Omit<QueueItemData, "id" | "status"> & { id?: string; status?: QueueItemStatus },
): QueueItemData {
  return {
    id: partial.id ?? uid(),
    content: partial.content,
    ...(partial.modelId !== undefined && { modelId: partial.modelId }),
    status: partial.status ?? "pending",
    priority: partial.priority ?? "normal",
    attachments: partial.attachments,
  };
}

/** Map a Prompt Input submit payload into a pending queue item (no SDK coupling). */
export function queueItemFromSubmit(payload: {
  text: string;
  modelId?: string;
  attachments?: QueueAttachment[];
  priority?: QueueItemPriority;
  id?: string;
}): QueueItemData {
  return createQueueItem({
    id: payload.id,
    content: payload.text,
    modelId: payload.modelId,
    status: "pending",
    priority: payload.priority,
    attachments: payload.attachments,
  });
}

function useControllableItems(
  items: QueueItemData[] | undefined,
  defaultItems: QueueItemData[],
  onItemsChange?: (items: QueueItemData[]) => void,
) {
  const [inner, setInner] = React.useState(defaultItems);
  const controlled = items !== undefined;
  const value = controlled ? items! : inner;
  const valueRef = React.useRef(value);
  React.useLayoutEffect(() => {
    valueRef.current = value;
  }, [value]);

  const setValue = React.useCallback(
    (next: QueueItemData[] | ((prev: QueueItemData[]) => QueueItemData[])) => {
      const resolved = typeof next === "function" ? next(valueRef.current) : next;
      if (Object.is(resolved, valueRef.current)) return;
      valueRef.current = resolved;
      onItemsChange?.(resolved);
      if (!controlled) setInner(resolved);
    },
    [controlled, onItemsChange],
  );
  return [value, setValue, valueRef] as const;
}

function formatBytes(size: number) {
  if (size < 1024) return `${size} B`;
  if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`;
  return `${(size / (1024 * 1024)).toFixed(1)} MB`;
}

function StatusIcon({ status }: { status: QueueItemStatus }) {
  const Icon = STATUS_ICON[status];
  return (
    <span data-slot="queue-item-status" data-status={status} aria-hidden>
      <Icon />
    </span>
  );
}

export function QueueAttachments({
  attachments,
  className,
}: {
  attachments?: QueueAttachment[];
  className?: string;
}) {
  if (!attachments?.length) return null;
  return (
    <ul data-slot="queue-attachments" className={cn(className)}>
      {attachments.map((file) => (
        <li key={file.id} data-slot="queue-attachment">
          <Paperclip aria-hidden />
          <span data-slot="queue-attachment-name">{file.name}</span>
          <span data-slot="queue-attachment-meta">
            {file.mimeType.split("/").pop()} · {formatBytes(file.size)}
          </span>
        </li>
      ))}
    </ul>
  );
}

export function QueueEmpty({
  children,
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div data-slot="queue-empty" className={cn(className)} {...props}>
      {children}
    </div>
  );
}

export function QueueSection({
  title,
  count,
  className,
  children,
  ...props
}: QueueSectionProps) {
  return (
    <div data-slot="queue-section" className={cn(className)} {...props}>
      {title != null ? (
        <div data-slot="queue-section-header">
          <span data-slot="queue-section-title">{title}</span>
          {count != null ? (
            <Badge size="sm" variant="secondary" appearance="soft">
              {count}
            </Badge>
          ) : null}
        </div>
      ) : null}
      {children}
    </div>
  );
}

function SortableQueueItem({
  item,
  ...rest
}: {
  item: QueueItemData;
} & Omit<QueueItemProps, "item" | "sortable">) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: item.id,
  });

  return (
    <QueueItem
      ref={setNodeRef}
      item={item}
      sortable
      dragHandle
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
        ...rest.style,
      }}
      className={cn(isDragging && "is-dragging", rest.className)}
      dragListeners={listeners}
      dragAttributes={attributes}
      {...rest}
    />
  );
}

type QueueItemInternalProps = QueueItemProps & {
  dragListeners?: React.HTMLAttributes<HTMLButtonElement>;
  dragAttributes?: React.HTMLAttributes<HTMLButtonElement>;
};

export const QueueItem = React.forwardRef<HTMLLIElement, QueueItemInternalProps>(
  function QueueItem(
    {
      item,
      title,
      content,
      status: statusProp,
      priority: priorityProp,
      attachments: attachmentsProp,
      detail,
      dragHandle,
      sortable,
      editing: editingProp,
      onEditStart,
      onEditCommit,
      onEditCancel,
      onRemove,
      onPause,
      onResume,
      onCancel,
      onRetry,
      labels: labelsProp,
      className,
      style,
      dragListeners,
      dragAttributes,
    },
    ref,
  ) {
    const ctx = React.useContext(QueueCallbacksContext);
    const editStore = React.useContext(QueueEditStoreContext);
    const labels = { ...DEFAULT_LABELS, ...ctx?.labels, ...labelsProp };

    const id = item?.id;
    const status = item?.status ?? statusProp ?? "pending";
    const priority = item?.priority ?? priorityProp ?? "normal";
    const attachments = item?.attachments ?? attachmentsProp;
    const body = item?.content ?? content ?? title;
    const textContent = typeof body === "string" ? body : item?.content ?? "";

    const [draftValue, setDraft] = React.useState<string>();
    const [localEditing, setLocalEditing] = React.useState(() =>
      Boolean(id && editStore?.current.get(id)),
    );
    const editing = editingProp ?? localEditing;
    const draft = draftValue ?? textContent;

    const setEditing = (next: boolean) => {
      if (id && editStore) editStore.current.set(id, next);
      setLocalEditing(next);
      if (!next) setDraft(undefined);
    };

    const remove = onRemove ?? (id && ctx?.onRemove ? () => ctx.onRemove?.(id) : undefined);
    const pause = onPause ?? (id && ctx?.onPause ? () => ctx.onPause?.(id) : undefined);
    const resume = onResume ?? (id && ctx?.onResume ? () => ctx.onResume?.(id) : undefined);
    const cancel = onCancel ?? (id && ctx?.onCancel ? () => ctx.onCancel?.(id) : undefined);
    const retry = onRetry ?? (id && ctx?.onRetry ? () => ctx.onRetry?.(id) : undefined);
    const editable = ctx?.editable !== false;

    const commitEdit = () => {
      const next = draft.trim();
      if (!next) return;
      onEditCommit?.(next);
      if (id) ctx?.onEdit?.(id, next);
      setEditing(false);
    };

    return (
      <li
        ref={ref}
        data-slot="queue-item"
        data-status={status}
        data-priority={priority}
        data-sortable={sortable ? "true" : undefined}
        data-editing={editing ? "true" : undefined}
        className={cn(className)}
        style={style}
      >
        {dragHandle ? (
          <button
            type="button"
            data-slot="queue-item-handle"
            aria-label={labels.drag}
            className="dsn-queue-drag-handle"
            {...dragAttributes}
            {...dragListeners}
          >
            <GripVertical />
          </button>
        ) : null}

        <StatusIcon status={status} />

        <div data-slot="queue-item-body">
          {editing ? (
            <div data-slot="queue-item-edit">
              <Input
                size="sm"
                value={draft}
                aria-label={labels.edit}
                onChange={(event) => setDraft(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    event.preventDefault();
                    commitEdit();
                  }
                  if (event.key === "Escape") {
                    event.preventDefault();
                    onEditCancel?.();
                    setEditing(false);
                  }
                }}
              />
              <Button type="button" size="icon-sm" variant="ghost" aria-label={labels.save} onClick={commitEdit}>
                <CircleCheck />
              </Button>
              <Button
                type="button"
                size="icon-sm"
                variant="ghost"
                aria-label={labels.cancelEdit}
                onClick={() => {
                  onEditCancel?.();
                  setEditing(false);
                }}
              >
                <X />
              </Button>
            </div>
          ) : (
            <>
              <p data-slot="queue-item-title">{body}</p>
              {detail ? <p data-slot="queue-item-detail">{detail}</p> : null}
              <QueueAttachments attachments={attachments} />
            </>
          )}
        </div>

        <div data-slot="queue-item-meta">
          {priority !== "normal" ? (
            <Badge size="sm" variant={PRIORITY_VARIANT[priority]} appearance="soft">
              {priority}
            </Badge>
          ) : null}
        </div>

        {!editing ? (
          <div data-slot="queue-item-actions">
            {editable && status === "pending" ? (
              <Button
                type="button"
                size="icon-sm"
                variant="ghost"
                aria-label={labels.edit}
                onClick={() => {
                  onEditStart?.();
                  setEditing(true);
                }}
              >
                <Pencil />
              </Button>
            ) : null}
            {status === "running" && pause ? (
              <Button type="button" size="icon-sm" variant="ghost" aria-label={labels.pause} onClick={pause}>
                <PauseGlyph />
              </Button>
            ) : null}
            {status === "paused" && resume ? (
              <Button type="button" size="icon-sm" variant="ghost" aria-label={labels.resume} onClick={resume}>
                <PlayGlyph />
              </Button>
            ) : null}
            {(status === "running" || status === "paused" || status === "pending") && cancel ? (
              <Button type="button" size="icon-sm" variant="ghost" aria-label={labels.cancel} onClick={cancel}>
                <X />
              </Button>
            ) : null}
            {(status === "error" || status === "cancelled") && retry ? (
              <Button type="button" size="icon-sm" variant="ghost" aria-label={labels.retry} onClick={retry}>
                <RefreshCw />
              </Button>
            ) : null}
            {remove && status !== "running" ? (
              <Button type="button" size="icon-sm" variant="ghost" aria-label={labels.remove} onClick={remove}>
                <Trash2 />
              </Button>
            ) : null}
          </div>
        ) : null}
      </li>
    );
  },
);

export const Queue = React.forwardRef<QueueHandle, QueueProps>(function Queue(
  {
    items: itemsProp,
    defaultItems = [],
    onItemsChange,
    onAdd,
    onRemove,
    onEdit,
    onReorder,
    onPause,
    onResume,
    onCancel,
    onRetry,
    title,
    emptyLabel = "Queue is empty",
    addPlaceholder = "Add to queue…",
    reorderable = true,
    editable = true,
    showAdd = true,
    maxHeight = 280,
    labels: labelsProp,
    className,
    children,
    ...props
  },
  ref,
) {
  const editStore = React.useRef(new Map<string, boolean>());
  const [list, setList, listRef] = useControllableItems(itemsProp, defaultItems, onItemsChange);
  const [draft, setDraft] = React.useState("");

  const patchStatus = React.useCallback(
    (id: string, status: QueueItemStatus) => {
      setList((prev) => prev.map((item) => (item.id === id ? { ...item, status } : item)));
    },
    [setList],
  );

  const removeItem = React.useCallback(
    (id: string) => {
      onRemove?.(id);
      setList((prev) => prev.filter((item) => item.id !== id));
      editStore.current.delete(id);
    },
    [onRemove, setList],
  );

  const updateItem = React.useCallback(
    (id: string, patch: Partial<Omit<QueueItemData, "id">>) => {
      setList((prev) => prev.map((item) => (item.id === id ? { ...item, ...patch } : item)));
    },
    [setList],
  );

  const addItem = React.useCallback(
    (partial: Omit<QueueItemData, "id"> & { id?: string }) => {
      const next = createQueueItem(partial);
      onAdd?.(next);
      setList((prev) => [...prev, next]);
      return next.id;
    },
    [onAdd, setList],
  );

  const reorder = React.useCallback(
    (activeId: string, overId: string) => {
      setList((prev) => {
        const oldIndex = prev.findIndex((item) => item.id === activeId);
        const newIndex = prev.findIndex((item) => item.id === overId);
        if (oldIndex < 0 || newIndex < 0 || oldIndex === newIndex) return prev;
        const next = arrayMove(prev, oldIndex, newIndex);
        onReorder?.(next);
        return next;
      });
    },
    [onReorder, setList],
  );

  React.useImperativeHandle(
    ref,
    () => ({
      addItem,
      removeItem,
      updateItem,
      reorder,
      clear: (statuses) => {
        setList((prev) => {
          if (!statuses?.length) {
            editStore.current.clear();
            return [];
          }
          const drop = new Set(statuses);
          for (const item of prev) {
            if (drop.has(item.status)) editStore.current.delete(item.id);
          }
          return prev.filter((item) => !drop.has(item.status));
        });
      },
      getItems: () => listRef.current,
    }),
    [addItem, listRef, removeItem, reorder, setList, updateItem],
  );

  const handleEdit = React.useCallback(
    (id: string, content: string) => {
      onEdit?.(id, content);
      updateItem(id, { content });
    },
    [onEdit, updateItem],
  );

  const handlePause = React.useCallback(
    (id: string) => {
      onPause?.(id);
      patchStatus(id, "paused");
    },
    [onPause, patchStatus],
  );

  const handleResume = React.useCallback(
    (id: string) => {
      onResume?.(id);
      patchStatus(id, "running");
    },
    [onResume, patchStatus],
  );

  const handleCancel = React.useCallback(
    (id: string) => {
      onCancel?.(id);
      patchStatus(id, "cancelled");
    },
    [onCancel, patchStatus],
  );

  const handleRetry = React.useCallback(
    (id: string) => {
      onRetry?.(id);
      patchStatus(id, "pending");
    },
    [onRetry, patchStatus],
  );

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  const onDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    reorder(String(active.id), String(over.id));
  };

  const activeItems = list.filter((item) => ACTIVE_STATUSES.includes(item.status));
  const pendingItems = list.filter((item) => PENDING_STATUSES.includes(item.status));
  const terminalItems = list.filter((item) => TERMINAL_STATUSES.includes(item.status));
  const sortableIds = pendingItems.map((item) => item.id);
  const dataMode = itemsProp !== undefined || defaultItems.length > 0 || onItemsChange != null || !children;

  const callbacks = React.useMemo(
    () => ({
      onRemove: removeItem,
      onEdit: handleEdit,
      onPause: handlePause,
      onResume: handleResume,
      onCancel: handleCancel,
      onRetry: handleRetry,
      editable,
      reorderable,
      labels: { ...DEFAULT_LABELS, ...labelsProp },
    }),
    [editable, handleCancel, handleEdit, handlePause, handleResume, handleRetry, labelsProp, removeItem, reorderable],
  );

  const submitDraft = () => {
    const text = draft.trim();
    if (!text) return;
    addItem({ content: text, status: "pending" });
    setDraft("");
  };

  return (
    <QueueEditStoreContext.Provider value={editStore}>
      <QueueCallbacksContext.Provider value={callbacks}>
        <section
          data-slot="queue"
          aria-label={typeof title === "string" ? title : "Queue"}
          className={cn(className)}
          {...props}
        >
          <div data-slot="queue-header">
            {title != null ? <h3 data-slot="queue-title">{title}</h3> : null}
            {dataMode ? (
              <Badge size="sm" variant="secondary" appearance="soft" data-slot="queue-count">
                {list.length}
              </Badge>
            ) : null}
          </div>

          {dataMode ? (
            <div data-slot="queue-viewport" className="dsn-scroll" style={{ maxHeight }}>
              {list.length === 0 ? <QueueEmpty>{emptyLabel}</QueueEmpty> : null}

              {activeItems.length > 0 ? (
                <QueueSection title="Running" count={activeItems.length}>
                  <ol data-slot="queue-list" data-kind="active">
                    {activeItems.map((item) => (
                      <QueueItem key={item.id} item={item} />
                    ))}
                  </ol>
                </QueueSection>
              ) : null}

              {pendingItems.length > 0 ? (
                <QueueSection title="Pending" count={pendingItems.length}>
                  {reorderable ? (
                    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onDragEnd}>
                      <SortableContext items={sortableIds} strategy={verticalListSortingStrategy}>
                        <ol data-slot="queue-list" data-kind="pending">
                          {pendingItems.map((item) => (
                            <SortableQueueItem key={item.id} item={item} />
                          ))}
                        </ol>
                      </SortableContext>
                    </DndContext>
                  ) : (
                    <ol data-slot="queue-list" data-kind="pending">
                      {pendingItems.map((item) => (
                        <QueueItem key={item.id} item={item} />
                      ))}
                    </ol>
                  )}
                </QueueSection>
              ) : null}

              {terminalItems.length > 0 ? (
                <QueueSection title="Done" count={terminalItems.length}>
                  <ol data-slot="queue-list" data-kind="done">
                    {terminalItems.map((item) => (
                      <QueueItem key={item.id} item={item} />
                    ))}
                  </ol>
                </QueueSection>
              ) : null}
            </div>
          ) : (
            <ol data-slot="queue-list" className="dsn-scroll" style={{ maxHeight, overflow: "auto" }}>
              {children}
            </ol>
          )}

          {dataMode && showAdd ? (
            <form
              data-slot="queue-add"
              onSubmit={(event) => {
                event.preventDefault();
                submitDraft();
              }}
            >
              <Input
                size="sm"
                value={draft}
                placeholder={addPlaceholder}
                aria-label={addPlaceholder}
                onChange={(event) => setDraft(event.target.value)}
              />
              <Button type="submit" size="icon-sm" variant="outline" aria-label="Add" disabled={!draft.trim()}>
                <Plus />
              </Button>
            </form>
          ) : null}
        </section>
      </QueueCallbacksContext.Provider>
    </QueueEditStoreContext.Provider>
  );
});
