"use client";

import * as React from "react";
import { type FlagRatio } from "../get-flag-url";
import { isFlagCode, normalizeFlagCode } from "../data/countries";
import { useFlagsConfig } from "../provider";

export type FlagProps = Omit<React.ComponentProps<"img">, "src" | "alt" | "width" | "height"> & {
  country: string;
  /** Pixel size (width for 4:3, both sides for square). Default 20. */
  size?: number;
  /** `square` → 1:1, default rectangle → 4:3 */
  variant?: "rectangle" | "square";
  /** Accessible name. Defaults to country code. */
  title?: string;
  rounded?: boolean | number | string;
  /** Override asset base (otherwise FlagsProvider / `/flags`). */
  assetBase?: string;
  className?: string;
};

function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

export const Flag = React.forwardRef<HTMLImageElement, FlagProps>(
  (
    {
      country,
      size = 20,
      variant = "rectangle",
      title,
      rounded = true,
      assetBase: assetBaseProp,
      className,
      style,
      onError,
      ...props
    },
    ref,
  ) => {
    const { assetBase: ctxBase } = useFlagsConfig();
    const assetBase = (assetBaseProp ?? ctxBase ?? "/flags").replace(/\/$/, "");
    const code = normalizeFlagCode(country);
    const ratio: FlagRatio = variant === "square" ? "1x1" : "4x3";
    const known = isFlagCode(code.toUpperCase());
    const [failed, setFailed] = React.useState(false);

    React.useEffect(() => {
      setFailed(false);
    }, [code, ratio, assetBase]);

    const width = size;
    const height = variant === "square" ? size : Math.round((size * 3) / 4);
    const radius =
      rounded === true ? 3 : rounded === false ? 0 : typeof rounded === "number" ? rounded : rounded;

    if (!known || failed) {
      return (
        <span
          role="img"
          aria-label={title ?? country.toUpperCase()}
          className={cn(
            "inline-flex items-center justify-center border border-[var(--border,#303030)] bg-[var(--muted,#212121)] text-[10px] font-medium text-[var(--muted-foreground,#a1a1aa)]",
            className,
          )}
          style={{
            width,
            height,
            borderRadius: radius,
            ...style,
          }}
        >
          {code ? code.toUpperCase().slice(0, 2) : "?"}
        </span>
      );
    }

    const src = `${assetBase}/${ratio}/${code}.svg`;

    return (
      <img
        ref={ref}
        src={src}
        width={width}
        height={height}
        alt={title ?? country.toUpperCase()}
        loading="lazy"
        decoding="async"
        draggable={false}
        className={cn("inline-block object-cover", className)}
        style={{
          width,
          height,
          borderRadius: radius,
          ...style,
        }}
        onError={(event) => {
          setFailed(true);
          onError?.(event);
        }}
        {...props}
      />
    );
  },
);
Flag.displayName = "Flag";
