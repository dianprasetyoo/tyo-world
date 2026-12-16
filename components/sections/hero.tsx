"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import { BoardingPass } from "@/components/hero/boarding-pass";
import { DepartureBoard } from "@/components/hero/departure-board";
import { Sky } from "@/components/hero/sky";
import { SplitFlap } from "@/components/motion/split-flap";
import { Container } from "@/components/ui/container";
import { PostageStamp } from "@/components/ui/postage-stamp";
import { site } from "@/data/site";
import { stamps } from "@/data/stamps";
import { EASE_OUT } from "@/lib/motion";
import { cn } from "@/lib/utils";

type Pointer = { x: MotionValue<number>; y: MotionValue<number> };

/** Pointer far away: used while the cursor is outside the hero. */
const OFFSCREEN = -10_000;
const REACH = 320;

/**
 * A letter that responds to the cursor. "weight" swells the variable font toward black,
 * "lift" raises the glyph (for the serif, which has no weight axis).
 */
function ReactiveLetter({
  char,
  pointer,
  effect,
}: {
  char: string;
  pointer: Pointer;
  effect: "weight" | "lift";
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduceMotion = useReducedMotion();

  const proximity = useTransform(() => {
    const element = ref.current;
    const px = pointer.x.get();
    const py = pointer.y.get();
    if (!element || reduceMotion || px === OFFSCREEN) return 0;
    const rect = element.getBoundingClientRect();
    const distance = Math.hypot(
      px - (rect.left + rect.width / 2),
      py - (rect.top + rect.height / 2),
    );
    return Math.max(0, 1 - distance / REACH);
  });
  const smooth = useSpring(proximity, { stiffness: 220, damping: 24 });
  const weight = useTransform(smooth, (v) => `"wght" ${Math.round(600 + v * 300)}`);
  const lift = useTransform(smooth, [0, 1], ["0em", "-0.08em"]);
  const tilt = useTransform(smooth, [0, 1], [0, -4]);

  return (
    <motion.span
      ref={ref}
      className="inline-block"
      style={effect === "weight" ? { fontVariationSettings: weight } : { y: lift, rotate: tilt }}
    >
      {char}
    </motion.span>
  );
}

function MaskedWord({
  text,
  delay,
  pointer,
  effect,
  className,
}: {
  text: string;
  delay: number;
  pointer: Pointer;
  effect: "weight" | "lift";
  className?: string;
}) {
  return (
    <span className={cn("-mb-[0.14em] block overflow-hidden pb-[0.18em]", className)}>
      {Array.from(text).map((char, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={{ y: "110%" }}
          animate={{ y: 0 }}
          transition={{ duration: 1, delay: delay + i * 0.045, ease: EASE_OUT }}
        >
          <ReactiveLetter char={char} pointer={pointer} effect={effect} />
        </motion.span>
      ))}
    </span>
  );
}

/** Live viewport size, a small nod to the craft. Rendered after mount to avoid a hydration mismatch. */
// function ViewportReadout() {
//   const [size, setSize] = useState<string | null>(null);

//   useEffect(() => {
//     const update = () => setSize(`${window.innerWidth} × ${window.innerHeight}`);
//     const first = requestAnimationFrame(update);
//     window.addEventListener("resize", update);
//     return () => {
//       cancelAnimationFrame(first);
//       window.removeEventListener("resize", update);
//     };
//   }, []);

//   return <span className="tabular-nums">Viewport {size ?? "— × —"}</span>;
// }

const RUNWAY_LIGHTS = 32;

/** Approach lights that chase toward the departures board. */
function Runway() {
  return (
    <div aria-hidden className="relative my-14 flex items-center justify-between md:my-20">
      <span className="absolute inset-x-0 top-1/2 border-t border-dashed border-ink/25" />
      {Array.from({ length: RUNWAY_LIGHTS }, (_, i) => (
        <motion.span
          key={i}
          className={cn(
            "relative size-1.5 rounded-full",
            Math.floor(i / 2) % 2 === 0 ? "bg-signal" : "bg-route",
            i % 2 === 1 && "hidden sm:block",
          )}
          initial={{ opacity: 0.15 }}
          animate={{ opacity: [0.15, 1, 0.15] }}
          transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.05, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const pointer: Pointer = {
    x: useMotionValue(OFFSCREEN),
    y: useMotionValue(OFFSCREEN),
  };

  // Scroll-out: the two halves of the name part like curtains.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const firstX = useTransform(scrollYProgress, [0, 0.5], ["0%", "-25%"]);
  const lastX = useTransform(scrollYProgress, [0, 0.5], ["0%", "18%"]);

  return (
    <section
      ref={sectionRef}
      id="departure"
      className="relative overflow-x-clip bg-sky pt-24 pb-20 text-ink md:pt-28 md:pb-28"
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse") return;
        pointer.x.set(event.clientX);
        pointer.y.set(event.clientY);
      }}
      onPointerLeave={() => {
        pointer.x.set(OFFSCREEN);
        pointer.y.set(OFFSCREEN);
      }}
    >
      <Sky />

      <Container className="relative">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap justify-between gap-2 label text-ink/70"
        >
          <span>Departure hall</span>
          {/* <ViewportReadout /> */}
        </motion.div>

        <div className="mt-10 grid items-center gap-14 lg:mt-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
          <div>
            <p className="label text-ink/70">Passenger</p>
            <h1 className="mt-3 text-[clamp(4rem,11vw,10.5rem)] leading-[0.82] tracking-[-0.06em]">
              <motion.span className="block" style={{ x: firstX }}>
                <MaskedWord
                  text={site.firstName}
                  delay={0.1}
                  pointer={pointer}
                  effect="weight"
                  className="font-semibold"
                />
              </motion.span>
              <motion.span className="block" style={{ x: lastX }}>
                <MaskedWord
                  text={site.lastName}
                  delay={0.35}
                  pointer={pointer}
                  effect="lift"
                  className="-mt-[0.04em] pl-[0.6em] font-serif font-normal tracking-[-0.03em] text-signal italic"
                />
              </motion.span>
              <span className="sr-only">, {site.role}</span>
            </h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7, ease: EASE_OUT }}
              className="mt-10"
            >
              <p className="mb-3 label text-ink/70">Now serving as</p>
              <SplitFlap words={site.flapWords} className="text-[clamp(0.8rem,1.9vw,1.2rem)]" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.85, ease: EASE_OUT }}
              className="mt-8"
            >
              <p className="max-w-xl text-lg leading-relaxed text-pretty text-ink/85 md:text-xl">
                {site.intro}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#journey"
                  className="rounded-full bg-signal px-5 py-3 label text-signal-ink transition-transform duration-300 hover:-translate-y-0.5"
                >
                  Follow the route ↓
                </a>
                <a
                  href="#work"
                  className="rounded-full border border-ink/40 bg-paper/40 px-5 py-3 label transition-colors hover:bg-ink hover:text-paper"
                >
                  See the work
                </a>
              </div>
            </motion.div>
          </div>

          <div className="relative">
            <PostageStamp
              stamp={stamps.hero}
              rotate={-8}
              className="absolute -top-44 left-6 hidden lg:block"
            />
            <BoardingPass />
          </div>
        </div>

        <Runway />
        <DepartureBoard />
      </Container>
    </section>
  );
}
