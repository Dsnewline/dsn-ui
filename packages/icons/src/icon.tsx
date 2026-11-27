import * as React from "react";
import type { LucideIcon, LucideProps } from "lucide-react";

export type IconProps = LucideProps & {
  icon: LucideIcon;
};

export function Icon({ icon: Comp, size = 16, strokeWidth = 1.75, ...props }: IconProps) {
  return <Comp size={size} strokeWidth={strokeWidth} aria-hidden={props["aria-label"] ? undefined : true} {...props} />;
}
