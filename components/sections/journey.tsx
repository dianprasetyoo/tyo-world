"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import Link from "next/link";
import { useRef, useState } from "react";
import { Container } from "@/components/ui/container";
import { PlaneIcon } from "@/components/ui/plane-icon";
import { PostageStamp } from "@/components/ui/postage-stamp";
import { stamps } from "@/data/stamps";
import { SectionHeading } from "@/components/ui/section-heading";
import { journey } from "@/data/journey";
import { EASE_OUT } from "@/lib/motion";
import { cn, pad } from "@/lib/utils";
import type { JourneyStop } from "@/types";

function OdometerDigit({ digit }: { digit: string }) {
  return (
    <span className="relative inline-block h-[0.9em] w-[0.6em] overflow-hidden">
      <AnimatePresence initial={false} mode="popLayout">
        <motion.span
          key={digit}
          initial={{ y: "100%" }}
          animate={{ y: "0%" }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.55, ease: EASE_OUT }}
          className="absolute inset-0 text-center leading-[0.9]"
        >
          {digit}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

// Abstract route from the first commit to the latest release, in a 280×180 box.
const ROUTE_PATH = "M 28 30 C 90 30, 70 110, 150 96 S 210 150, 252 150";

function RouteMap({ progress }: { progress: number }) {
  return (
    <div className="relative h-[180px] w-[280px]">
      <svg width="280" height="180" viewBox="0 0 280 180" className="absolute inset-0" aria-hidden>
        <path
          d={ROUTE_PATH}
          fill="none"
          stroke="currentColor"
          strokeOpacity={0.25}
          strokeDasharray="3 5"
        />
        <motion.path
          d={ROUTE_PATH}
          fill="none"
          stroke="var(--route)"
          strokeWidth={2}
          initial={false}
          animate={{ pathLength: Math.max(progress, 0.001) }}
          transition={{ duration: 0.9, ease: EASE_OUT }}
        />
        <circle cx="28" cy="30" r="5" fill="var(--ink)" />
        <circle cx="252" cy="150" r="5" fill={progress >= 1 ? "var(--signal)" : "var(--ink)"} />
        <text x="40" y="22" className="fill-current font-mono text-[10px] tracking-widest">
          {journey[0].chapter.toUpperCase()}
        </text>
        <text x="236" y="174" className="fill-current font-mono text-[10px] tracking-widest">
          NOW
        </text>
      </svg>

      {/* The plane rides the same path via CSS offset-path; offset-rotate keeps its nose on the route. */}
      <motion.span
        className="absolute top-0 left-0 text-signal"
        style={{
          offsetPath: `path("${ROUTE_PATH}")`,
          offsetRotate: "auto",
          offsetAnchor: "center",
        }}
        initial={false}
        animate={{ offsetDistance: `${progress * 100}%` }}
        transition={{ duration: 0.9, ease: EASE_OUT }}
      >
        <PlaneIcon className="size-6 drop-shadow-[0_0_3px_var(--paper)]" />
      </motion.span>
    </div>
  );
}

/** Plane riding the tip of the scroll-drawn line; turns around when the reader scrolls back up. */
function LinePlane({ progress }: { progress: MotionValue<number> }) {
  const [heading, setHeading] = useState<"down" | "up">("down");
  // A full-height track translated by a percentage of its own height keeps this transform-only.
  const y = useTransform(progress, (value) => `${value * 100}%`);

  useMotionValueEvent(progress, "change", (value) => {
    const previous = progress.getPrevious() ?? value;
    if (Math.abs(value - previous) < 0.0005) return;
    setHeading(value > previous ? "down" : "up");
  });

  return (
    <motion.span
      aria-hidden
      style={{ y }}
      className="pointer-events-none absolute inset-y-3 left-[11px] z-10 w-0"
    >
      <span className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2">
        <motion.span
          className="grid size-9 place-items-center rounded-full border border-signal bg-paper text-signal"
          animate={{ rotate: heading === "down" ? 90 : -90 }}
          transition={{ type: "spring", stiffness: 200, damping: 18 }}
        >
          <PlaneIcon className="size-5" />
        </motion.span>
      </span>
    </motion.span>
  );
}

type StopProps = {
  stop: JourneyStop;
  index: number;
  reached: boolean;
  onEnter: (index: number) => void;
};

function Stop({ stop, index, reached, onEnter }: StopProps) {
  const isTransfer = stop.kind === "transfer";

  return (
    <motion.li
      onViewportEnter={() => onEnter(index)}
      viewport={{ margin: "-45% 0px -50% 0px" }}
      className="relative pb-20 pl-12 last:pb-0 md:pl-16"
    >
      {/* Station marker */}
      <span className="absolute top-1 left-0 grid size-[23px] place-items-center">
        {stop.current ? (
          <span className="absolute inset-0 animate-ping rounded-full bg-signal/40 motion-reduce:animate-none" />
        ) : null}
        <span
          className={cn(
            "relative size-[23px] rounded-full border-2 transition-colors duration-500",
            isTransfer && "scale-75 rotate-45 rounded-[4px]",
            reached ? "border-signal bg-signal" : "border-ink/30 bg-paper",
          )}
        />
      </span>

      <motion.div
        initial={{ opacity: 0, x: 24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "0px 0px -15% 0px" }}
        transition={{ duration: 0.8, ease: EASE_OUT }}
      >
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 label text-muted">
          <span>Chapter {pad(index + 1)}</span>
          <span aria-hidden>—</span>
          <span>{stop.period}</span>
          {isTransfer ? (
            <span className="rounded-full border border-dashed border-signal px-2.5 py-0.5 text-signal">
              Turning point
            </span>
          ) : null}
          {stop.current ? (
            <span className="rounded-full bg-signal px-2.5 py-0.5 text-signal-ink">
              I&rsquo;m here now
            </span>
          ) : null}
        </p>

        <p className="mt-4 font-serif text-[clamp(1.75rem,3vw,2.5rem)] leading-none text-signal italic">
          {stop.chapter}
        </p>
        <h3 className="mt-3 text-[clamp(1.5rem,3vw,2.5rem)] leading-[1.05] font-semibold tracking-[-0.03em]">
          {stop.role}
        </h3>
        <p className="mt-1 text-lg text-muted md:text-xl">at {stop.org}</p>

        <ul className="mt-5 max-w-xl space-y-2 text-base leading-relaxed md:text-lg">
          {stop.notes.map((note) => (
            <li key={note} className="flex gap-3">
              <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-ink/50" />
              {note}
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          {stop.tags.map((tag) => (
            <span key={tag} className="rounded-full border border-line px-2.5 py-1 label">
              {tag}
            </span>
          ))}
          {stop.projectSlug ? (
            <Link
              href={`/projects/${stop.projectSlug}`}
              className="ml-1 label text-signal underline-offset-4 hover:underline"
            >
              View project →
            </Link>
          ) : null}
        </div>
      </motion.div>
    </motion.li>
  );
}

export function Journey() {
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 55%", "end 55%"],
  });
  const lineProgress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });

  const stop = journey[active];
  const routeProgress = active / (journey.length - 1);

  return (
    <section id="journey" className="overflow-x-clip py-24 md:py-36">
      <Container>
        <SectionHeading
          index="01"
          label="Journey"
          aside={`${journey.length} chapters · ${journey[0].chapter} → now`}
          sticker={<PostageStamp stamp={stamps.journey} rotate={7} />}
        >
          The route so far,{" "}
          <span className="font-serif font-normal italic">chapter by chapter.</span>
        </SectionHeading>

        <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
          <aside className="hidden lg:block" aria-hidden>
            <div className="sticky top-28">
              <p className="label text-muted">Current position</p>
              <p className="mt-4 flex text-[clamp(6rem,11vw,10rem)] leading-none font-semibold tracking-[-0.06em] tabular-nums">
                {Array.from(stop.year).map((digit, i) => (
                  <OdometerDigit key={i} digit={digit} />
                ))}
              </p>
              <div className="mt-6 flex items-baseline gap-4 border-t border-ink pt-4">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={stop.chapter}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="font-serif text-3xl italic"
                  >
                    {stop.chapter}
                  </motion.span>
                </AnimatePresence>
                <span className="label text-muted">
                  Chapter {pad(active + 1)} / {pad(journey.length)}
                </span>
              </div>
              <div className="mt-10 text-ink">
                <RouteMap progress={routeProgress} />
              </div>
            </div>
          </aside>

          <ol ref={listRef} className="relative">
            <span aria-hidden className="absolute top-3 bottom-3 left-[11px] w-px bg-line" />
            <motion.span
              aria-hidden
              style={{ scaleY: lineProgress }}
              className="absolute top-3 bottom-3 left-[11px] w-px origin-top bg-route"
            />
            <LinePlane progress={lineProgress} />
            {journey.map((item, i) => (
              <Stop key={item.id} stop={item} index={i} reached={i <= active} onEnter={setActive} />
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
