"use client";

import * as React from "react";
import { cn } from "@dsnewline/utils";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../tooltip";

export function InlineCitation({
  index,
  href,
  title,
  description,
  icon,
  className,
}: {
  index: number;
  href: string;
  title: string;
  description?: React.ReactNode;
  icon?: React.ReactNode;
  className?: string;
}) {
  const link = (
    <a
      data-slot="inline-citation"
      className={cn(className)}
      href={href}
      target="_blank"
      rel="noreferrer"
      title={description ? undefined : title}
      aria-label={title}
    >
      {icon}
      <sup>{index}</sup>
      <span data-slot="inline-citation-label">{title}</span>
    </a>
  );
  if (!description) return link;

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>{link}</TooltipTrigger>
        <TooltipContent className="max-w-64">
          <strong>{title}</strong>
          <div>{description}</div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
