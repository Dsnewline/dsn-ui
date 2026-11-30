"use client";

import * as React from "react";

export type UseTextareaAutosizeOptions = {
  enabled?: boolean;
  minRows?: number;
  maxRows?: number;
  minHeight?: number | string;
  maxHeight?: number | string;
  animate?: boolean;
  value?: string;
};

function toPx(value: number | string | undefined): number | undefined {
  if (value == null) return undefined;
  if (typeof value === "number") return value;
  if (value.endsWith("px")) return Number.parseFloat(value);
  if (value.endsWith("rem")) return Number.parseFloat(value) * 16;
  const n = Number.parseFloat(value);
  return Number.isFinite(n) ? n : undefined;
}

export function useTextareaAutosize(
  ref: React.RefObject<HTMLTextAreaElement | null>,
  {
    enabled = false,
    minRows = 2,
    maxRows,
    minHeight,
    maxHeight,
    animate = true,
    value,
  }: UseTextareaAutosizeOptions,
) {
  const frame = React.useRef(0);
  const lastHeight = React.useRef<number | null>(null);
  const lastWidth = React.useRef<number | null>(null);

  const resize = React.useCallback(() => {
    const el = ref.current;
    if (!el || !enabled) return;

    const style = window.getComputedStyle(el);
    const lineHeight = Number.parseFloat(style.lineHeight) || 20;
    const paddingY =
      Number.parseFloat(style.paddingTop) + Number.parseFloat(style.paddingBottom);
    const borderY =
      Number.parseFloat(style.borderTopWidth) + Number.parseFloat(style.borderBottomWidth);

    const minH = toPx(minHeight) ?? minRows * lineHeight + paddingY + borderY;
    const maxH =
      toPx(maxHeight) ??
      (maxRows != null ? maxRows * lineHeight + paddingY + borderY : undefined);

    el.style.height = "auto";
    let next = Math.max(el.scrollHeight, minH);
    if (maxH != null) next = Math.min(next, maxH);

    const overflow = maxH != null && el.scrollHeight > maxH ? "auto" : "hidden";
    if (el.style.overflowY !== overflow) el.style.overflowY = overflow;

    if (lastHeight.current != null && Math.abs(lastHeight.current - next) < 0.5) {
      el.style.height = `${lastHeight.current}px`;
      return;
    }

    lastHeight.current = next;
    el.style.height = `${next}px`;

    if (!animate) {
      el.style.transition = "none";
    } else if (!el.style.transition) {
      el.style.transition = "height 120ms ease";
    }
  }, [animate, enabled, maxHeight, maxRows, minHeight, minRows, ref]);

  const schedule = React.useCallback(() => {
    if (!enabled) return;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(resize);
  }, [enabled, resize]);

  React.useLayoutEffect(() => {
    lastHeight.current = null;
    schedule();
    return () => cancelAnimationFrame(frame.current);
  }, [schedule, value]);

  React.useEffect(() => {
    if (!enabled) return;
    const el = ref.current;
    if (!el) return;

    const target = el.parentElement ?? el;
    const onWidthChange = (width: number) => {
      if (lastWidth.current != null && Math.abs(lastWidth.current - width) < 0.5) return;
      lastWidth.current = width;
      lastHeight.current = null;
      schedule();
    };

    const ro =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver((entries) => {
            const entry = entries[0];
            if (!entry) return;
            onWidthChange(entry.contentRect.width);
          })
        : null;
    ro?.observe(target);
    const onWindowResize = () => {
      lastHeight.current = null;
      schedule();
    };
    window.addEventListener("resize", onWindowResize);
    return () => {
      ro?.disconnect();
      window.removeEventListener("resize", onWindowResize);
    };
  }, [enabled, ref, schedule]);

  return { resize: schedule };
}
