"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

const CLOUD = "M26 60a18 18 0 0 1 2-35.8A26 26 0 0 1 77 14a22 22 0 0 1 33 19.5A14 14 0 0 1 108 60Z";

/** Hand-placed clouds: position (%), width (rem), drift distance (px) and speed (s). */
const CLOUDS = [
  { top: 8, left: -4, width: 14, drift: 60, duration: 26, opacity: 0.9 },
  { top: 22, left: 38, width: 9, drift: -40, duration: 22, opacity: 0.7 },
  { top: 4, left: 72, width: 12, drift: 50, duration: 30, opacity: 0.85 },
  { top: 52, left: 86, width: 16, drift: -70, duration: 34, opacity: 0.75 },
  { top: 68, left: 12, width: 11, drift: 45, duration: 28, opacity: 0.6 },
];

/**
 * The view from the window seat: a sky that fades to the horizon, a low sun (a moon in
 * dark mode) and slow drifting clouds. Purely decorative.
 */
export function Sky() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-linear-to-b from-sky via-sky to-horizon" />

      <motion.div
        className="absolute top-[6%] -right-20 size-44 rounded-full bg-sun shadow-[0_0_120px_40px_var(--sun)] md:top-[30%] md:right-[8%] md:size-72 dark:shadow-[0_0_80px_10px_var(--sun)]"
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
      />

      <div className="absolute inset-0 dark:opacity-30">
        {CLOUDS.map((cloud, i) => (
          <motion.svg
            key={i}
            viewBox="0 0 130 62"
            className={cn("absolute fill-cloud", i > 2 && "hidden md:block")}
            style={{
              top: `${cloud.top}%`,
              left: `${cloud.left}%`,
              width: `${cloud.width}rem`,
              opacity: cloud.opacity,
            }}
            animate={{ x: [0, cloud.drift, 0] }}
            transition={{ duration: cloud.duration, repeat: Infinity, ease: "easeInOut" }}
          >
            <path d={CLOUD} />
          </motion.svg>
        ))}
      </div>
    </div>
  );
}
