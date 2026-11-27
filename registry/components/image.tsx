"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import {
  ChevronLeft,
  ChevronRight,
  ImageOff,
  X,
  ZoomIn,
  ZoomOut,
} from "@dsnewline/icons";
import { cn } from "@dsnewline/utils";

export type ImageSource = {
  src: string;
  alt?: string;
  width?: number;
  height?: number;
  fallbackSrc?: string;
};

export type ImageLayout = "auto" | "row" | "column" | "grid";

function isPortrait(item: ImageSource) {
  if (item.width && item.height) return item.height > item.width;
  return false;
}

function resolveRadius(radius: ImageProps["radius"]) {
  if (typeof radius === "number") return `${radius}px`;
  if (radius === "none") return "0px";
  if (radius === "sm") return "var(--radius-sm, 0.375rem)";
  if (radius === "lg") return "var(--radius-lg, 0.75rem)";
  if (radius === "xl") return "var(--radius-xl, 1rem)";
  return "var(--radius-md, 0.5rem)";
}

function pickLayout(items: ImageSource[], forced?: ImageLayout): string {
  if (forced && forced !== "auto") return forced;
  const n = items.length;
  if (n <= 1) return "one";
  if (n === 2) {
    const bothPortrait = items.every(isPortrait);
    return bothPortrait ? "two-col" : "two-row";
  }
  if (n === 3) {
    return isPortrait(items[0]!) ? "three-left" : "three-top";
  }
  return "four";
}

type TileState = "loading" | "loaded" | "error";

function ImageTile({
  item,
  className,
  lazy = true,
  onOpen,
  overlay,
}: {
  item: ImageSource;
  className?: string;
  lazy?: boolean;
  onOpen?: () => void;
  overlay?: React.ReactNode;
}) {
  const [state, setState] = React.useState<TileState>("loading");
  const [src, setSrc] = React.useState(item.src);

  React.useEffect(() => {
    setSrc(item.src);
    setState("loading");
  }, [item.src]);

  return (
    <button
      type="button"
      className={cn("dsn-image-tile", className)}
      onClick={onOpen}
      aria-label={item.alt || "Open image"}
    >
      {state === "loading" ? <span className="dsn-image-skeleton" aria-hidden /> : null}
      {state === "error" ? (
        <span className="dsn-image-fallback" role="img" aria-label={item.alt || "Broken image"}>
          <ImageOff aria-hidden className="dsn-image-fallback-icon" />
        </span>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={item.alt || ""}
          loading={lazy ? "lazy" : "eager"}
          decoding="async"
          className={cn("dsn-image-media", state === "loaded" && "is-loaded")}
          onLoad={() => setState("loaded")}
          onError={() => {
            if (item.fallbackSrc && src !== item.fallbackSrc) {
              setSrc(item.fallbackSrc);
              setState("loading");
              return;
            }
            setState("error");
          }}
        />
      )}
      {overlay}
    </button>
  );
}

export type ImageProps = Omit<React.ComponentProps<"div">, "children"> & {
  items: ImageSource[];
  /** Max visible tiles before +N. */
  max?: number;
  /** Gap between tiles in px (2–4 recommended). */
  gap?: number;
  radius?: number | "none" | "sm" | "md" | "lg" | "xl";
  maxHeight?: number | string;
  maxWidth?: number | string;
  layout?: ImageLayout;
  lazy?: boolean;
  /** Open fullscreen viewer on click (default true). */
  viewer?: boolean;
  onItemClick?: (index: number, item: ImageSource) => void;
};

export function Image({
  className,
  items,
  max = 4,
  gap = 3,
  radius = "md",
  maxHeight = 420,
  maxWidth = "100%",
  layout = "auto",
  lazy = true,
  viewer = true,
  onItemClick,
  style,
  ...props
}: ImageProps) {
  const [open, setOpen] = React.useState(false);
  const [index, setIndex] = React.useState(0);

  const visible = items.slice(0, Math.max(max, 1));
  const hidden = Math.max(items.length - visible.length, 0);
  const mosaic = pickLayout(visible, layout);

  const openAt = (i: number) => {
    onItemClick?.(i, items[i]!);
    if (viewer) {
      setIndex(i);
      setOpen(true);
    }
  };

  return (
    <>
      <div
        data-slot="image"
        data-layout={mosaic}
        data-count={visible.length}
        className={cn("dsn-image", className)}
        style={
          {
            ...style,
            gap: `${gap}px`,
            borderRadius: resolveRadius(radius),
            maxHeight: typeof maxHeight === "number" ? `${maxHeight}px` : maxHeight,
            maxWidth: typeof maxWidth === "number" ? `${maxWidth}px` : maxWidth,
            ["--image-radius" as string]: resolveRadius(radius),
            ["--image-gap" as string]: `${gap}px`,
          } as React.CSSProperties
        }
        {...props}
      >
        {visible.map((item, i) => {
          const isLast = i === visible.length - 1;
          const showMore = isLast && hidden > 0;
          return (
            <ImageTile
              key={`${item.src}-${i}`}
              item={item}
              lazy={lazy}
              className={`dsn-image-cell dsn-image-cell--${i}`}
              onOpen={() => openAt(i)}
              overlay={
                showMore ? (
                  <span className="dsn-image-more" aria-hidden>
                    +{hidden}
                  </span>
                ) : null
              }
            />
          );
        })}
      </div>

      {viewer ? (
        <ImageViewer
          open={open}
          onOpenChange={setOpen}
          items={items}
          index={index}
          onIndexChange={setIndex}
        />
      ) : null}
    </>
  );
}

export type ImageViewerProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  items: ImageSource[];
  index?: number;
  onIndexChange?: (index: number) => void;
  className?: string;
};

export function ImageViewer({
  open,
  onOpenChange,
  items,
  index: indexProp,
  onIndexChange,
  className,
}: ImageViewerProps) {
  const [uncontrolled, setUncontrolled] = React.useState(0);
  const index = indexProp ?? uncontrolled;
  const setIndex = onIndexChange ?? setUncontrolled;
  const [scale, setScale] = React.useState(1);
  const [offset, setOffset] = React.useState({ x: 0, y: 0 });
  const drag = React.useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
    swiping: boolean;
  } | null>(null);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => setMounted(true), []);

  React.useEffect(() => {
    if (!open) {
      setScale(1);
      setOffset({ x: 0, y: 0 });
    }
  }, [open, index]);

  React.useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onOpenChange(false);
      if (event.key === "ArrowLeft") setIndex(Math.max(0, index - 1));
      if (event.key === "ArrowRight") setIndex(Math.min(items.length - 1, index + 1));
      if (event.key === "+" || event.key === "=") setScale((s) => Math.min(4, s + 0.25));
      if (event.key === "-") setScale((s) => Math.max(1, s - 0.25));
      if (event.key === "0") {
        setScale(1);
        setOffset({ x: 0, y: 0 });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, index, items.length, onOpenChange, setIndex]);

  if (!mounted || !open || items.length === 0) return null;

  const current = items[Math.min(Math.max(index, 0), items.length - 1)]!;
  const canPrev = index > 0;
  const canNext = index < items.length - 1;

  const onPointerDown = (event: React.PointerEvent) => {
    (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
    drag.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      originX: offset.x,
      originY: offset.y,
      swiping: scale <= 1,
    };
  };

  const onPointerMove = (event: React.PointerEvent) => {
    const state = drag.current;
    if (!state || state.pointerId !== event.pointerId) return;
    const dx = event.clientX - state.startX;
    const dy = event.clientY - state.startY;
    if (scale > 1) {
      setOffset({ x: state.originX + dx, y: state.originY + dy });
      return;
    }
    if (Math.abs(dx) > 8) state.swiping = true;
  };

  const onPointerUp = (event: React.PointerEvent) => {
    const state = drag.current;
    if (!state || state.pointerId !== event.pointerId) return;
    const dx = event.clientX - state.startX;
    drag.current = null;
    if (scale > 1) return;
    if (state.swiping && Math.abs(dx) > 60) {
      if (dx > 0 && canPrev) setIndex(index - 1);
      if (dx < 0 && canNext) setIndex(index + 1);
    }
  };

  const onWheel = (event: React.WheelEvent) => {
    if (!event.ctrlKey && Math.abs(event.deltaY) < 40) return;
    event.preventDefault();
    setScale((s) => {
      const next = Math.min(4, Math.max(1, s + (event.deltaY < 0 ? 0.15 : -0.15)));
      if (next === 1) setOffset({ x: 0, y: 0 });
      return next;
    });
  };

  return createPortal(
    <div
      className={cn("dsn-image-viewer", className)}
      role="dialog"
      aria-modal="true"
      aria-label={current.alt || "Image viewer"}
    >
      <button
        type="button"
        className="dsn-image-viewer-backdrop"
        aria-label="Close"
        onClick={() => onOpenChange(false)}
      />

      <div className="dsn-image-viewer-toolbar">
        <span className="dsn-image-viewer-counter">
          {index + 1} / {items.length}
        </span>
        <div className="dsn-image-viewer-actions">
          <button
            type="button"
            className="dsn-image-viewer-btn"
            aria-label="Zoom out"
            onClick={() =>
              setScale((s) => {
                const next = Math.max(1, s - 0.25);
                if (next === 1) setOffset({ x: 0, y: 0 });
                return next;
              })
            }
          >
            <ZoomOut aria-hidden />
          </button>
          <button
            type="button"
            className="dsn-image-viewer-btn"
            aria-label="Zoom in"
            onClick={() => setScale((s) => Math.min(4, s + 0.25))}
          >
            <ZoomIn aria-hidden />
          </button>
          <button
            type="button"
            className="dsn-image-viewer-btn"
            aria-label="Close"
            onClick={() => onOpenChange(false)}
          >
            <X aria-hidden />
          </button>
        </div>
      </div>

      {canPrev ? (
        <button
          type="button"
          className="dsn-image-viewer-nav dsn-image-viewer-nav--prev"
          aria-label="Previous image"
          onClick={() => setIndex(index - 1)}
        >
          <ChevronLeft aria-hidden />
        </button>
      ) : null}
      {canNext ? (
        <button
          type="button"
          className="dsn-image-viewer-nav dsn-image-viewer-nav--next"
          aria-label="Next image"
          onClick={() => setIndex(index + 1)}
        >
          <ChevronRight aria-hidden />
        </button>
      ) : null}

      <div
        className="dsn-image-viewer-stage"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onWheel={onWheel}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          key={current.src}
          src={current.src}
          alt={current.alt || ""}
          className="dsn-image-viewer-media is-loaded"
          draggable={false}
          style={{
            transform: `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${scale})`,
          }}
        />
      </div>
    </div>,
    document.body,
  );
}
