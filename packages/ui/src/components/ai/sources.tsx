"use client";

import * as React from "react";
import { ExternalLink } from "@dsnewline/icons";
import { cn } from "@dsnewline/utils";
import { Popover, PopoverContent, PopoverTrigger } from "../popover";
import { AiTrace, AiTraceRow, type AiTraceSize, type AiTraceVariant } from "./trace";

export type SourceItem = {
  id?: string;
  href: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  icon?: string;
};

export type SourcesSize = AiTraceSize;
export type SourcesVariant = AiTraceVariant;

function hostFromHref(href: string): string {
  try {
    return new URL(href).hostname.replace(/^www\./, "");
  } catch {
    return href;
  }
}

function faviconSrc(href: string, icon?: string): string | undefined {
  if (icon) return icon;
  const host = hostFromHref(href);
  if (!host) return undefined;
  return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(host)}&sz=32`;
}

function SourceFavicon({ href, icon }: { href: string; icon?: string }) {
  const [hidden, setHidden] = React.useState(false);
  const src = faviconSrc(href, icon);
  if (hidden || !src) return null;
  return (
    <img
      data-slot="source-favicon"
      src={src}
      alt=""
      width={16}
      height={16}
      loading="lazy"
      decoding="async"
      onError={() => setHidden(true)}
    />
  );
}

function SourcePreviewBody({
  href,
  title,
  description,
  icon,
}: {
  href: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  icon?: string;
}) {
  const domain = hostFromHref(href);
  return (
    <div data-slot="sources-preview-body">
      <span data-slot="sources-preview-head">
        <SourceFavicon href={href} icon={icon} />
        <span data-slot="sources-preview-domain">{domain}</span>
      </span>
      <span data-slot="sources-preview-title">{title}</span>
      {description ? <span data-slot="sources-preview-snippet">{description}</span> : null}
    </div>
  );
}

export function SourcesCitation({
  index,
  href,
  title,
  description,
  icon,
  className,
}: {
  index: number;
  href: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  icon?: string;
  className?: string;
}) {
  const [open, setOpen] = React.useState(false);
  const label =
    typeof title === "string" ? title : typeof description === "string" ? description : hostFromHref(href);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          data-slot="sources-citation"
          className={cn(className)}
          aria-label={`Source ${index}: ${label}`}
          onMouseEnter={() => setOpen(true)}
          onMouseLeave={() => setOpen(false)}
          onClick={() => window.open(href, "_blank", "noopener,noreferrer")}
        >
          <sup data-slot="sources-citation-index">[{index}]</sup>
        </button>
      </PopoverTrigger>
      <PopoverContent
        data-slot="sources-preview"
        align="start"
        sideOffset={4}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
      >
        <SourcePreviewBody href={href} title={title} description={description} icon={icon} />
      </PopoverContent>
    </Popover>
  );
}

export function Source({
  href,
  title,
  description,
  icon,
  index,
  className,
}: {
  href: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  icon?: string;
  index?: number;
  className?: string;
}) {
  const hint = typeof description === "string" ? description : undefined;

  return (
    <li data-slot="source-item" className={cn(className)} data-index={index ?? undefined}>
      <a data-slot="source" href={href} target="_blank" rel="noreferrer" title={hint}>
        <SourceFavicon href={href} icon={icon} />
        <span data-slot="source-domain">{hostFromHref(href)}</span>
        <span data-slot="source-title">{title}</span>
        <ExternalLink aria-hidden />
      </a>
    </li>
  );
}

export function Sources({
  title,
  sources,
  limit = 4,
  moreLabel,
  open,
  defaultOpen,
  onOpenChange,
  size = "md",
  variant = "default",
  className,
  children,
}: {
  title: React.ReactNode;
  sources?: SourceItem[];
  limit?: number;
  moreLabel?: (hidden: number) => React.ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  size?: SourcesSize;
  variant?: SourcesVariant;
  className?: string;
  children?: React.ReactNode;
}) {
  const [showAll, setShowAll] = React.useState(false);
  const childItems = React.Children.toArray(children);
  const total = sources?.length ?? childItems.length;
  const overflow = total > limit;
  const hiddenCount = overflow ? total - limit : 0;
  const visibleCount = showAll || !overflow ? total : limit;

  const listItems = sources
    ? sources.slice(0, visibleCount).map((item, i) => (
        <Source
          key={item.id ?? item.href}
          href={item.href}
          title={item.title}
          description={item.description}
          icon={item.icon}
          index={i + 1}
        />
      ))
    : childItems.slice(0, visibleCount);

  return (
    <AiTrace size={size} variant={variant} className={cn(className)}>
      <AiTraceRow title={title} open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
        <ul data-slot="sources-list">
          {listItems}
          {overflow && !showAll ? (
            <li data-slot="sources-more-item">
              <button type="button" data-slot="sources-more" onClick={() => setShowAll(true)}>
                {moreLabel ? moreLabel(hiddenCount) : `Show ${hiddenCount} more`}
              </button>
            </li>
          ) : null}
        </ul>
      </AiTraceRow>
    </AiTrace>
  );
}