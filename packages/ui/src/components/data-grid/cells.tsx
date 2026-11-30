"use client";

import * as React from "react";
import { cn } from "@dsnewline/utils";
import { Avatar, AvatarFallback, AvatarImage } from "../avatar";
import { Badge } from "../badge";
import { Button } from "../button";
import { Checkbox } from "../checkbox";
import { Switch } from "../switch";
import { TruncatedTooltip } from "../tooltip";

function CellShell({
  className,
  align = "left",
  children,
}: {
  className?: string;
  align?: "left" | "center" | "right";
  children: React.ReactNode;
}) {
  return (
    <div data-align={align} className={cn("dsn-grid-cell", className)}>
      {children}
    </div>
  );
}

export function TextCell({
  value,
  truncate = true,
  align,
}: {
  value?: React.ReactNode;
  truncate?: boolean;
  align?: "left" | "center" | "right";
}) {
  const text = value == null ? "" : String(value);
  return (
    <CellShell align={align}>
      {truncate ? (
        <TruncatedTooltip content={text}>
          <span className="dsn-grid-cell-truncate">{text}</span>
        </TruncatedTooltip>
      ) : (
        text
      )}
    </CellShell>
  );
}

export function NumberCell({
  value,
  align = "right",
  locale,
  maximumFractionDigits = 2,
}: {
  value?: number | null;
  align?: "left" | "center" | "right";
  locale?: string;
  maximumFractionDigits?: number;
}) {
  const formatted =
    value == null
      ? "—"
      : new Intl.NumberFormat(locale, { maximumFractionDigits }).format(value);
  return <CellShell align={align}>{formatted}</CellShell>;
}

export function CurrencyCell({
  value,
  currency = "USD",
  locale,
  align = "right",
}: {
  value?: number | null;
  currency?: string;
  locale?: string;
  align?: "left" | "center" | "right";
}) {
  const formatted =
    value == null
      ? "—"
      : new Intl.NumberFormat(locale, { style: "currency", currency }).format(value);
  return <CellShell align={align}>{formatted}</CellShell>;
}

export function PercentageCell({
  value,
  align = "right",
  locale,
}: {
  value?: number | null;
  align?: "left" | "center" | "right";
  locale?: string;
}) {
  const formatted =
    value == null
      ? "—"
      : new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 1 }).format(value);
  return <CellShell align={align}>{formatted}</CellShell>;
}

export function DateCell({
  value,
  locale,
  options,
}: {
  value?: Date | string | number | null;
  locale?: string;
  options?: Intl.DateTimeFormatOptions;
}) {
  if (value == null || value === "") return <CellShell>—</CellShell>;
  const date = value instanceof Date ? value : new Date(value);
  return (
    <CellShell>
      {new Intl.DateTimeFormat(locale, options ?? { dateStyle: "medium" }).format(date)}
    </CellShell>
  );
}

export function DateTimeCell(props: {
  value?: Date | string | number | null;
  locale?: string;
}) {
  return (
    <DateCell
      {...props}
      options={{ dateStyle: "medium", timeStyle: "short" }}
    />
  );
}

export function PhoneCell({ value }: { value?: string | null }) {
  return <TextCell value={value ?? "—"} truncate={false} />;
}

export function EmailCell({ value }: { value?: string | null }) {
  if (!value) return <CellShell>—</CellShell>;
  return (
    <CellShell>
      <a className="dsn-grid-link" href={`mailto:${value}`}>
        {value}
      </a>
    </CellShell>
  );
}

export function LinkCell({
  value,
  href,
}: {
  value?: React.ReactNode;
  href?: string;
}) {
  if (!href) return <TextCell value={value} />;
  return (
    <CellShell>
      <a className="dsn-grid-link" href={href} target="_blank" rel="noreferrer">
        {value}
      </a>
    </CellShell>
  );
}

export function AvatarCell({
  src,
  name,
  fallback,
}: {
  src?: string;
  name?: string;
  fallback?: string;
}) {
  return (
    <CellShell>
      <div className="dsn-grid-avatar-cell">
        <Avatar size="sm" name={name} colorFromName={Boolean(name)}>
          {src ? <AvatarImage src={src} alt={name ?? ""} /> : null}
          <AvatarFallback name={fallback ?? name} />
        </Avatar>
        {name ? <span className="dsn-grid-cell-truncate">{name}</span> : null}
      </div>
    </CellShell>
  );
}

export function ImageCell({ src, alt = "" }: { src?: string; alt?: string }) {
  if (!src) return <CellShell>—</CellShell>;
  return (
    <CellShell>
      <img src={src} alt={alt} className="dsn-grid-image-cell" />
    </CellShell>
  );
}

export function BadgeCell({
  value,
  variant = "secondary",
}: {
  value?: React.ReactNode;
  variant?: React.ComponentProps<typeof Badge>["variant"];
}) {
  if (value == null || value === "") return <CellShell>—</CellShell>;
  return (
    <CellShell>
      <Badge variant={variant}>{value}</Badge>
    </CellShell>
  );
}

export function StatusCell({
  value,
  tone = "neutral",
}: {
  value?: React.ReactNode;
  tone?: "neutral" | "success" | "warning" | "danger" | "info";
}) {
  return (
    <CellShell>
      <span className={cn("dsn-grid-status", `is-${tone}`)}>
        <span className="dsn-grid-status-dot" aria-hidden />
        {value}
      </span>
    </CellShell>
  );
}

export function CheckboxCell({
  checked,
  onCheckedChange,
  disabled,
}: {
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
}) {
  return (
    <CellShell align="center">
      <Checkbox
        checked={checked}
        disabled={disabled}
        onCheckedChange={(value) => onCheckedChange?.(value === true)}
      />
    </CellShell>
  );
}

export function SwitchCell({
  checked,
  onCheckedChange,
  disabled,
}: {
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
}) {
  return (
    <CellShell align="center">
      <Switch size="sm" checked={checked} disabled={disabled} onCheckedChange={onCheckedChange} />
    </CellShell>
  );
}

export function ProgressCell({
  value = 0,
}: {
  value?: number;
}) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <CellShell>
      <div className="dsn-grid-progress" role="progressbar" aria-valuenow={clamped} aria-valuemin={0} aria-valuemax={100}>
        <div className="dsn-grid-progress-bar" style={{ width: `${clamped}%` }} />
      </div>
      <span className="dsn-grid-progress-label">{clamped}%</span>
    </CellShell>
  );
}

export function RatingCell({ value = 0, max = 5 }: { value?: number; max?: number }) {
  return (
    <CellShell>
      <span className="dsn-grid-rating" aria-label={`${value} / ${max}`}>
        {"★".repeat(Math.round(value))}
        <span className="is-empty">{"★".repeat(Math.max(0, max - Math.round(value)))}</span>
      </span>
    </CellShell>
  );
}

export function IconCell({ icon }: { icon?: React.ReactNode }) {
  return (
    <CellShell align="center">
      <span className="dsn-grid-icon-cell">{icon}</span>
    </CellShell>
  );
}

export function ColorCell({ color, label }: { color?: string; label?: string }) {
  return (
    <CellShell>
      <span className="dsn-grid-color-cell">
        <span className="dsn-grid-color-swatch" style={{ background: color }} aria-hidden />
        {label ?? color ?? "—"}
      </span>
    </CellShell>
  );
}

export function FileCell({ name, meta }: { name?: string; meta?: string }) {
  return (
    <CellShell>
      <div className="dsn-grid-file-cell">
        <span className="dsn-grid-cell-truncate">{name ?? "—"}</span>
        {meta ? <span className="dsn-grid-file-meta">{meta}</span> : null}
      </div>
    </CellShell>
  );
}

export function ActionsCell({ children }: { children?: React.ReactNode }) {
  return (
    <CellShell align="right">
      <div className="dsn-grid-actions">{children}</div>
    </CellShell>
  );
}

export function DropdownCell({
  label = "Actions",
  onClick,
}: {
  label?: string;
  onClick?: () => void;
}) {
  return (
    <CellShell align="right">
      <Button size="sm" variant="ghost" onClick={onClick}>
        {label}
      </Button>
    </CellShell>
  );
}

export function CustomCell({ children }: { children?: React.ReactNode }) {
  return <CellShell>{children}</CellShell>;
}

export function SelectCell({ value }: { value?: React.ReactNode }) {
  return <TextCell value={value} />;
}

export function MultiSelectCell({ values }: { values?: React.ReactNode[] }) {
  if (!values?.length) return <CellShell>—</CellShell>;
  return (
    <CellShell>
      <div className="dsn-grid-multi-badges">
        {values.map((item, index) => (
          <Badge key={index} variant="secondary">
            {item}
          </Badge>
        ))}
      </div>
    </CellShell>
  );
}
