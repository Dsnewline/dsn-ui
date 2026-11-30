"use client";

import * as React from "react";
import useEmblaCarousel, {
  type UseEmblaCarouselType,
} from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight } from "@dsnewline/icons";
import { cn } from "@dsnewline/utils";

export type CarouselOrientation = "horizontal" | "vertical";
export type CarouselAnimation =
  | "slide"
  | "fade"
  | "scale"
  | "spring"
  | "coverflow"
  | "stack"
  | "marquee"
  | "none";
export type CarouselArrows = "always" | "hover" | "never";
export type CarouselIndicatorVariant =
  | "dots"
  | "lines"
  | "numbers"
  | "progress"
  | "thumbnails"
  | "none";

export type CarouselApi = UseEmblaCarouselType[1];

export type CarouselBreakpoint = {
  slidesPerView?: number;
  slidesPerScroll?: number;
  gap?: number;
  centered?: boolean;
};

type CarouselCtx = {
  carouselRef: ReturnType<typeof useEmblaCarousel>[0];
  api: CarouselApi;
  orientation: CarouselOrientation;
  animation: CarouselAnimation;
  arrows: CarouselArrows;
  arrowsVisible: boolean;
  canPrev: boolean;
  canNext: boolean;
  selected: number;
  count: number;
  scrollPrev: () => void;
  scrollNext: () => void;
  scrollTo: (index: number) => void;
  progress: number;
  loop: boolean;
  slidesPerView: number;
  gap: number;
};

const CarouselContext = React.createContext<CarouselCtx | null>(null);

function useCarousel() {
  const ctx = React.useContext(CarouselContext);
  if (!ctx) throw new Error("Carousel components must be used within <Carousel>");
  return ctx;
}

function resolveBreakpoint(
  width: number,
  base: CarouselBreakpoint,
  breakpoints?: Record<number, CarouselBreakpoint>,
): Required<CarouselBreakpoint> {
  let next: Required<CarouselBreakpoint> = {
    slidesPerView: base.slidesPerView ?? 1,
    slidesPerScroll: base.slidesPerScroll ?? 1,
    gap: base.gap ?? 12,
    centered: base.centered ?? false,
  };
  if (!breakpoints) return next;
  const keys = Object.keys(breakpoints)
    .map(Number)
    .sort((a, b) => a - b);
  for (const key of keys) {
    if (width >= key) next = { ...next, ...breakpoints[key] };
  }
  return next;
}

export type CarouselProps = React.ComponentProps<"div"> & {
  orientation?: CarouselOrientation;
  animation?: CarouselAnimation;
  arrows?: CarouselArrows;
  /** Preferred default indicator style for demos; render <CarouselIndicators /> yourself. */
  indicators?: Exclude<CarouselIndicatorVariant, "thumbnails"> | "none";
  slidesPerView?: number;
  slidesPerScroll?: number;
  gap?: number;
  loop?: boolean;
  autoplay?: boolean;
  autoplayDelay?: number;
  pauseOnHover?: boolean;
  pauseOnFocus?: boolean;
  draggable?: boolean;
  swipe?: boolean;
  centered?: boolean;
  breakpoints?: Record<number, CarouselBreakpoint>;
  opts?: Parameters<typeof useEmblaCarousel>[0];
  setApi?: (api: CarouselApi) => void;
};

export const Carousel = React.forwardRef<HTMLDivElement, CarouselProps>(
  (
    {
      className,
      children,
      orientation = "horizontal",
      animation = "slide",
      arrows = "hover",
      indicators = "dots",
      slidesPerView = 1,
      slidesPerScroll = 1,
      gap = 12,
      loop = false,
      autoplay = false,
      autoplayDelay = 4000,
      pauseOnHover = true,
      pauseOnFocus = true,
      draggable = true,
      swipe = true,
      centered = false,
      breakpoints,
      opts,
      setApi,
      onKeyDownCapture,
      ...props
    },
    ref,
  ) => {
    const rootRef = React.useRef<HTMLDivElement | null>(null);
    const [viewport, setViewport] = React.useState(() =>
      resolveBreakpoint(1024, { slidesPerView, slidesPerScroll, gap, centered }, breakpoints),
    );
    const [canPrev, setCanPrev] = React.useState(false);
    const [canNext, setCanNext] = React.useState(false);
    const [selected, setSelected] = React.useState(0);
    const [count, setCount] = React.useState(0);
    const [progress, setProgress] = React.useState(0);
    const [hovered, setHovered] = React.useState(false);
    const progressRaf = React.useRef<number | null>(null);

    const isMarquee = animation === "marquee";
    const isCoverflow = animation === "coverflow";
    const isStack = animation === "stack";
    const isFade = animation === "fade";

    const autoplayPlugin = React.useMemo(() => {
      if (!autoplay && !isMarquee) return [];
      return [
        Autoplay({
          delay: isMarquee ? 16 : autoplayDelay,
          stopOnInteraction: !isMarquee,
          stopOnMouseEnter: pauseOnHover,
          stopOnFocusIn: pauseOnFocus,
          playOnInit: true,
        }),
      ];
    }, [autoplay, autoplayDelay, isMarquee, pauseOnFocus, pauseOnHover]);

    const [carouselRef, api] = useEmblaCarousel(
      {
        axis: orientation === "vertical" ? "y" : "x",
        loop: loop || isMarquee || isCoverflow || isStack,
        align: viewport.centered || isCoverflow ? "center" : "start",
        dragFree: isMarquee,
        containScroll: isCoverflow || isStack || isMarquee ? false : "trimSnaps",
        slidesToScroll: isFade ? 1 : viewport.slidesPerScroll,
        watchDrag: Boolean(draggable && swipe && animation !== "none"),
        duration: animation === "spring" ? 28 : animation === "none" ? 0 : 22,
        ...opts,
      },
      autoplayPlugin,
    );

    const syncBreakpoints = React.useCallback(() => {
      const width = rootRef.current?.clientWidth ?? window.innerWidth;
      setViewport(
        resolveBreakpoint(width, { slidesPerView, slidesPerScroll, gap, centered }, breakpoints),
      );
    }, [breakpoints, centered, gap, slidesPerScroll, slidesPerView]);

    React.useEffect(() => {
      syncBreakpoints();
      window.addEventListener("resize", syncBreakpoints);
      return () => window.removeEventListener("resize", syncBreakpoints);
    }, [syncBreakpoints]);

    const onSelect = React.useCallback((instance: NonNullable<CarouselApi>) => {
      setSelected(instance.selectedScrollSnap());
      setCanPrev(instance.canScrollPrev());
      setCanNext(instance.canScrollNext());
      setCount(instance.scrollSnapList().length);
    }, []);

    React.useEffect(() => {
      if (!api) return;
      setApi?.(api);
      onSelect(api);
      const syncSelectedClass = () => {
        const current = api.selectedScrollSnap();
        api.slideNodes().forEach((node, index) => {
          node.classList.toggle("is-selected", index === current);
          if (index === current) node.setAttribute("data-selected", "");
          else node.removeAttribute("data-selected");
        });
      };
      syncSelectedClass();
      api.on("reInit", onSelect);
      api.on("select", onSelect);
      api.on("reInit", syncSelectedClass);
      api.on("select", syncSelectedClass);
      return () => {
        api.off("reInit", onSelect);
        api.off("select", onSelect);
        api.off("reInit", syncSelectedClass);
        api.off("select", syncSelectedClass);
      };
    }, [api, onSelect, setApi]);

    React.useEffect(() => {
      if (!api || (!autoplay && indicators !== "progress")) return;
      const tick = () => {
        const plugin = api.plugins()?.autoplay as
          | { timeUntilNext?: () => number | null }
          | undefined;
        const left = plugin?.timeUntilNext?.();
        if (typeof left === "number" && autoplayDelay > 0) {
          setProgress(1 - Math.max(0, Math.min(1, left / autoplayDelay)));
        }
        progressRaf.current = window.requestAnimationFrame(tick);
      };
      progressRaf.current = window.requestAnimationFrame(tick);
      return () => {
        if (progressRaf.current) cancelAnimationFrame(progressRaf.current);
      };
    }, [api, autoplay, autoplayDelay, indicators]);

    const scrollPrev = React.useCallback(() => api?.scrollPrev(), [api]);
    const scrollNext = React.useCallback(() => api?.scrollNext(), [api]);
    const scrollTo = React.useCallback((index: number) => api?.scrollTo(index), [api]);

    const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
      onKeyDownCapture?.(event);
      if (event.defaultPrevented) return;
      const vertical = orientation === "vertical";
      if ((vertical && event.key === "ArrowUp") || (!vertical && event.key === "ArrowLeft")) {
        event.preventDefault();
        scrollPrev();
      }
      if ((vertical && event.key === "ArrowDown") || (!vertical && event.key === "ArrowRight")) {
        event.preventDefault();
        scrollNext();
      }
      if (event.key === "Home") {
        event.preventDefault();
        scrollTo(0);
      }
      if (event.key === "End") {
        event.preventDefault();
        scrollTo(Math.max(count - 1, 0));
      }
    };

    const arrowsVisible =
      arrows !== "never" && (arrows === "always" || hovered) && (canPrev || canNext || loop || isMarquee);

    const ctx = React.useMemo<CarouselCtx>(
      () => ({
        carouselRef,
        api,
        orientation,
        animation,
        arrows,
        arrowsVisible,
        canPrev,
        canNext,
        selected,
        count,
        scrollPrev,
        scrollNext,
        scrollTo,
        progress,
        loop,
        slidesPerView: viewport.slidesPerView,
        gap: viewport.gap,
      }),
      [
        animation,
        api,
        arrows,
        arrowsVisible,
        canNext,
        canPrev,
        carouselRef,
        count,
        loop,
        orientation,
        progress,
        scrollNext,
        scrollPrev,
        scrollTo,
        selected,
        viewport.gap,
        viewport.slidesPerView,
      ],
    );

    const setRefs = React.useCallback(
      (node: HTMLDivElement | null) => {
        rootRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      },
      [ref],
    );

    return (
      <CarouselContext.Provider value={ctx}>
        <div
          ref={setRefs}
          data-slot="carousel"
          data-orientation={orientation}
          data-animation={animation}
          data-arrows={arrowsVisible ? "visible" : arrows}
          data-indicators={indicators}
          className={cn("dsn-carousel", className)}
          role="region"
          aria-roledescription="carousel"
          tabIndex={0}
          onKeyDownCapture={handleKeyDown}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          style={
            {
              "--carousel-gap": `${viewport.gap}px`,
              "--carousel-slides": String(viewport.slidesPerView),
            } as React.CSSProperties
          }
          {...props}
        >
          {children}
        </div>
      </CarouselContext.Provider>
    );
  },
);
Carousel.displayName = "Carousel";

export type CarouselContentProps = React.ComponentProps<"div">;

export const CarouselContent = React.forwardRef<HTMLDivElement, CarouselContentProps>(
  ({ className, children, ...props }, ref) => {
    const { carouselRef, orientation } = useCarousel();
    return (
      <div ref={carouselRef} className="dsn-carousel-viewport">
        <div
          ref={ref}
          data-slot="carousel-content"
          className={cn(
            "dsn-carousel-container",
            orientation === "vertical" && "dsn-carousel-container--vertical",
            className,
          )}
          {...props}
        >
          {children}
        </div>
      </div>
    );
  },
);
CarouselContent.displayName = "CarouselContent";

export type CarouselItemProps = React.ComponentProps<"div">;

export const CarouselItem = React.forwardRef<HTMLDivElement, CarouselItemProps>(
  ({ className, children, ...props }, ref) => {
    const { animation, slidesPerView, gap, orientation } = useCarousel();
    const basis =
      animation === "fade" || animation === "stack"
        ? "100%"
        : `calc((100% - ${(slidesPerView - 1) * gap}px) / ${slidesPerView})`;

    return (
      <div
        ref={ref}
        role="group"
        aria-roledescription="slide"
        data-slot="carousel-item"
        data-animation={animation}
        className={cn("dsn-carousel-item", className)}
        style={
          orientation === "vertical"
            ? { flex: `0 0 ${basis}`, height: basis, maxHeight: basis }
            : { flex: `0 0 ${basis}` }
        }
        {...props}
      >
        {children}
      </div>
    );
  },
);
CarouselItem.displayName = "CarouselItem";

export type CarouselButtonProps = React.ComponentProps<"button">;

export const CarouselPrevious = React.forwardRef<HTMLButtonElement, CarouselButtonProps>(
  ({ className, ...props }, ref) => {
    const { scrollPrev, canPrev, loop, orientation, arrows } = useCarousel();
    if (arrows === "never") return null;
    return (
      <button
        ref={ref}
        type="button"
        data-slot="carousel-previous"
        className={cn(
          "dsn-carousel-arrow dsn-carousel-arrow--prev",
          orientation === "vertical" && "dsn-carousel-arrow--vertical",
          className,
        )}
        disabled={!loop && !canPrev}
        onClick={scrollPrev}
        {...props}
      >
        {orientation === "vertical" ? (
          <ChevronLeft aria-hidden className="rotate-90" />
        ) : (
          <ChevronLeft aria-hidden />
        )}
      </button>
    );
  },
);
CarouselPrevious.displayName = "CarouselPrevious";

export const CarouselNext = React.forwardRef<HTMLButtonElement, CarouselButtonProps>(
  ({ className, ...props }, ref) => {
    const { scrollNext, canNext, loop, orientation, arrows } = useCarousel();
    if (arrows === "never") return null;
    return (
      <button
        ref={ref}
        type="button"
        data-slot="carousel-next"
        className={cn(
          "dsn-carousel-arrow dsn-carousel-arrow--next",
          orientation === "vertical" && "dsn-carousel-arrow--vertical",
          className,
        )}
        disabled={!loop && !canNext}
        onClick={scrollNext}
        {...props}
      >
        {orientation === "vertical" ? (
          <ChevronRight aria-hidden className="rotate-90" />
        ) : (
          <ChevronRight aria-hidden />
        )}
      </button>
    );
  },
);
CarouselNext.displayName = "CarouselNext";

export type CarouselIndicatorsProps = React.ComponentProps<"div"> & {
  variant?: Exclude<CarouselIndicatorVariant, "none" | "thumbnails">;
};

export function CarouselIndicators({
  className,
  variant = "dots",
  ...props
}: CarouselIndicatorsProps) {
  const { count, selected, scrollTo, progress } = useCarousel();
  if (count <= 1) return null;

  return (
    <div
      data-slot="carousel-indicators"
      data-variant={variant}
      className={cn("dsn-carousel-indicators", className)}
      {...props}
    >
      {variant === "progress" ? (
        <div className="dsn-carousel-progress-track" aria-hidden>
          {Array.from({ length: count }, (_, index) => (
            <button
              key={index}
              type="button"
              className={cn(
                "dsn-carousel-progress-seg",
                index === selected && "is-active",
                index < selected && "is-done",
              )}
              aria-label={`Go to slide ${index + 1}`}
              onClick={() => scrollTo(index)}
            >
              <span
                className="dsn-carousel-progress-fill"
                style={{
                  transform:
                    index === selected
                      ? `scaleX(${progress})`
                      : index < selected
                        ? "scaleX(1)"
                        : "scaleX(0)",
                }}
              />
            </button>
          ))}
        </div>
      ) : (
        Array.from({ length: count }, (_, index) => (
          <button
            key={index}
            type="button"
            className={cn(
              "dsn-carousel-indicator",
              `dsn-carousel-indicator--${variant}`,
              index === selected && "is-active",
            )}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={index === selected ? "true" : undefined}
            onClick={() => scrollTo(index)}
          >
            {variant === "numbers" ? index + 1 : null}
          </button>
        ))
      )}
    </div>
  );
}

export type CarouselThumbnailsProps = React.ComponentProps<"div">;

export function CarouselThumbnails({ className, children, ...props }: CarouselThumbnailsProps) {
  const { selected, scrollTo } = useCarousel();
  const items = React.Children.toArray(children);

  return (
    <div
      data-slot="carousel-thumbnails"
<<<<<<< HEAD
      className={cn("dsn-carousel-thumbnails", "dsn-scroll", className)}
=======
      className={cn("dsn-carousel-thumbnails", className)}
>>>>>>> f81a7022d0b802f3075f4ba038bb01295a62613f
      {...props}
    >
      {items.map((child, index) => (
        <button
          key={index}
          type="button"
          className={cn("dsn-carousel-thumb", index === selected && "is-active")}
          aria-label={`Show slide ${index + 1}`}
          aria-current={index === selected ? "true" : undefined}
          onClick={() => scrollTo(index)}
        >
          {child}
        </button>
      ))}
    </div>
  );
}
