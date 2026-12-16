"use client";

import { motion } from "motion/react";
import { useId } from "react";
import { cn } from "@/lib/utils";
import type { PostageStamp as Stamp, StampArt, StampColor } from "@/types";

/** Stamp inks. The body sits in the fixed `day` scope, so it looks the same in both modes. */
const COLORS: Record<StampColor, { panel: string; accent: string }> = {
  sky: { panel: "bg-sky text-ink", accent: "var(--signal)" },
  sun: { panel: "bg-sun text-ink", accent: "var(--signal)" },
  coral: { panel: "bg-signal text-signal-ink", accent: "var(--sun)" },
  cobalt: { panel: "bg-route text-paper", accent: "var(--sun)" },
  horizon: { panel: "bg-horizon text-ink", accent: "var(--signal)" },
};

const SIZES = {
  sm: "w-24 text-[10px]",
  md: "w-32 text-[12px]",
  lg: "w-40 text-[14px]",
};

const PLANE =
  "M22 12c0-.8-.8-1.2-2-1.2h-5.5L10 3.5H8l2.5 7.3h-5L3.8 8H2.5l1 4-1 4h1.3l1.7-2.8h5L8 20.5h2l4.5-7.3H20c1.2 0 2-.4 2-1.2Z";

/** Flat little illustrations, drawn in the panel's text color plus one accent. */
function Art({ art, accent }: { art: StampArt; accent: string }) {
  return (
    <svg viewBox="0 0 64 52" className="w-full" aria-hidden>
      {art === "sunrise" && (
        <>
          <circle cx="32" cy="36" r="14" fill={accent} />
          {[-60, -30, 0, 30, 60].map((angle) => (
            <line
              key={angle}
              x1="32"
              y1="16"
              x2="32"
              y2="11"
              stroke={accent}
              strokeWidth="2.5"
              strokeLinecap="round"
              transform={`rotate(${angle} 32 36)`}
            />
          ))}
          <path d="M0 52V40q12-10 24-1t22-3q10-4 18 0v16Z" fill="currentColor" />
        </>
      )}
      {art === "plane" && (
        <>
          <circle cx="46" cy="16" r="9" fill="currentColor" opacity="0.15" />
          <path
            d="M4 46q14-4 22-16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeDasharray="2 3"
            strokeLinecap="round"
          />
          <g transform="translate(20 4) scale(1.6) rotate(-35 12 12)">
            <path d={PLANE} fill={accent} />
          </g>
        </>
      )}
      {art === "suitcase" && (
        <>
          <path
            d="M25 17v-5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v5"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
          />
          <rect x="12" y="17" width="40" height="27" rx="4" fill={accent} />
          <rect x="21" y="17" width="3" height="27" fill="currentColor" opacity="0.35" />
          <rect x="40" y="17" width="3" height="27" fill="currentColor" opacity="0.35" />
          <circle cx="31" cy="30" r="5" fill="currentColor" opacity="0.85" />
          <circle cx="18" cy="47" r="2.5" fill="currentColor" />
          <circle cx="46" cy="47" r="2.5" fill="currentColor" />
        </>
      )}
      {art === "balloon" && (
        <>
          <ellipse cx="32" cy="19" rx="14" ry="16" fill={accent} />
          <path d="M32 3q-7 16 0 32q7-16 0-32Z" fill="currentColor" opacity="0.25" />
          <path d="M22 31l6 9M42 31l-6 9" stroke="currentColor" strokeWidth="1.4" />
          <rect x="27" y="40" width="10" height="8" rx="1.5" fill="currentColor" />
        </>
      )}
      {art === "cloud" && (
        <>
          <circle cx="46" cy="14" r="8" fill={accent} />
          <path
            d="M14 42a8 8 0 0 1 1-16a11 11 0 0 1 21-4a9 9 0 0 1 14 8a7 7 0 0 1-1 12Z"
            fill="currentColor"
          />
        </>
      )}
    </svg>
  );
}

/** Round ink postmark with wavy cancel lines, stamped across the corner. */
function Postmark({ text }: { text: string }) {
  const id = useId();
  return (
    <svg
      viewBox="0 0 160 100"
      aria-hidden
      className="pointer-events-none absolute top-[18%] -right-[70%] w-[130%] opacity-60"
    >
      <defs>
        <path id={id} d="M50 50m-34 0a34 34 0 1 1 68 0a34 34 0 1 1-68 0" />
      </defs>
      <circle cx="50" cy="50" r="44" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="50" cy="50" r="27" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <text fill="currentColor" className="font-mono text-[8.5px] tracking-[0.12em] uppercase">
        <textPath href={`#${id}`}>{text.repeat(2)}</textPath>
      </text>
      <path d={PLANE} fill="currentColor" transform="translate(38 38)" />
      {[30, 44, 58, 72].map((y) => (
        <path
          key={y}
          d={`M98 ${y}q8-6 16 0t16 0t16 0`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      ))}
    </svg>
  );
}

type PostageStampProps = {
  stamp: Stamp;
  size?: keyof typeof SIZES;
  /** Resting tilt in degrees. */
  rotate?: number;
  className?: string;
};

/**
 * A perforated postage stamp sticker. It slaps onto the page when it scrolls into view and
 * can be peeled off and dragged around; it springs back when let go.
 */
export function PostageStamp({ stamp, size = "md", rotate = 0, className }: PostageStampProps) {
  const colors = COLORS[stamp.color];

  return (
    <motion.div
      role="img"
      aria-label={`Postage stamp: ${stamp.caption}`}
      drag
      dragSnapToOrigin
      dragElastic={0.4}
      initial={{ opacity: 0, scale: 1.8, rotate: rotate - 12 }}
      whileInView={{ opacity: 1, scale: 1, rotate }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ type: "spring", stiffness: 260, damping: 17 }}
      whileHover={{ scale: 1.06, rotate: rotate * 0.4 }}
      whileDrag={{ scale: 1.12, rotate: 0, cursor: "grabbing" }}
      className={cn(
        "relative z-10 cursor-grab touch-none drop-shadow-[0_8px_10px_rgb(25_34_74/0.25)] select-none",
        SIZES[size],
        className,
      )}
    >
      <div className="day perforated bg-paper p-[9px]">
        <div className={cn("flex aspect-[4/5] flex-col justify-between p-[0.6em]", colors.panel)}>
          <div className="flex items-baseline justify-between font-mono text-[0.75em] font-bold tracking-wider uppercase">
            <span>{stamp.value}</span>
            <span className="opacity-60">Post ✈</span>
          </div>
          <Art art={stamp.art} accent={colors.accent} />
          <p className="font-serif text-[1.25em] leading-none italic">{stamp.caption}</p>
        </div>
      </div>
      {stamp.postmark ? <Postmark text={stamp.postmark} /> : null}
    </motion.div>
  );
}
