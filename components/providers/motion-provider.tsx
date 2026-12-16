"use client";

import { MotionConfig } from "motion/react";

/** Honors the user's reduced-motion setting for every Motion component. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
