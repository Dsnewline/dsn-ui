import type { Transition, Variants } from "motion/react";

export const dsnTransition = {
  fast: { duration: 0.12, ease: [0.2, 0, 0, 1] } satisfies Transition,
  normal: { duration: 0.2, ease: [0.2, 0, 0, 1] } satisfies Transition,
  slow: { duration: 0.32, ease: [0.2, 0, 0, 1] } satisfies Transition,
  spring: { type: "spring", stiffness: 420, damping: 32, mass: 0.8 } satisfies Transition,
};

export const fadeVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 },
};

export const scaleInVariants: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.96 },
};

export const slideUpVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: 12 },
};

export const popoverVariants: Variants = {
  hidden: { opacity: 0, scale: 0.96, y: -2 },
  visible: { opacity: 1, scale: 1, y: 0 },
  exit: { opacity: 0, scale: 0.96, y: -2 },
};
