"use client";

import * as React from "react";
import { cn } from "@dsnewline/utils";

export type SkeletonAnimation =
  | "pulse"
  | "shimmer"
  | "wave"
  | "fade"
  | "breathing"
  | "none";

export type SkeletonVariant = "rectangle" | "rounded" | "circle" | "text";
export type SkeletonSize = "xs" | "sm" | "md" | "lg" | "xl" | "2xl";

type CssSize = number | string;

function toCssSize(value?: CssSize) {
  if (value == null) return undefined;
  return typeof value === "number" ? `${value}px` : value;
}

type SkeletonGroupContextValue = {
  animation: SkeletonAnimation;
  duration?: string;
  intensity?: number;
  nextIndex: () => number;
};

const SkeletonGroupContext = React.createContext<SkeletonGroupContextValue | null>(null);

export type SkeletonProps = Omit<React.ComponentProps<"div">, "children"> & {
  variant?: SkeletonVariant;
  size?: SkeletonSize;
  animation?: SkeletonAnimation;
  width?: CssSize;
  height?: CssSize;
  minWidth?: CssSize;
  maxWidth?: CssSize;
  radius?: CssSize;
  aspectRatio?: number | string;
  duration?: CssSize;
  delay?: CssSize;
  intensity?: number;
  loading?: boolean;
  children?: React.ReactNode;
};

export const Skeleton = React.forwardRef<HTMLDivElement, SkeletonProps>(
  (
    {
      className,
      variant = "rounded",
      size = "md",
      animation,
      width,
      height,
      minWidth,
      maxWidth,
      radius,
      aspectRatio,
      duration,
      delay,
      intensity,
      loading = true,
      children,
      style,
      ...props
    },
    ref,
  ) => {
    const group = React.useContext(SkeletonGroupContext);
    const indexRef = React.useRef<number | null>(null);
    if (group && indexRef.current == null) {
      indexRef.current = group.nextIndex();
    }

    if (!loading && children != null) {
      return <>{children}</>;
    }

    const resolvedAnimation = animation ?? group?.animation ?? "pulse";
    const resolvedDuration = duration ?? group?.duration;
    const resolvedIntensity = intensity ?? group?.intensity;
    const stagger =
      group && resolvedAnimation === "wave" && indexRef.current != null
        ? `${indexRef.current * 70}ms`
        : undefined;

    return (
      <div
        ref={ref}
        data-slot="skeleton"
        data-variant={variant}
        data-size={size}
        data-animation={resolvedAnimation}
        aria-hidden
        className={cn("dsn-skeleton", className)}
        style={
          {
            width: toCssSize(width),
            height: toCssSize(height),
            minWidth: toCssSize(minWidth),
            maxWidth: toCssSize(maxWidth),
            borderRadius: toCssSize(radius),
            aspectRatio:
              aspectRatio == null
                ? undefined
                : typeof aspectRatio === "number"
                  ? String(aspectRatio)
                  : aspectRatio,
            "--dsn-skeleton-duration": toCssSize(resolvedDuration),
            "--dsn-skeleton-delay": toCssSize(delay) ?? stagger,
            "--dsn-skeleton-intensity":
              resolvedIntensity == null ? undefined : String(resolvedIntensity),
            ...style,
          } as React.CSSProperties
        }
        {...props}
      />
    );
  },
);
Skeleton.displayName = "Skeleton";

export type SkeletonTextProps = SkeletonProps & {
  lines?: number;
  lineHeight?: CssSize;
  lastLineWidth?: CssSize;
  gap?: CssSize;
};

export function SkeletonText({
  lines = 3,
  lineHeight,
  lastLineWidth = "64%",
  gap = 8,
  className,
  ...props
}: SkeletonTextProps) {
  const count = Math.max(1, lines);
  return (
    <div
      data-slot="skeleton-text"
      className={cn("dsn-skeleton-text", className)}
      style={{ gap: toCssSize(gap) }}
    >
      {Array.from({ length: count }, (_, index) => (
        <Skeleton
          key={index}
          variant="text"
          width={index === count - 1 && count > 1 ? lastLineWidth : "100%"}
          height={lineHeight}
          {...props}
        />
      ))}
    </div>
  );
}

export type SkeletonHeadingProps = SkeletonProps & {
  level?: 1 | 2 | 3 | 4 | 5 | 6;
};

export function SkeletonHeading({
  level = 2,
  width = level <= 2 ? "55%" : "40%",
  size,
  ...props
}: SkeletonHeadingProps) {
  const mappedSize: SkeletonSize =
    size ?? (level <= 2 ? "xl" : level === 3 ? "lg" : "md");
  return (
    <Skeleton
      data-slot="skeleton-heading"
      variant="text"
      size={mappedSize}
      width={width}
      {...props}
    />
  );
}

export function SkeletonAvatar({
  size = "md",
  ...props
}: SkeletonProps) {
  return (
    <Skeleton
      data-slot="skeleton-avatar"
      variant="circle"
      size={size}
      {...props}
    />
  );
}

export type SkeletonImageProps = SkeletonProps & {
  aspectRatio?: number | string;
};

export function SkeletonImage({
  aspectRatio = "16 / 9",
  width = "100%",
  radius = "var(--radius-md, 0.5rem)",
  ...props
}: SkeletonImageProps) {
  return (
    <Skeleton
      data-slot="skeleton-image"
      variant="rounded"
      width={width}
      aspectRatio={aspectRatio}
      radius={radius}
      {...props}
    />
  );
}

export function SkeletonButton({
  size = "md",
  width = size === "sm" ? 72 : size === "lg" ? 112 : 88,
  ...props
}: SkeletonProps) {
  return (
    <Skeleton
      data-slot="skeleton-button"
      variant="rounded"
      size={size}
      width={width}
      {...props}
    />
  );
}

export function SkeletonInput({
  width = "100%",
  size = "md",
  className,
  ...props
}: SkeletonProps) {
  return (
    <Skeleton
      data-slot="skeleton-input"
      variant="rounded"
      size={size}
      width={width}
      className={cn("dsn-skeleton-input", className)}
      {...props}
    />
  );
}

export function SkeletonBadge({
  width = 56,
  size = "sm",
  ...props
}: SkeletonProps) {
  return (
    <Skeleton
      data-slot="skeleton-badge"
      variant="rounded"
      size={size}
      width={width}
      radius={999}
      {...props}
    />
  );
}

export function SkeletonIcon({
  size = "md",
  className,
  ...props
}: SkeletonProps) {
  return (
    <Skeleton
      data-slot="skeleton-icon"
      variant="rounded"
      size={size}
      className={cn("dsn-skeleton-icon", className)}
      {...props}
    />
  );
}

export type SkeletonGroupProps = React.ComponentProps<"div"> & {
  animation?: SkeletonAnimation;
  duration?: CssSize;
  delay?: CssSize;
  intensity?: number;
  gap?: CssSize;
  loading?: boolean;
  children?: React.ReactNode;
};

export function SkeletonGroup({
  className,
  animation = "wave",
  duration,
  delay,
  intensity,
  gap = 12,
  loading = true,
  children,
  style,
  ...props
}: SkeletonGroupProps) {
  const counter = React.useRef(0);
  counter.current = 0;
  const value = React.useMemo<SkeletonGroupContextValue>(
    () => ({
      animation,
      duration: toCssSize(duration),
      intensity,
      nextIndex: () => {
        const current = counter.current;
        counter.current += 1;
        return current;
      },
    }),
    [animation, duration, intensity],
  );

  if (!loading && children != null) {
    return <>{children}</>;
  }

  return (
    <SkeletonGroupContext.Provider value={value}>
      <div
        data-slot="skeleton-group"
        data-animation={animation}
        className={cn("dsn-skeleton-group", className)}
        style={
          {
            gap: toCssSize(gap),
            "--dsn-skeleton-duration": toCssSize(duration),
            "--dsn-skeleton-delay": toCssSize(delay),
            "--dsn-skeleton-intensity": intensity == null ? undefined : String(intensity),
            ...style,
          } as React.CSSProperties
        }
        {...props}
      >
        {children}
      </div>
    </SkeletonGroupContext.Provider>
  );
}

export type SkeletonCardProps = SkeletonProps & {
  withImage?: boolean;
  withAvatar?: boolean;
  lines?: number;
};

export function SkeletonCard({
  className,
  withImage = true,
  withAvatar = false,
  lines = 3,
  animation,
  ...props
}: SkeletonCardProps) {
  return (
    <SkeletonGroup
      animation={animation ?? "shimmer"}
      className={cn("dsn-skeleton-card", className)}
      {...props}
    >
      {withImage ? <SkeletonImage aspectRatio="16 / 9" /> : null}
      <div className="dsn-skeleton-stack">
        {withAvatar ? (
          <div className="dsn-skeleton-row">
            <SkeletonAvatar size="sm" />
            <div className="dsn-skeleton-stack is-grow">
              <Skeleton width="42%" size="sm" />
              <Skeleton width="28%" size="xs" />
            </div>
          </div>
        ) : null}
        <SkeletonHeading width="70%" />
        <SkeletonText lines={lines} />
        <div className="dsn-skeleton-row">
          <SkeletonButton size="sm" />
          <SkeletonButton size="sm" width={64} />
        </div>
      </div>
    </SkeletonGroup>
  );
}

export function SkeletonProfile({ className, animation, ...props }: SkeletonProps) {
  return (
    <SkeletonGroup
      animation={animation ?? "shimmer"}
      className={cn("dsn-skeleton-profile", className)}
      {...props}
    >
      <SkeletonImage aspectRatio="3 / 1" radius="var(--radius-lg, 0.75rem)" />
      <div className="dsn-skeleton-profile-body">
        <SkeletonAvatar size="xl" className="dsn-skeleton-profile-avatar" />
        <div className="dsn-skeleton-stack is-grow">
          <SkeletonHeading width="38%" />
          <Skeleton width="52%" size="sm" />
          <SkeletonText lines={2} lastLineWidth="70%" />
          <div className="dsn-skeleton-row">
            <SkeletonButton />
            <SkeletonButton width={96} />
          </div>
        </div>
      </div>
    </SkeletonGroup>
  );
}

export type SkeletonTableProps = SkeletonProps & {
  rows?: number;
  columns?: number;
};

export function SkeletonTable({
  rows = 5,
  columns = 4,
  className,
  animation,
  ...props
}: SkeletonTableProps) {
  return (
    <SkeletonGroup
      animation={animation ?? "wave"}
      className={cn("dsn-skeleton-table", className)}
      gap={10}
      {...props}
    >
      <div
        className="dsn-skeleton-table-row is-head"
        style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
      >
        {Array.from({ length: columns }, (_, index) => (
          <Skeleton key={`h-${index}`} height={12} width="70%" />
        ))}
      </div>
      {Array.from({ length: rows }, (_, row) => (
        <div
          key={row}
          className="dsn-skeleton-table-row"
          style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
        >
          {Array.from({ length: columns }, (_, col) => (
            <Skeleton key={col} height={14} width={col === 0 ? "80%" : "60%"} />
          ))}
        </div>
      ))}
    </SkeletonGroup>
  );
}

export type SkeletonListProps = SkeletonProps & {
  count?: number;
  withAvatar?: boolean;
};

export function SkeletonList({
  count = 4,
  withAvatar = true,
  className,
  animation,
  ...props
}: SkeletonListProps) {
  return (
    <SkeletonGroup
      animation={animation ?? "wave"}
      className={cn("dsn-skeleton-list", className)}
      gap={14}
      {...props}
    >
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className="dsn-skeleton-row">
          {withAvatar ? <SkeletonAvatar /> : <SkeletonIcon />}
          <div className="dsn-skeleton-stack is-grow">
            <Skeleton width="48%" size="sm" />
            <Skeleton width="72%" size="xs" />
          </div>
          <SkeletonBadge />
        </div>
      ))}
    </SkeletonGroup>
  );
}

export type SkeletonChatProps = SkeletonProps & {
  count?: number;
};

export function SkeletonChat({
  count = 5,
  className,
  animation,
  ...props
}: SkeletonChatProps) {
  return (
    <SkeletonGroup
      animation={animation ?? "wave"}
      className={cn("dsn-skeleton-chat", className)}
      gap={12}
      {...props}
    >
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className="dsn-skeleton-row">
          <SkeletonAvatar size="md" />
          <div className="dsn-skeleton-stack is-grow">
            <div className="dsn-skeleton-row is-between">
              <Skeleton width="36%" size="sm" />
              <Skeleton width={40} size="xs" />
            </div>
            <Skeleton width="78%" size="xs" />
          </div>
        </div>
      ))}
    </SkeletonGroup>
  );
}

export type SkeletonMessageProps = SkeletonProps & {
  side?: "in" | "out";
  count?: number;
};

export function SkeletonMessage({
  side = "in",
  count = 3,
  className,
  animation,
  ...props
}: SkeletonMessageProps) {
  return (
    <SkeletonGroup
      animation={animation ?? "pulse"}
      className={cn("dsn-skeleton-messages", className)}
      gap={10}
      {...props}
    >
      {Array.from({ length: count }, (_, index) => {
        const outgoing = side === "out" ? true : index % 2 === 1;
        return (
          <div
            key={index}
            className={cn("dsn-skeleton-message", outgoing && "is-out")}
          >
            {!outgoing ? <SkeletonAvatar size="sm" /> : null}
            <Skeleton
              width={outgoing ? "46%" : "58%"}
              height={36}
              radius={16}
            />
          </div>
        );
      })}
    </SkeletonGroup>
  );
}

export function SkeletonPost({ className, animation, ...props }: SkeletonProps) {
  return (
    <SkeletonGroup
      animation={animation ?? "shimmer"}
      className={cn("dsn-skeleton-post", className)}
      {...props}
    >
      <div className="dsn-skeleton-row">
        <SkeletonAvatar />
        <div className="dsn-skeleton-stack is-grow">
          <Skeleton width="34%" size="sm" />
          <Skeleton width="22%" size="xs" />
        </div>
      </div>
      <SkeletonText lines={2} lastLineWidth="82%" />
      <SkeletonImage aspectRatio="4 / 3" />
      <div className="dsn-skeleton-row">
        <Skeleton width={48} size="sm" />
        <Skeleton width={48} size="sm" />
        <Skeleton width={48} size="sm" />
      </div>
    </SkeletonGroup>
  );
}

export function SkeletonArticle({ className, animation, ...props }: SkeletonProps) {
  return (
    <SkeletonGroup
      animation={animation ?? "shimmer"}
      className={cn("dsn-skeleton-article", className)}
      gap={14}
      {...props}
    >
      <SkeletonBadge width={72} />
      <SkeletonHeading width="78%" level={1} />
      <Skeleton width="42%" size="sm" />
      <SkeletonImage aspectRatio="2 / 1" />
      <SkeletonText lines={5} lastLineWidth="55%" />
    </SkeletonGroup>
  );
}

export function SkeletonProduct({ className, animation, ...props }: SkeletonProps) {
  return (
    <SkeletonGroup
      animation={animation ?? "shimmer"}
      className={cn("dsn-skeleton-product", className)}
      {...props}
    >
      <SkeletonImage aspectRatio="1 / 1" />
      <div className="dsn-skeleton-stack">
        <Skeleton width="70%" size="sm" />
        <Skeleton width="36%" size="md" />
        <SkeletonText lines={2} lastLineWidth="60%" />
        <SkeletonButton width="100%" />
      </div>
    </SkeletonGroup>
  );
}

export type SkeletonGalleryProps = SkeletonProps & {
  count?: number;
  columns?: number;
};

export function SkeletonGallery({
  count = 6,
  columns = 3,
  className,
  animation,
  ...props
}: SkeletonGalleryProps) {
  return (
    <SkeletonGroup
      animation={animation ?? "wave"}
      className={cn("dsn-skeleton-gallery", className)}
      style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
      {...props}
    >
      {Array.from({ length: count }, (_, index) => (
        <SkeletonImage key={index} aspectRatio="1 / 1" />
      ))}
    </SkeletonGroup>
  );
}

export type SkeletonCarouselProps = SkeletonProps & {
  count?: number;
};

export function SkeletonCarousel({
  count = 3,
  className,
  animation,
  ...props
}: SkeletonCarouselProps) {
  return (
    <SkeletonGroup
      animation={animation ?? "shimmer"}
<<<<<<< HEAD
      className={cn("dsn-skeleton-carousel", "dsn-scroll", className)}
=======
      className={cn("dsn-skeleton-carousel", className)}
>>>>>>> f81a7022d0b802f3075f4ba038bb01295a62613f
      {...props}
    >
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className="dsn-skeleton-carousel-item">
          <SkeletonImage aspectRatio="16 / 10" />
          <Skeleton width="70%" size="sm" />
          <Skeleton width="48%" size="xs" />
        </div>
      ))}
    </SkeletonGroup>
  );
}

export type SkeletonFormProps = SkeletonProps & {
  fields?: number;
};

export function SkeletonForm({
  fields = 4,
  className,
  animation,
  ...props
}: SkeletonFormProps) {
  return (
    <SkeletonGroup
      animation={animation ?? "wave"}
      className={cn("dsn-skeleton-form", className)}
      gap={14}
      {...props}
    >
      {Array.from({ length: fields }, (_, index) => (
        <div key={index} className="dsn-skeleton-stack">
          <Skeleton width="28%" size="xs" />
          <SkeletonInput />
        </div>
      ))}
      <div className="dsn-skeleton-row is-end">
        <SkeletonButton width={84} />
        <SkeletonButton width={104} />
      </div>
    </SkeletonGroup>
  );
}

export function SkeletonSettings({ className, animation, ...props }: SkeletonProps) {
  return (
    <SkeletonGroup
      animation={animation ?? "wave"}
      className={cn("dsn-skeleton-settings", className)}
      gap={16}
      {...props}
    >
      {Array.from({ length: 5 }, (_, index) => (
        <div key={index} className="dsn-skeleton-row is-between">
          <div className="dsn-skeleton-stack is-grow">
            <Skeleton width="36%" size="sm" />
            <Skeleton width="58%" size="xs" />
          </div>
          <Skeleton width={42} height={24} radius={999} />
        </div>
      ))}
    </SkeletonGroup>
  );
}

export type SkeletonSidebarProps = SkeletonProps & {
  items?: number;
};

export function SkeletonSidebar({
  items = 7,
  className,
  animation,
  ...props
}: SkeletonSidebarProps) {
  return (
    <SkeletonGroup
      animation={animation ?? "wave"}
      className={cn("dsn-skeleton-sidebar", className)}
      gap={12}
      {...props}
    >
      <Skeleton width="62%" size="md" />
      {Array.from({ length: items }, (_, index) => (
        <div key={index} className="dsn-skeleton-row">
          <SkeletonIcon size="sm" />
          <Skeleton width={`${58 - (index % 3) * 8}%`} size="sm" />
        </div>
      ))}
    </SkeletonGroup>
  );
}

export function SkeletonNavbar({ className, animation, ...props }: SkeletonProps) {
  return (
    <SkeletonGroup
      animation={animation ?? "shimmer"}
      className={cn("dsn-skeleton-navbar", className)}
      {...props}
    >
      <Skeleton width={108} size="md" />
      <div className="dsn-skeleton-row is-grow is-center">
        <Skeleton width={64} size="sm" />
        <Skeleton width={64} size="sm" />
        <Skeleton width={64} size="sm" />
      </div>
      <div className="dsn-skeleton-row">
        <SkeletonIcon />
        <SkeletonAvatar size="sm" />
      </div>
    </SkeletonGroup>
  );
}

export function SkeletonDashboard({ className, animation, ...props }: SkeletonProps) {
  return (
    <SkeletonGroup
      animation={animation ?? "shimmer"}
      className={cn("dsn-skeleton-dashboard", className)}
      gap={16}
      {...props}
    >
      <div className="dsn-skeleton-dashboard-stats">
        {Array.from({ length: 4 }, (_, index) => (
          <div key={index} className="dsn-skeleton-stat">
            <Skeleton width="42%" size="xs" />
            <Skeleton width="58%" size="lg" />
          </div>
        ))}
      </div>
      <div className="dsn-skeleton-dashboard-main">
        <SkeletonChart type="bar" />
        <SkeletonList count={4} />
      </div>
    </SkeletonGroup>
  );
}

export type SkeletonChartProps = SkeletonProps & {
  type?: "bar" | "line" | "pie";
};

export function SkeletonChart({
  type = "bar",
  className,
  animation,
  ...props
}: SkeletonChartProps) {
  return (
    <SkeletonGroup
      animation={animation ?? "wave"}
      className={cn("dsn-skeleton-chart", className)}
      {...props}
    >
      {type === "pie" ? (
        <Skeleton variant="circle" width={140} height={140} className="mx-auto" />
      ) : type === "line" ? (
        <div className="dsn-skeleton-chart-line">
          <Skeleton height={2} width="100%" />
          <Skeleton height={2} width="100%" className="dsn-skeleton-chart-mid" />
          <Skeleton height={2} width="100%" />
        </div>
      ) : (
        <div className="dsn-skeleton-chart-bars">
          {[42, 68, 35, 80, 55, 72, 48].map((height, index) => (
            <Skeleton key={index} style={{ height: `${height}%` }} radius={6} />
          ))}
        </div>
      )}
    </SkeletonGroup>
  );
}

export function SkeletonCalendar({ className, animation, ...props }: SkeletonProps) {
  return (
    <SkeletonGroup
      animation={animation ?? "wave"}
      className={cn("dsn-skeleton-calendar", className)}
      gap={10}
      {...props}
    >
      <div className="dsn-skeleton-row is-between">
        <Skeleton width={96} size="sm" />
        <div className="dsn-skeleton-row">
          <SkeletonIcon size="sm" />
          <SkeletonIcon size="sm" />
        </div>
      </div>
      <div className="dsn-skeleton-calendar-grid">
        {Array.from({ length: 35 }, (_, index) => (
          <Skeleton key={index} height={28} radius={8} />
        ))}
      </div>
    </SkeletonGroup>
  );
}

export function SkeletonFile({ className, animation, ...props }: SkeletonProps) {
  return (
    <SkeletonGroup
      animation={animation ?? "pulse"}
      className={cn("dsn-skeleton-file", className)}
      {...props}
    >
      <div className="dsn-skeleton-row">
        <SkeletonIcon size="lg" />
        <div className="dsn-skeleton-stack is-grow">
          <Skeleton width="58%" size="sm" />
          <Skeleton width="34%" size="xs" />
        </div>
        <SkeletonBadge width={44} />
      </div>
    </SkeletonGroup>
  );
}

export type SkeletonNotificationProps = SkeletonProps & {
  count?: number;
};

export function SkeletonNotification({
  count = 4,
  className,
  animation,
  ...props
}: SkeletonNotificationProps) {
  return (
    <SkeletonGroup
      animation={animation ?? "wave"}
      className={cn("dsn-skeleton-notification", className)}
      gap={12}
      {...props}
    >
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className="dsn-skeleton-row">
          <SkeletonAvatar size="sm" />
          <div className="dsn-skeleton-stack is-grow">
            <Skeleton width="62%" size="sm" />
            <Skeleton width="84%" size="xs" />
          </div>
          <Skeleton width={28} size="xs" />
        </div>
      ))}
    </SkeletonGroup>
  );
}

export function SkeletonPage({ className, animation, ...props }: SkeletonProps) {
  return (
    <SkeletonGroup
      animation={animation ?? "shimmer"}
      className={cn("dsn-skeleton-page", className)}
      gap={16}
      {...props}
    >
      <SkeletonNavbar />
      <div className="dsn-skeleton-page-body">
        <SkeletonSidebar items={6} />
        <div className="dsn-skeleton-stack is-grow">
          <SkeletonHeading width="34%" level={1} />
          <SkeletonDashboard />
        </div>
      </div>
    </SkeletonGroup>
  );
}
