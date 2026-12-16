import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const RUNWAY_LIGHTS = 24;

type RunwayProps = {
  /** Which end of the page-long flight this is. The flight layer finds the strip by it. */
  kind: "takeoff" | "landing";
  start: ReactNode;
  end: ReactNode;
  className?: string;
  /** Classes for the two labels above the strip. */
  labelClassName?: string;
  /** Classes for the tarmac itself (its background). */
  tarmacClassName?: string;
};

/**
 * A runway seen from above: piano keys at both thresholds, a dashed centerline, and edge
 * lights that chase from left to right. The page-long plane takes off from one and lands on another.
 * Always rendered with night tokens, so the markings stay light on dark tarmac in both modes.
 */
export function Runway({
  kind,
  start,
  end,
  className,
  labelClassName,
  tarmacClassName,
}: RunwayProps) {
  return (
    <div aria-hidden className={cn("relative", className)}>
      <div className={cn("flex items-baseline justify-between gap-4 label", labelClassName)}>
        <span>{start}</span>
        <span>{end}</span>
      </div>
      <div
        data-runway={kind}
        className={cn(
          "night relative mt-4 h-20 overflow-hidden rounded-sm md:h-24",
          tarmacClassName,
        )}
      >
        {/* Threshold "piano keys" at both ends. */}
        {["left-3", "right-3"].map((side) => (
          <div key={side} className={cn("absolute inset-y-3 flex flex-col justify-between", side)}>
            {Array.from({ length: 6 }, (_, i) => (
              <span key={i} className="block h-1 w-8 bg-paper/50 md:h-1.5 md:w-12" />
            ))}
          </div>
        ))}
        {/* Dashed centerline. */}
        <span className="absolute inset-x-16 top-1/2 -translate-y-1/2 border-t-2 border-dashed border-paper/35 md:inset-x-20 md:border-t-[3px]" />
        {/* Edge lights. */}
        {["top-1.5", "bottom-1.5"].map((edge) => (
          <div key={edge} className={cn("absolute inset-x-2 flex justify-between", edge)}>
            {Array.from({ length: RUNWAY_LIGHTS }, (_, i) => (
              <span
                key={i}
                className={cn(
                  "size-2 animate-chase rounded-full motion-reduce:animate-none motion-reduce:opacity-60",
                  i % 2 === 1 && "hidden sm:block",
                  i < 3 || i >= RUNWAY_LIGHTS - 3 ? "bg-signal" : "bg-sun",
                )}
                // Per-light delay so the flash runs from left to right.
                style={{ animationDelay: `${(i / RUNWAY_LIGHTS) * 2.4}s` }}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
