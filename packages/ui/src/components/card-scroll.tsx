"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "@dsnewline/icons";
import { cn } from "@dsnewline/utils";

/** Suggested AspectRatio ratios for CardScroll sizes (width / height). */
export const cardScrollRatios = {
  s: 100 / 92,
  m: 100 / 62,
  l: 100 / 30,
} as const;

export type CardScrollSize = "s" | "m" | "l" | false;

export type CardScrollProps = Omit<React.ComponentProps<"div">, "ref"> & {
  /** Card width preset. `false` = content-driven width. */
  size?: CardScrollSize;
  /** Horizontal edge padding around the track. */
  padding?: boolean;
  /**
   * Arrows over the content:
   * - `true` — fade in on hover when scrollable
   * - `"always"` — always visible when scrollable
   * - `false` — never
   */
  showArrows?: boolean | "always";
  /** List wrapper around cards (default `ul`). */
  listAs?: "ul" | "ol" | "div";
  prevLabel?: string;
  nextLabel?: string;
};

export const CardScroll = React.forwardRef<HTMLDivElement, CardScrollProps>(
  (
    {
      className,
      children,
      size = "s",
      padding = false,
      showArrows = true,
      listAs = "ul",
      prevLabel = "Previous",
      nextLabel = "Next",
      ...props
    },
    forwardedRef,
  ) => {
    const trackRef = React.useRef<HTMLElement | null>(null);
    const [canPrev, setCanPrev] = React.useState(false);
    const [canNext, setCanNext] = React.useState(false);
    const [hovered, setHovered] = React.useState(false);

    const updateArrows = React.useCallback(() => {
      const el = trackRef.current;
      if (!el) return;
      const max = el.scrollWidth - el.clientWidth;
      const left = el.scrollLeft;
      setCanPrev(left > 2);
      setCanNext(left < max - 2);
    }, []);

    React.useEffect(() => {
      const el = trackRef.current;
      if (!el) return;
      updateArrows();
      el.addEventListener("scroll", updateArrows, { passive: true });
      const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(updateArrows) : null;
      ro?.observe(el);
      return () => {
        el.removeEventListener("scroll", updateArrows);
        ro?.disconnect();
      };
    }, [updateArrows, children]);

    const scrollByDir = (dir: -1 | 1) => {
      const el = trackRef.current;
      if (!el) return;
      const amount = Math.max(el.clientWidth * 0.72, 160);
      el.scrollBy({ left: dir * amount, behavior: "smooth" });
    };

    const arrowsEnabled = showArrows !== false;
    const arrowsVisible =
      arrowsEnabled &&
      (showArrows === "always" || hovered) &&
      (canPrev || canNext);

    const isList = listAs === "ul" || listAs === "ol";
    const List = listAs;
    const Item = isList ? "li" : "div";

    return (
      <div
        ref={forwardedRef}
        data-slot="card-scroll"
        data-size={size === false ? "auto" : size}
        data-padding={padding || undefined}
        data-arrows={arrowsVisible ? "visible" : undefined}
        className={cn("dsn-card-scroll", className)}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        {...props}
      >
        <List
          ref={(node: HTMLElement | null) => {
            trackRef.current = node;
          }}
          data-slot="card-scroll-track"
          className="dsn-card-scroll-track"
        >
          {React.Children.map(children, (child, i) => (
            <Item key={React.isValidElement(child) && child.key != null ? child.key : i} className="dsn-card-scroll-item" data-slot="card-scroll-item">
              {child}
            </Item>
          ))}
        </List>

        {arrowsEnabled ? (
          <>
            <button
              type="button"
              className="dsn-card-scroll-arrow dsn-card-scroll-arrow-prev"
              aria-label={prevLabel}
              disabled={!canPrev}
              tabIndex={arrowsVisible && canPrev ? 0 : -1}
              onClick={() => scrollByDir(-1)}
            >
              <ChevronLeft aria-hidden />
            </button>
            <button
              type="button"
              className="dsn-card-scroll-arrow dsn-card-scroll-arrow-next"
              aria-label={nextLabel}
              disabled={!canNext}
              tabIndex={arrowsVisible && canNext ? 0 : -1}
              onClick={() => scrollByDir(1)}
            >
              <ChevronRight aria-hidden />
            </button>
          </>
        ) : null}
      </div>
    );
  },
);
CardScroll.displayName = "CardScroll";
