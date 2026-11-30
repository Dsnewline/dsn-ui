"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import {
  Toaster as SonnerToaster,
  toast as sonnerToast,
  type ExternalToast,
  type ToasterProps as SonnerToasterProps,
} from "sonner";
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Download,
  File,
  ImageIcon,
  Info,
  Loader2,
  Mail,
  Megaphone,
  RefreshCw,
  Upload,
  Wifi,
  WifiOff,
  X,
} from "@dsnewline/icons";
import { cn } from "@dsnewline/utils";
import { Avatar, AvatarFallback, AvatarImage } from "./avatar";
import { Button } from "./button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./dialog";

/* ——— Types ——— */

export type ToastPosition =
  | "top-left"
  | "top-center"
  | "top-right"
  | "center-left"
  | "center"
  | "center-right"
  | "bottom-left"
  | "bottom-center"
  | "bottom-right";

export type ToastSize = "xs" | "sm" | "md" | "lg" | "xl" | "full";

export type ToastVariant =
  | "default"
  | "solid"
  | "soft"
  | "outline"
  | "glass"
  | "elevated"
  | "minimal"
  | "compact"
  | "gradient"
  | "monochrome"
  | "inverted"
  | "ios";

export type ToastStatus =
  | "default"
  | "success"
  | "error"
  | "warning"
  | "info"
  | "loading";

export type ToastAnimation =
  | "fade"
  | "slide"
  | "scale"
  | "pop"
  | "spring"
  | "bounce"
  | "blur"
  | "flip"
  | "elastic"
  | "expand"
  | "collapse"
  | "none";

export type ToastKind =
  | "default"
  | "success"
  | "error"
  | "warning"
  | "info"
  | "loading"
  | "promise"
  | "progress"
  | "action"
  | "undo"
  | "confirm"
  | "persistent"
  | "dismissible"
  | "silent"
  | "custom"
  | "rich"
  | "avatar"
  | "message"
  | "image"
  | "file"
  | "upload"
  | "download"
  | "network"
  | "update"
  | "system"
  | "countdown"
  | "grouped"
  | "banner"
  | "center"
  | "hud"
  | "floating"
  | "island";

export type DsnToastOptions = Omit<ExternalToast, "position"> & {
  title?: React.ReactNode;
  description?: React.ReactNode;
  icon?: React.ReactNode;
  status?: ToastStatus;
  kind?: ToastKind;
  size?: ToastSize;
  variant?: ToastVariant;
  position?: ToastPosition;
  animation?: ToastAnimation;
  enterAnimation?: ToastAnimation;
  exitAnimation?: ToastAnimation;
  durationMs?: number;
  easing?: string;
  silent?: boolean;
  dismissible?: boolean;
  persistent?: boolean;
  progress?: number;
  avatarSrc?: string;
  avatarFallback?: string;
  imageSrc?: string;
  fileName?: string;
  fileMeta?: string;
  actionLabel?: string;
  onAction?: () => void;
  cancelLabel?: string;
  onCancel?: () => void;
  undoLabel?: string;
  onUndo?: () => void;
  confirmLabel?: string;
  onConfirm?: () => void;
  groupId?: string;
  countdown?: number;
  radius?: number | string;
  shadow?: boolean;
  backdropBlur?: boolean;
  border?: boolean;
  padding?: number | string;
  opacity?: number;
  className?: string;
  children?: React.ReactNode;
};

type LayerToast = {
  id: string;
  options: DsnToastOptions;
  createdAt: number;
};

type ToastLayerApi = {
  push: (options: DsnToastOptions) => string;
  update: (id: string, options: Partial<DsnToastOptions>) => void;
  dismiss: (id?: string) => void;
};

const ToastLayerContext = React.createContext<ToastLayerApi | null>(null);
let layerApiRef: ToastLayerApi | null = null;
const groupCounts = new Map<string, { id: string; count: number }>();

const CENTER_POSITIONS = new Set<ToastPosition>([
  "center",
  "center-left",
  "center-right",
]);

const SONNER_POSITIONS = new Set([
  "top-left",
  "top-center",
  "top-right",
  "bottom-left",
  "bottom-center",
  "bottom-right",
]);

function uid(prefix = "toast") {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}`;
}

function statusIcon(status?: ToastStatus) {
  switch (status) {
    case "success":
      return <CheckCircle2 />;
    case "error":
      return <AlertCircle />;
    case "warning":
      return <AlertTriangle />;
    case "info":
      return <Info />;
    case "loading":
      return <Loader2 className="dsn-toast-spin" />;
    default:
      return null;
  }
}

function isCenterPosition(position?: ToastPosition) {
  return position != null && CENTER_POSITIONS.has(position);
}

function toSonnerPosition(
  position?: ToastPosition,
): ExternalToast["position"] | undefined {
  if (!position || !SONNER_POSITIONS.has(position)) return undefined;
  return position as ExternalToast["position"];
}

/* ——— Toast card ——— */

function ToastCard({
  options,
  onDismiss,
}: {
  options: DsnToastOptions;
  onDismiss?: () => void;
}) {
  const {
    title,
    description,
    icon,
    status = "default",
    kind = "default",
    size = "md",
    variant = "default",
    animation = "slide",
    enterAnimation,
    progress,
    avatarSrc,
    avatarFallback,
    imageSrc,
    fileName,
    fileMeta,
    actionLabel,
    onAction,
    cancelLabel,
    onCancel,
    undoLabel,
    onUndo,
    confirmLabel,
    onConfirm,
    countdown,
    dismissible = true,
    className,
    children,
    radius,
    shadow,
    backdropBlur,
    border,
    padding,
    opacity,
  } = options;

  const resolvedIcon = icon ?? statusIcon(status);

  return (
    <div
      data-slot="toast"
      data-kind={kind}
      data-status={status}
      data-size={size}
      data-variant={variant}
      data-animation={enterAnimation ?? animation}
      className={cn("dsn-toast", className)}
      style={
        {
          borderRadius: radius == null ? undefined : typeof radius === "number" ? `${radius}px` : radius,
          padding: padding == null ? undefined : typeof padding === "number" ? `${padding}px` : padding,
          opacity,
          boxShadow: shadow === false ? "none" : undefined,
          borderWidth: border === false ? 0 : undefined,
          backdropFilter: backdropBlur ? "blur(12px)" : undefined,
        } as React.CSSProperties
      }
    >
      {resolvedIcon ? <span className="dsn-toast-icon">{resolvedIcon}</span> : null}

      {avatarSrc || avatarFallback ? (
        <Avatar size="sm" className="dsn-toast-avatar" name={String(avatarFallback ?? title ?? "")}>
          {avatarSrc ? <AvatarImage src={avatarSrc} alt="" /> : null}
          <AvatarFallback name={avatarFallback} />
        </Avatar>
      ) : null}

      <div className="dsn-toast-body">
        {title ? <div className="dsn-toast-title">{title}</div> : null}
        {description ? <div className="dsn-toast-description">{description}</div> : null}
        {fileName ? (
          <div className="dsn-toast-file">
            <File className="size-3.5" />
            <span>{fileName}</span>
            {fileMeta ? <span className="dsn-toast-file-meta">{fileMeta}</span> : null}
          </div>
        ) : null}
        {typeof progress === "number" ? (
          <div className="dsn-toast-progress" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
            <div className="dsn-toast-progress-bar" style={{ width: `${Math.max(0, Math.min(100, progress))}%` }} />
          </div>
        ) : null}
        {typeof countdown === "number" ? (
          <div className="dsn-toast-countdown">{countdown}s</div>
        ) : null}
        {imageSrc ? <img src={imageSrc} alt="" className="dsn-toast-image" /> : null}
        {children}
        {(actionLabel || undoLabel || confirmLabel || cancelLabel) && (
          <div className="dsn-toast-actions">
            {confirmLabel ? (
              <Button size="sm" onClick={() => { onConfirm?.(); onDismiss?.(); }}>
                {confirmLabel}
              </Button>
            ) : null}
            {actionLabel ? (
              <Button size="sm" onClick={() => { onAction?.(); onDismiss?.(); }}>
                {actionLabel}
              </Button>
            ) : null}
            {undoLabel ? (
              <Button size="sm" variant="ghost" onClick={() => { onUndo?.(); onDismiss?.(); }}>
                {undoLabel}
              </Button>
            ) : null}
            {cancelLabel ? (
              <Button size="sm" variant="ghost" onClick={() => { onCancel?.(); onDismiss?.(); }}>
                {cancelLabel}
              </Button>
            ) : null}
          </div>
        )}
      </div>

      {dismissible !== false ? (
        <button type="button" className="dsn-toast-close" aria-label="Close" onClick={onDismiss}>
          <X className="size-3.5" />
        </button>
      ) : null}
    </div>
  );
}

function showViaSonner(options: DsnToastOptions) {
  const id = options.id ?? uid();
  const duration =
    options.persistent || options.kind === "persistent"
      ? Infinity
      : options.durationMs ?? options.duration;

  return sonnerToast.custom(
    (toastId) => (
      <ToastCard
        options={options}
        onDismiss={() => sonnerToast.dismiss(toastId)}
      />
    ),
    {
      id,
      duration,
      position: toSonnerPosition(options.position),
      dismissible: options.dismissible !== false && options.kind !== "persistent",
      unstyled: true,
      className: cn("dsn-toast-sonner", options.className),
    },
  );
}

function showToast(options: DsnToastOptions) {
  const position = options.position ?? "bottom-right";

  if (options.groupId) {
    const existing = groupCounts.get(options.groupId);
    if (existing) {
      existing.count += 1;
      const next = {
        ...options,
        id: existing.id,
        title: options.title ?? "Grouped",
        description: `${existing.count} notifications`,
        kind: "grouped" as const,
      };
      if (isCenterPosition(position) && layerApiRef) {
        layerApiRef.update(existing.id, next);
      } else {
        showViaSonner(next);
      }
      return existing.id;
    }
  }

  if (isCenterPosition(position) || options.kind === "center" || options.kind === "hud" || options.kind === "island") {
    if (!layerApiRef) {
      return showViaSonner({ ...options, position: "top-center" });
    }
    const id = layerApiRef.push({
      ...options,
      position: options.kind === "hud" || options.kind === "island" ? "center" : position,
      id: options.id ?? uid(),
    });
    if (options.groupId) {
      groupCounts.set(options.groupId, { id, count: 1 });
    }
    return id;
  }

  const id = String(showViaSonner({ ...options, position }));
  if (options.groupId) {
    groupCounts.set(options.groupId, { id, count: 1 });
  }
  return id;
}

function base(
  status: ToastStatus,
  kind: ToastKind,
  title: React.ReactNode,
  options: DsnToastOptions = {},
) {
  return showToast({
    status,
    kind,
    title,
    icon: options.icon ?? statusIcon(status),
    ...options,
  });
}

/* ——— Public toast API ——— */

type ToastFn = ((title: React.ReactNode, options?: DsnToastOptions) => string | number) & {
  success: (title: React.ReactNode, options?: DsnToastOptions) => string | number;
  error: (title: React.ReactNode, options?: DsnToastOptions) => string | number;
  warning: (title: React.ReactNode, options?: DsnToastOptions) => string | number;
  info: (title: React.ReactNode, options?: DsnToastOptions) => string | number;
  loading: (title: React.ReactNode, options?: DsnToastOptions) => string | number;
  message: (title: React.ReactNode, options?: DsnToastOptions) => string | number;
  promise: <T>(
    promise: Promise<T> | (() => Promise<T>),
    messages: {
      loading: React.ReactNode;
      success: React.ReactNode | ((data: T) => React.ReactNode);
      error: React.ReactNode | ((err: unknown) => React.ReactNode);
    },
    options?: DsnToastOptions,
  ) => Promise<T>;
  progress: (title: React.ReactNode, options?: DsnToastOptions & { progress?: number }) => string;
  action: (title: React.ReactNode, options: DsnToastOptions & { actionLabel: string; onAction: () => void }) => string | number;
  undo: (title: React.ReactNode, options: DsnToastOptions & { onUndo: () => void }) => string | number;
  confirm: (title: React.ReactNode, options: DsnToastOptions & { onConfirm: () => void }) => string | number;
  persistent: (title: React.ReactNode, options?: DsnToastOptions) => string | number;
  dismissible: (title: React.ReactNode, options?: DsnToastOptions) => string | number;
  silent: (title: React.ReactNode, options?: DsnToastOptions) => string | number;
  custom: (content: React.ReactNode, options?: DsnToastOptions) => string | number;
  rich: (options: DsnToastOptions) => string | number;
  avatar: (title: React.ReactNode, options: DsnToastOptions & { avatarSrc?: string; avatarFallback?: string }) => string | number;
  image: (title: React.ReactNode, options: DsnToastOptions & { imageSrc: string }) => string | number;
  file: (title: React.ReactNode, options: DsnToastOptions & { fileName: string }) => string | number;
  upload: (title: React.ReactNode, options?: DsnToastOptions) => string | number;
  download: (title: React.ReactNode, options?: DsnToastOptions) => string | number;
  network: (online: boolean, options?: DsnToastOptions) => string | number;
  update: (title: React.ReactNode, options?: DsnToastOptions) => string | number;
  system: (title: React.ReactNode, options?: DsnToastOptions) => string | number;
  countdown: (title: React.ReactNode, options: DsnToastOptions & { countdown: number }) => string;
  grouped: (title: React.ReactNode, options: DsnToastOptions & { groupId: string }) => string | number;
  banner: (title: React.ReactNode, options?: DsnToastOptions) => string | number;
  center: (title: React.ReactNode, options?: DsnToastOptions) => string | number;
  hud: (title: React.ReactNode, options?: DsnToastOptions) => string | number;
  floating: (title: React.ReactNode, options?: DsnToastOptions) => string | number;
  island: (title: React.ReactNode, options?: DsnToastOptions) => string | number;
  dismiss: (id?: string | number) => void;
};

function createToastApi(): ToastFn {
  const api = ((title: React.ReactNode, options?: DsnToastOptions) =>
    base("default", "default", title, options)) as ToastFn;

  api.success = (title, options) => base("success", "success", title, options);
  api.error = (title, options) => base("error", "error", title, options);
  api.warning = (title, options) => base("warning", "warning", title, options);
  api.info = (title, options) => base("info", "info", title, options);
  api.loading = (title, options) =>
    base("loading", "loading", title, { persistent: true, ...options });
  api.message = (title, options) =>
    showToast({
      kind: "message",
      status: "info",
      title,
      icon: options?.icon ?? <Mail />,
      ...options,
    });

  api.promise = async (promise, messages, options) => {
    const id = String(
      base("loading", "promise", messages.loading, { persistent: true, ...options }),
    );
    try {
      const value = await (typeof promise === "function" ? promise() : promise);
      const successTitle =
        typeof messages.success === "function" ? messages.success(value) : messages.success;
      showToast({
        id,
        kind: "promise",
        status: "success",
        title: successTitle,
        icon: <CheckCircle2 />,
        persistent: false,
        durationMs: options?.durationMs ?? 3200,
        ...options,
      });
      return value;
    } catch (error) {
      const errorTitle =
        typeof messages.error === "function" ? messages.error(error) : messages.error;
      showToast({
        id,
        kind: "promise",
        status: "error",
        title: errorTitle,
        icon: <AlertCircle />,
        persistent: false,
        durationMs: options?.durationMs ?? 4200,
        ...options,
      });
      throw error;
    }
  };

  api.progress = (title, options = {}) => {
    const id = String(options.id ?? uid("progress"));
    showToast({
      kind: "progress",
      status: "loading",
      title,
      progress: options.progress ?? 0,
      persistent: true,
      icon: <Loader2 className="dsn-toast-spin" />,
      ...options,
      id,
    });
    return id;
  };

  api.action = (title, options) =>
    showToast({ kind: "action", title, status: "default", ...options });
  api.undo = (title, options) =>
    showToast({
      kind: "undo",
      title,
      undoLabel: options.undoLabel ?? "Undo",
      ...options,
    });
  api.confirm = (title, options) =>
    showToast({
      kind: "confirm",
      title,
      confirmLabel: options.confirmLabel ?? "Confirm",
      cancelLabel: options.cancelLabel ?? "Cancel",
      persistent: true,
      ...options,
    });
  api.persistent = (title, options) =>
    showToast({ kind: "persistent", title, persistent: true, ...options });
  api.dismissible = (title, options) =>
    showToast({ kind: "dismissible", title, dismissible: true, ...options });
  api.silent = (title, options) =>
    showToast({ kind: "silent", title, silent: true, animation: "fade", ...options });
  api.custom = (content, options) =>
    showToast({ kind: "custom", children: content, ...options });
  api.rich = (options) => showToast({ kind: "rich", ...options });
  api.avatar = (title, options) =>
    showToast({ kind: "avatar", title, ...options });
  api.image = (title, options) =>
    showToast({
      kind: "image",
      title,
      icon: options.icon ?? <ImageIcon />,
      ...options,
    });
  api.file = (title, options) =>
    showToast({
      kind: "file",
      title,
      icon: options.icon ?? <File />,
      ...options,
    });
  api.upload = (title, options) =>
    showToast({
      kind: "upload",
      status: "loading",
      title,
      icon: options?.icon ?? <Upload />,
      progress: options?.progress ?? 12,
      ...options,
    });
  api.download = (title, options) =>
    showToast({
      kind: "download",
      status: "info",
      title,
      icon: options?.icon ?? <Download />,
      progress: options?.progress ?? 35,
      ...options,
    });
  api.network = (online, options) =>
    showToast({
      kind: "network",
      status: online ? "success" : "error",
      title: online ? "Back online" : "No connection",
      icon: online ? <Wifi /> : <WifiOff />,
      ...options,
    });
  api.update = (title, options) =>
    showToast({
      kind: "update",
      status: "info",
      title,
      icon: options?.icon ?? <RefreshCw />,
      actionLabel: options?.actionLabel ?? "Update",
      ...options,
    });
  api.system = (title, options) =>
    showToast({
      kind: "system",
      title,
      icon: options?.icon ?? <Megaphone />,
      variant: options?.variant ?? "soft",
      ...options,
    });

  api.countdown = (title, options) => {
    const id = uid("countdown");
    let remaining = options.countdown;
    showToast({
      ...options,
      id,
      kind: "countdown",
      title,
      countdown: remaining,
      icon: options.icon ?? <Clock />,
      persistent: true,
    });
    const timer = window.setInterval(() => {
      remaining -= 1;
      if (remaining <= 0) {
        window.clearInterval(timer);
        toast.dismiss(id);
        return;
      }
      showToast({
        ...options,
        id,
        kind: "countdown",
        title,
        countdown: remaining,
        icon: options.icon ?? <Clock />,
        persistent: true,
      });
    }, 1000);
    return id;
  };

  api.grouped = (title, options) =>
    showToast({ kind: "grouped", title, ...options });
  api.banner = (title, options) =>
    showToast({
      kind: "banner",
      title,
      size: options?.size ?? "full",
      position: options?.position ?? "top-center",
      variant: options?.variant ?? "solid",
      ...options,
    });
  api.center = (title, options) =>
    showToast({
      kind: "center",
      title,
      position: "center",
      variant: options?.variant ?? "ios",
      animation: options?.animation ?? "scale",
      ...options,
    });
  api.hud = (title, options) =>
    showToast({
      kind: "hud",
      title,
      position: "center",
      variant: options?.variant ?? "inverted",
      size: options?.size ?? "lg",
      animation: options?.animation ?? "pop",
      icon: options?.icon ?? <CheckCircle2 />,
      ...options,
    });
  api.floating = (title, options) =>
    showToast({
      kind: "floating",
      title,
      variant: options?.variant ?? "elevated",
      animation: options?.animation ?? "spring",
      ...options,
    });
  api.island = (title, options) =>
    showToast({
      kind: "island",
      title,
      position: "center",
      variant: options?.variant ?? "inverted",
      size: options?.size ?? "sm",
      animation: options?.animation ?? "expand",
      ...options,
    });

  api.dismiss = (id) => {
    if (id == null) {
      sonnerToast.dismiss();
      layerApiRef?.dismiss();
      return;
    }
    sonnerToast.dismiss(id);
    layerApiRef?.dismiss(String(id));
  };

  return api;
}

export const toast = createToastApi();

/* ——— Center / HUD layer ——— */

function ToastLayerProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = React.useState<LayerToast[]>([]);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => setMounted(true), []);

  const api = React.useMemo<ToastLayerApi>(
    () => ({
      push: (options) => {
        const id = String(options.id ?? uid("layer"));
        setItems((prev) => [...prev, { id, options: { ...options, id }, createdAt: Date.now() }]);
        const duration =
          options.persistent || options.kind === "persistent"
            ? null
            : options.durationMs ?? (typeof options.duration === "number" ? options.duration : 3200);
        if (duration != null && Number.isFinite(duration)) {
          window.setTimeout(() => {
            setItems((prev) => prev.filter((item) => item.id !== id));
          }, duration);
        }
        return id;
      },
      update: (id, options) => {
        setItems((prev) =>
          prev.map((item) =>
            item.id === id ? { ...item, options: { ...item.options, ...options, id } } : item,
          ),
        );
      },
      dismiss: (id) => {
        setItems((prev) => (id ? prev.filter((item) => item.id !== id) : []));
      },
    }),
    [],
  );

  React.useEffect(() => {
    layerApiRef = api;
    return () => {
      if (layerApiRef === api) layerApiRef = null;
    };
  }, [api]);

  const byPosition = React.useMemo(() => {
    const map = new Map<ToastPosition, LayerToast[]>();
    for (const item of items) {
      const position = item.options.position ?? "center";
      const list = map.get(position) ?? [];
      list.push(item);
      map.set(position, list);
    }
    return map;
  }, [items]);

  return (
    <ToastLayerContext.Provider value={api}>
      {children}
      {mounted
        ? createPortal(
            <div className="dsn-toast-layer" aria-live="polite" aria-relevant="additions">
              {[...byPosition.entries()].map(([position, list]) => (
                <div
                  key={position}
                  className="dsn-toast-layer-region"
                  data-position={position}
                >
                  {list.map((item) => (
                    <ToastCard
                      key={item.id}
                      options={item.options}
                      onDismiss={() => api.dismiss(item.id)}
                    />
                  ))}
                </div>
              ))}
            </div>,
            document.body,
          )
        : null}
    </ToastLayerContext.Provider>
  );
}

/* ——— Toaster ——— */

export type ToasterProps = Omit<SonnerToasterProps, "position"> & {
  position?: ToastPosition;
  offset?: number | string;
  mobileOffset?: number | string;
  gap?: number;
  safeArea?: boolean;
  container?: HTMLElement | null;
  zIndex?: number;
  size?: ToastSize;
  variant?: ToastVariant;
  animation?: ToastAnimation;
};

export function Toaster({
  className,
  theme = "system",
  position = "bottom-right",
  offset = 16,
  mobileOffset,
  gap = 10,
  safeArea = true,
  zIndex = 1000,
  size = "md",
  variant = "default",
  animation = "slide",
  ...props
}: ToasterProps) {
  const sonnerPosition = (
    isCenterPosition(position) ? "bottom-right" : position
  ) as SonnerToasterProps["position"];

  return (
    <ToastLayerProvider>
      <SonnerToaster
        theme={theme}
        position={sonnerPosition}
        offset={offset}
        mobileOffset={mobileOffset ?? offset}
        gap={gap}
        className={cn("dsn-toaster", className)}
        style={
          {
            "--dsn-toast-z": zIndex,
            "--dsn-toast-gap": typeof gap === "number" ? `${gap}px` : gap,
            zIndex,
          } as React.CSSProperties
        }
        toastOptions={{
          unstyled: true,
          classNames: {
            toast: cn(
              "dsn-toast-sonner",
              `dsn-toast-size-${size}`,
              `dsn-toast-variant-${variant}`,
              `dsn-toast-anim-${animation}`,
            ),
          },
        }}
        {...props}
      />
      {safeArea ? <div className="dsn-toast-safe-area" aria-hidden /> : null}
    </ToastLayerProvider>
  );
}

/* ——— Blocking loading overlay ——— */

type BlockingState = {
  open: boolean;
  title?: React.ReactNode;
  description?: React.ReactNode;
  progress?: number;
  mode?: "spinner" | "bar" | "circular";
  blur?: boolean;
  cancelLabel?: string;
  onCancel?: () => void;
  container?: HTMLElement | null;
  status?: "loading" | "success" | "error";
};

type BlockingApi = {
  open: (options?: Partial<BlockingState>) => void;
  update: (options: Partial<BlockingState>) => void;
  success: (title?: React.ReactNode, description?: React.ReactNode) => void;
  error: (title?: React.ReactNode, description?: React.ReactNode) => void;
  close: () => void;
};

const BlockingContext = React.createContext<BlockingApi | null>(null);
let blockingApiRef: BlockingApi | null = null;

export function BlockingLoadingProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = React.useState<BlockingState>({
    open: false,
    mode: "spinner",
    status: "loading",
    blur: true,
  });
  const previouslyFocused = React.useRef<HTMLElement | null>(null);

  const api = React.useMemo<BlockingApi>(
    () => ({
      open: (options = {}) => {
        previouslyFocused.current = document.activeElement as HTMLElement | null;
        setState((prev) => ({
          ...prev,
          open: true,
          status: "loading",
          title: "Loading…",
          description: undefined,
          progress: undefined,
          ...options,
        }));
      },
      update: (options) => setState((prev) => ({ ...prev, ...options, open: true })),
      success: (title = "Done", description) => {
        setState((prev) => ({
          ...prev,
          open: true,
          status: "success",
          title,
          description,
          progress: 100,
        }));
        window.setTimeout(() => {
          setState((prev) => ({ ...prev, open: false }));
          previouslyFocused.current?.focus?.();
        }, 900);
      },
      error: (title = "Something went wrong", description) => {
        setState((prev) => ({
          ...prev,
          open: true,
          status: "error",
          title,
          description,
        }));
      },
      close: () => {
        setState((prev) => ({ ...prev, open: false }));
        previouslyFocused.current?.focus?.();
      },
    }),
    [],
  );

  React.useEffect(() => {
    blockingApiRef = api;
    return () => {
      if (blockingApiRef === api) blockingApiRef = null;
    };
  }, [api]);

  React.useEffect(() => {
    if (!state.open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [state.open]);

  const content = (
    <div
      className={cn(
        "dsn-blocking-toast",
        state.blur && "is-blur",
        state.container && "is-contained",
      )}
      data-status={state.status}
      role="alertdialog"
      aria-modal="true"
      aria-busy={state.status === "loading"}
    >
      <div className="dsn-blocking-card">
        {state.status === "loading" && state.mode === "spinner" ? (
          <Loader2 className="dsn-blocking-spinner" />
        ) : null}
        {state.status === "loading" && state.mode === "circular" ? (
          <div
            className="dsn-blocking-circular"
            style={
              {
                "--p": `${state.progress ?? 0}%`,
              } as React.CSSProperties
            }
          />
        ) : null}
        {state.status === "success" ? <CheckCircle2 className="dsn-blocking-status is-success" /> : null}
        {state.status === "error" ? <AlertCircle className="dsn-blocking-status is-error" /> : null}
        {state.title ? <div className="dsn-blocking-title">{state.title}</div> : null}
        {state.description ? (
          <div className="dsn-blocking-description">{state.description}</div>
        ) : null}
        {state.status === "loading" && (state.mode === "bar" || typeof state.progress === "number") ? (
          <div className="dsn-toast-progress">
            <div
              className="dsn-toast-progress-bar"
              style={{ width: `${state.progress ?? 0}%` }}
            />
          </div>
        ) : null}
        {state.cancelLabel && state.status === "loading" ? (
          <Button
            size="sm"
            variant="ghost"
            className="mt-3"
            onClick={() => {
              state.onCancel?.();
              api.close();
            }}
          >
            {state.cancelLabel}
          </Button>
        ) : null}
        {state.status === "error" ? (
          <Button size="sm" className="mt-3" onClick={() => api.close()}>
            Close
          </Button>
        ) : null}
      </div>
    </div>
  );

  return (
    <BlockingContext.Provider value={api}>
      {children}
      {state.open ? (
        state.container ? (
          createPortal(content, state.container)
        ) : (
          <Dialog open onOpenChange={(open) => !open && api.close()}>
            <DialogContent
              overlay
              dismissible={false}
              showClose={false}
              className="dsn-blocking-dialog border-0 bg-transparent p-0 shadow-none"
            >
              <DialogHeader className="sr-only">
                <DialogTitle>{state.title ?? "Loading"}</DialogTitle>
                <DialogDescription>{state.description ?? "Please wait"}</DialogDescription>
              </DialogHeader>
              {content}
            </DialogContent>
          </Dialog>
        )
      ) : null}
    </BlockingContext.Provider>
  );
}

export function useBlockingLoading() {
  const ctx = React.useContext(BlockingContext);
  if (!ctx) {
    throw new Error("useBlockingLoading must be used within BlockingLoadingProvider");
  }
  return ctx;
}

export const blockingToast = {
  open: (options?: Partial<BlockingState>) => blockingApiRef?.open(options),
  update: (options: Partial<BlockingState>) => blockingApiRef?.update(options),
  success: (title?: React.ReactNode, description?: React.ReactNode) =>
    blockingApiRef?.success(title, description),
  error: (title?: React.ReactNode, description?: React.ReactNode) =>
    blockingApiRef?.error(title, description),
  close: () => blockingApiRef?.close(),
};

export type LoadingOverlayProps = Partial<BlockingState> & {
  open?: boolean;
  className?: string;
};

/** Declarative blocking overlay. Prefer `blockingToast` for imperative flows. */
export function LoadingOverlay({
  open = false,
  title = "Loading…",
  description,
  progress,
  mode = "spinner",
  blur = true,
  cancelLabel,
  onCancel,
  className,
}: LoadingOverlayProps) {
  if (!open) return null;
  return (
    <div className={cn("dsn-blocking-toast", blur && "is-blur", className)} role="alertdialog" aria-modal="true">
      <div className="dsn-blocking-card">
        {mode === "spinner" ? <Loader2 className="dsn-blocking-spinner" /> : null}
        {title ? <div className="dsn-blocking-title">{title}</div> : null}
        {description ? <div className="dsn-blocking-description">{description}</div> : null}
        {typeof progress === "number" || mode === "bar" ? (
          <div className="dsn-toast-progress">
            <div className="dsn-toast-progress-bar" style={{ width: `${progress ?? 0}%` }} />
          </div>
        ) : null}
        {cancelLabel ? (
          <Button size="sm" variant="ghost" className="mt-3" onClick={onCancel}>
            {cancelLabel}
          </Button>
        ) : null}
      </div>
    </div>
  );
}
