"use client";

import { motion, type Variants } from "motion/react";
import { useRef } from "react";
import { CarryOnArt } from "@/components/toolkit/carry-on-art";
import { carryOn } from "@/data/carry-on";
import { cn } from "@/lib/utils";
import type { CarryOnArt as Art } from "@/types";

/** Bigger things take more room in the bag. */
const PLACEMENT: Partial<Record<Art, string>> = {
  laptop: "col-span-2 row-span-2",
  hoodie: "col-span-2",
};

/** Packed in a hurry: nothing sits perfectly straight. */
const TILT: Record<Art, number> = {
  laptop: -4,
  hoodie: 3,
  headphones: -10,
  duck: 12,
  tumbler: -18,
  sketchbook: 8,
  phone: -6,
  chargers: 5,
};

const pack: Variants = {
  hidden: { opacity: 0, y: -40, scale: 0.8 },
  packed: (index: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { delay: 0.95 + index * 0.07, type: "spring", stiffness: 260, damping: 20 },
  }),
};

type SuitcaseContentsProps = {
  open: boolean;
};

/**
 * The inside of the cabin bag: everyday carry of a software engineer. Each item can be
 * nudged around; hover or focus one to read its note.
 */
export function SuitcaseContents({ open }: SuitcaseContentsProps) {
  const ref = useRef<HTMLUListElement>(null);

  return (
    <ul
      ref={ref}
      className="grid h-full grid-flow-dense grid-cols-2 grid-rows-6 gap-2 sm:grid-cols-4 sm:grid-rows-3 sm:gap-4"
    >
      {carryOn.map((item, i) => (
        <motion.li
          key={item.art}
          custom={i}
          variants={pack}
          initial="hidden"
          animate={open ? "packed" : "hidden"}
          drag
          dragConstraints={ref}
          dragElastic={0.2}
          whileDrag={{ scale: 1.06, zIndex: 30, cursor: "grabbing" }}
          tabIndex={open ? 0 : -1}
          aria-label={`${item.name}: ${item.note}`}
          className={cn(
            "group relative flex min-h-0 cursor-grab touch-none items-center justify-center rounded-xl p-1 pb-6 select-none focus-visible:z-20",
            PLACEMENT[item.art],
          )}
        >
          <span
            className="block size-full drop-shadow-[0_10px_8px_rgb(0_0_0/0.35)]"
            style={{ rotate: `${TILT[item.art]}deg` }}
          >
            <CarryOnArt art={item.art} />
          </span>

          {/* Luggage-tag label */}
          <span className="absolute bottom-0 left-1/2 -translate-x-1/2 rounded-sm bg-paper px-1.5 py-0.5 font-mono text-[0.6rem] tracking-wider whitespace-nowrap text-ink uppercase shadow">
            {item.name}
          </span>

          {/* The note, on hover or keyboard focus */}
          <span
            aria-hidden
            className="pointer-events-none absolute bottom-7 left-1/2 z-20 w-44 -translate-x-1/2 rounded-md bg-paper p-2 text-center text-xs leading-snug text-ink opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
          >
            {item.note}
          </span>
        </motion.li>
      ))}
    </ul>
  );
}
