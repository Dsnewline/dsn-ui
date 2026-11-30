"use client";

import * as React from "react";
import { MotionConfig, LazyMotion, domAnimation } from "motion/react";

export type MotionProviderProps = {
  children: React.ReactNode;
  /** Respect OS reduced-motion by default. Pass `never` to force animations. */
  reducedMotion?: "user" | "always" | "never";
};

/**
 * Enables DSN UI motion globally. Wrap your app once — animations are on by default.
 */
export function MotionProvider({
  children,
  reducedMotion = "user",
}: MotionProviderProps) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion={reducedMotion} transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}>
        {children}
      </MotionConfig>
    </LazyMotion>
  );
}
