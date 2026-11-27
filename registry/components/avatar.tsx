"use client";

import * as React from "react";
import * as AvatarPrimitive from "@radix-ui/react-avatar";
import { cva, type VariantProps } from "class-variance-authority";
import { BadgeCheck, Camera, User } from "@dsnewline/icons";
import { cn } from "@dsnewline/utils";

export type AvatarSize = "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl";
export type AvatarShape = "circle" | "rounded" | "square";
export type AvatarStatusValue = "online" | "offline" | "away" | "busy";

const AVATAR_PALETTE = [
  { bg: "oklch(0.88 0.08 25)", fg: "oklch(0.35 0.12 25)" },
  { bg: "oklch(0.88 0.08 55)", fg: "oklch(0.35 0.12 55)" },
  { bg: "oklch(0.88 0.08 95)", fg: "oklch(0.35 0.12 95)" },
  { bg: "oklch(0.88 0.08 145)", fg: "oklch(0.32 0.1 145)" },
  { bg: "oklch(0.88 0.07 195)", fg: "oklch(0.32 0.1 195)" },
  { bg: "oklch(0.88 0.07 240)", fg: "oklch(0.32 0.12 240)" },
  { bg: "oklch(0.88 0.08 285)", fg: "oklch(0.32 0.12 285)" },
  { bg: "oklch(0.88 0.08 330)", fg: "oklch(0.35 0.12 330)" },
] as const;

export function getAvatarColorFromName(name: string) {
  let hash = 0;
  for (let i = 0; i < name.length; i += 1) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return AVATAR_PALETTE[Math.abs(hash) % AVATAR_PALETTE.length]!;
}

export function getAvatarInitials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0]!.slice(0, 2).toUpperCase();
  return `${parts[0]![0] ?? ""}${parts[parts.length - 1]![0] ?? ""}`.toUpperCase();
}

const avatarVariants = cva("dsn-avatar", {
  variants: {
    size: {
      xs: "dsn-avatar--xs",
      sm: "dsn-avatar--sm",
      md: "dsn-avatar--md",
      lg: "dsn-avatar--lg",
      xl: "dsn-avatar--xl",
      "2xl": "dsn-avatar--2xl",
      "3xl": "dsn-avatar--3xl",
    },
    shape: {
      circle: "dsn-avatar--circle",
      rounded: "dsn-avatar--rounded",
      square: "dsn-avatar--square",
    },
  },
  defaultVariants: {
    size: "md",
    shape: "circle",
  },
});

export type AvatarProps = React.ComponentProps<typeof AvatarPrimitive.Root> &
  VariantProps<typeof avatarVariants> & {
    /** Seed for automatic soft background / text color. */
    name?: string;
    /** Apply palette color derived from `name`. */
    colorFromName?: boolean;
    /** Story-style ring around the avatar. */
    ring?: boolean | "gradient";
    /** Custom ring color (solid ring). */
    ringColor?: string;
    /** Hover / press scale feedback. */
    interactive?: boolean;
  };

export const Avatar = React.forwardRef<
  React.ComponentRef<typeof AvatarPrimitive.Root>,
  AvatarProps
>(
  (
    {
      className,
      size = "md",
      shape = "circle",
      name,
      colorFromName = false,
      ring = false,
      ringColor,
      interactive = false,
      style,
      ...props
    },
    ref,
  ) => {
    const palette = colorFromName && name ? getAvatarColorFromName(name) : undefined;
    return (
      <AvatarPrimitive.Root
        ref={ref}
        data-slot="avatar"
        data-size={size ?? "md"}
        data-shape={shape ?? "circle"}
        data-ring={ring === true ? "solid" : ring || undefined}
        data-interactive={interactive ? "true" : undefined}
        className={cn(
          avatarVariants({ size, shape }),
          ring && "dsn-avatar--ring",
          ring === "gradient" && "dsn-avatar--ring-gradient",
          interactive && "dsn-avatar--interactive",
          className,
        )}
        style={
          {
            ...style,
            ...(palette
              ? ({
                  "--avatar-bg": palette.bg,
                  "--avatar-fg": palette.fg,
                } as React.CSSProperties)
              : null),
            ...(ringColor
              ? ({ "--avatar-ring-color": ringColor } as React.CSSProperties)
              : null),
          } as React.CSSProperties
        }
        {...props}
      />
    );
  },
);
Avatar.displayName = "Avatar";

export type AvatarImageProps = React.ComponentProps<typeof AvatarPrimitive.Image>;

export const AvatarImage = React.forwardRef<
  React.ComponentRef<typeof AvatarPrimitive.Image>,
  AvatarImageProps
>(({ className, ...props }, ref) => (
  <AvatarPrimitive.Image
    ref={ref}
    data-slot="avatar-image"
    className={cn("dsn-avatar-image", className)}
    {...props}
  />
));
AvatarImage.displayName = "AvatarImage";

export type AvatarFallbackProps = React.ComponentProps<typeof AvatarPrimitive.Fallback> & {
  /** Used for initials when children are omitted. */
  name?: string;
};

export const AvatarFallback = React.forwardRef<
  React.ComponentRef<typeof AvatarPrimitive.Fallback>,
  AvatarFallbackProps
>(({ className, name, children, ...props }, ref) => (
  <AvatarPrimitive.Fallback
    ref={ref}
    data-slot="avatar-fallback"
    className={cn("dsn-avatar-fallback", className)}
    {...props}
  >
    {children ?? (name ? getAvatarInitials(name) : null)}
  </AvatarPrimitive.Fallback>
));
AvatarFallback.displayName = "AvatarFallback";

export type AvatarPlaceholderProps = React.ComponentProps<typeof AvatarPrimitive.Fallback>;

export const AvatarPlaceholder = React.forwardRef<
  React.ComponentRef<typeof AvatarPrimitive.Fallback>,
  AvatarPlaceholderProps
>(({ className, children, ...props }, ref) => (
  <AvatarPrimitive.Fallback
    ref={ref}
    data-slot="avatar-placeholder"
    className={cn("dsn-avatar-placeholder", className)}
    {...props}
  >
    {children ?? <User aria-hidden className="dsn-avatar-placeholder-icon" />}
  </AvatarPrimitive.Fallback>
));
AvatarPlaceholder.displayName = "AvatarPlaceholder";

export type AvatarStatusProps = React.ComponentProps<"span"> & {
  status?: AvatarStatusValue;
  label?: string;
};

export const AvatarStatus = React.forwardRef<HTMLSpanElement, AvatarStatusProps>(
  ({ className, status = "online", label, ...props }, ref) => {
    const resolvedLabel =
      label ??
      ({
        online: "Online",
        offline: "Offline",
        away: "Away",
        busy: "Busy",
      }[status]);
    return (
      <span
        ref={ref}
        data-slot="avatar-status"
        data-status={status}
        className={cn("dsn-avatar-status", className)}
        role="status"
        aria-label={resolvedLabel}
        {...props}
      />
    );
  },
);
AvatarStatus.displayName = "AvatarStatus";

export type AvatarBadgeProps = React.ComponentProps<"span"> & {
  /** Built-in verified check mark. */
  verified?: boolean;
};

export const AvatarBadge = React.forwardRef<HTMLSpanElement, AvatarBadgeProps>(
  ({ className, verified = false, children, ...props }, ref) => (
    <span
      ref={ref}
      data-slot="avatar-badge"
      data-verified={verified ? "true" : undefined}
      className={cn("dsn-avatar-badge", verified && "dsn-avatar-badge--verified", className)}
      {...props}
    >
      {children ?? (verified ? <BadgeCheck aria-hidden className="dsn-avatar-badge-icon" /> : null)}
    </span>
  ),
);
AvatarBadge.displayName = "AvatarBadge";

export type AvatarGroupProps = React.ComponentProps<"div"> & {
  max?: number;
  size?: AvatarSize;
  shape?: AvatarShape;
};

export function AvatarGroup({
  className,
  children,
  max = 4,
  size = "md",
  shape = "circle",
  ...props
}: AvatarGroupProps) {
  const items = React.Children.toArray(children).filter(React.isValidElement);
  const visible = items.slice(0, Math.max(max, 0));
  const overflow = Math.max(items.length - visible.length, 0);

  return (
    <div
      data-slot="avatar-group"
      data-size={size}
      className={cn("dsn-avatar-group", className)}
      {...props}
    >
      {visible.map((child, index) =>
        React.cloneElement(child as React.ReactElement<AvatarProps>, {
          size,
          shape,
          className: cn(
            "dsn-avatar-group-item",
            (child as React.ReactElement<AvatarProps>).props.className,
          ),
          style: {
            ...(child as React.ReactElement<AvatarProps>).props.style,
            zIndex: visible.length - index,
          },
        }),
      )}
      {overflow > 0 ? (
        <Avatar size={size} shape={shape} className="dsn-avatar-group-item dsn-avatar-group-overflow">
          <AvatarFallback>+{overflow}</AvatarFallback>
        </Avatar>
      ) : null}
    </div>
  );
}

export type AvatarWithTextProps = React.ComponentProps<"div"> & {
  size?: AvatarSize;
  shape?: AvatarShape;
  name: string;
  description?: React.ReactNode;
  src?: string;
  alt?: string;
  colorFromName?: boolean;
  avatar?: React.ReactNode;
};

export function AvatarWithText({
  className,
  size = "md",
  shape = "circle",
  name,
  description,
  src,
  alt,
  colorFromName = true,
  avatar,
  children,
  ...props
}: AvatarWithTextProps) {
  return (
    <div data-slot="avatar-with-text" className={cn("dsn-avatar-with-text", className)} {...props}>
      {avatar ?? (
        <Avatar size={size} shape={shape} name={name} colorFromName={colorFromName}>
          {src ? <AvatarImage src={src} alt={alt ?? name} /> : null}
          <AvatarFallback name={name} />
        </Avatar>
      )}
      <div className="dsn-avatar-with-text-copy">
        <div className="dsn-avatar-with-text-name">{name}</div>
        {description ? (
          <div className="dsn-avatar-with-text-description">{description}</div>
        ) : null}
        {children}
      </div>
    </div>
  );
}

export type AvatarSkeletonProps = React.ComponentProps<"div"> &
  VariantProps<typeof avatarVariants>;

export function AvatarSkeleton({
  className,
  size = "md",
  shape = "circle",
  ...props
}: AvatarSkeletonProps) {
  return (
    <div
      data-slot="avatar-skeleton"
      data-size={size ?? "md"}
      data-shape={shape ?? "circle"}
      className={cn(avatarVariants({ size, shape }), "dsn-avatar-skeleton", className)}
      aria-hidden
      {...props}
    />
  );
}

export type AvatarRingProps = Omit<AvatarProps, "ring"> & {
  children?: React.ReactNode;
  gradient?: boolean;
};

/** Convenience wrapper: avatar with a story-style ring. */
export function AvatarRing({
  gradient = true,
  ringColor,
  className,
  children,
  ...props
}: AvatarRingProps) {
  return (
    <Avatar
      ring={gradient ? "gradient" : true}
      ringColor={ringColor}
      className={cn("dsn-avatar-ring-wrap", className)}
      {...props}
    >
      {children}
    </Avatar>
  );
}

export type AvatarInteractiveProps = Omit<AvatarProps, "interactive">;

export function AvatarInteractive({ className, ...props }: AvatarInteractiveProps) {
  return <Avatar interactive className={cn("dsn-avatar-interactive-wrap", className)} {...props} />;
}

export type AvatarUploadProps = Omit<AvatarProps, "children"> & {
  src?: string | null;
  alt?: string;
  fallback?: React.ReactNode;
  accept?: string;
  changeLabel?: string;
  onFileChange?: (file: File | null) => void;
};

export const AvatarUpload = React.forwardRef<
  React.ComponentRef<typeof AvatarPrimitive.Root>,
  AvatarUploadProps
>(
  (
    {
      className,
      src,
      alt,
      name,
      fallback,
      accept = "image/*",
      changeLabel = "Change photo",
      onFileChange,
      colorFromName = true,
      size = "xl",
      shape = "circle",
      ...props
    },
    ref,
  ) => {
    const inputRef = React.useRef<HTMLInputElement>(null);
    const [preview, setPreview] = React.useState<string | null>(src ?? null);
    const objectUrlRef = React.useRef<string | null>(null);

    React.useEffect(() => {
      setPreview(src ?? null);
    }, [src]);

    React.useEffect(
      () => () => {
        if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current);
      },
      [],
    );

    const openPicker = () => inputRef.current?.click();

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0] ?? null;
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
        objectUrlRef.current = null;
      }
      if (file) {
        const url = URL.createObjectURL(file);
        objectUrlRef.current = url;
        setPreview(url);
      }
      onFileChange?.(file);
      event.target.value = "";
    };

    return (
      <Avatar
        ref={ref}
        size={size}
        shape={shape}
        name={name}
        colorFromName={colorFromName}
        className={cn("dsn-avatar-upload", className)}
        {...props}
      >
        {preview ? <AvatarImage src={preview} alt={alt ?? name ?? ""} /> : null}
        {fallback ??
          (name ? <AvatarFallback name={name} /> : <AvatarPlaceholder />)}
        <button
          type="button"
          className="dsn-avatar-upload-overlay"
          onClick={openPicker}
          aria-label={changeLabel}
        >
          <Camera aria-hidden className="dsn-avatar-upload-icon" />
        </button>
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          className="dsn-avatar-upload-input"
          onChange={handleChange}
          tabIndex={-1}
          aria-hidden
        />
      </Avatar>
    );
  },
);
AvatarUpload.displayName = "AvatarUpload";

export { avatarVariants };
