"use client";

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { PlaneIcon } from "@/components/ui/plane-icon";
import { flightLanded, flightPhases } from "@/data/flight";

type SectionBox = { id: string; top: number; bottom: number };
type Layout = { width: number; height: number; vh: number; sections: SectionBox[] };

/** Section that hides the big plane because it has its own plane on the route line. */
const QUIET_SECTION = "journey";
const BANNER_DISTANCE = 78;
const LANDED_AT = 0.985;
/** Final stretch of the page where the plane descends toward the bottom of Contact. */
const DESCENT_FROM = 0.9;

function useLayout(ref: React.RefObject<HTMLDivElement | null>) {
  const [layout, setLayout] = useState<Layout | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const measure = () => {
      const box = element.getBoundingClientRect();
      const sections = Array.from(element.querySelectorAll<HTMLElement>("section[id]")).map(
        (section) => {
          const rect = section.getBoundingClientRect();
          return { id: section.id, top: rect.top - box.top, bottom: rect.bottom - box.top };
        },
      );
      setLayout({ width: box.width, height: box.height, vh: window.innerHeight, sections });
    };

    const observer = new ResizeObserver(measure);
    observer.observe(element);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [ref]);

  return layout;
}

/**
 * The flight path as functions of scroll progress `p` (0–1).
 * `y` keeps the plane at the middle of the viewport; `x` weaves between the page edges.
 */
function createGeometry({ width, height, vh, sections }: Layout) {
  const margin = Math.max(24, Math.min(96, width * 0.07));
  const amplitude = Math.max(0, width / 2 - margin - 24);
  const cycles = 2.25;
  const y0 = vh * 0.5;
  const y1 = Math.max(y0, height - vh * 0.5);
  const omega = cycles * 2 * Math.PI;

  const smoothstep = (t: number) => {
    const c = clamp(t, 0, 1);
    return c * c * (3 - 2 * c);
  };

  // Start on the right-hand side of the hero, away from the name.
  const x = (p: number) => width / 2 + amplitude * Math.cos(p * omega);
  // Locked to the middle of the viewport, then a final descent toward the bottom of Contact.
  const y = (p: number) =>
    y0 + p * (y1 - y0) + vh * 0.3 * smoothstep((p - DESCENT_FROM) / (1 - DESCENT_FROM));
  // Heading from a finite difference, so it follows any shape of x/y.
  const heading = (p: number) => {
    const e = 0.001;
    const a = clamp(p - e, 0, 1);
    const b = clamp(p + e, 0, 1);
    return (Math.atan2(y(b) - y(a), x(b) - x(a)) * 180) / Math.PI;
  };

  // Trail, sampled from the same functions, with a gap over the quiet section.
  const quiet = sections.find((section) => section.id === QUIET_SECTION);
  let trail = "";
  let drawing = false;
  const samples = 320;
  for (let i = 0; i <= samples; i++) {
    const p = i / samples;
    const px = x(p);
    const py = y(p);
    const hidden = quiet ? py > quiet.top + 120 && py < quiet.bottom - 120 : false;
    if (hidden) {
      drawing = false;
      continue;
    }
    trail += `${drawing ? "L" : "M"}${px.toFixed(1)} ${py.toFixed(1)} `;
    drawing = true;
  }

  return { x, y, heading, trail, quiet };
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function useScrollDirection(progress: MotionValue<number>) {
  const flipTarget = useMotionValue(0);
  const flip = useSpring(flipTarget, { stiffness: 160, damping: 20 });

  useMotionValueEvent(progress, "change", (value) => {
    const previous = progress.getPrevious() ?? value;
    if (Math.abs(value - previous) < 0.0002) return;
    flipTarget.set(value > previous ? 0 : 1);
  });

  return flip;
}

function Flight({
  layout,
  containerRef,
}: {
  layout: Layout;
  containerRef: React.RefObject<HTMLDivElement | null>;
}) {
  const clipId = useId();
  const geometry = useMemo(() => createGeometry(layout), [layout]);
  const { width, height, sections } = layout;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 150, damping: 26, mass: 0.35 });
  const flip = useScrollDirection(scrollYProgress);

  const x = useTransform(progress, geometry.x);
  const y = useTransform(progress, geometry.y);
  const rotate = useTransform(() => geometry.heading(progress.get()) + flip.get() * 180);

  // Banner trails behind the plane, kept horizontal and inside the page.
  // The banner sizes to its text; its measured width keeps it inside the page.
  const bannerRef = useRef<HTMLDivElement>(null);
  const bannerWidth = useMotionValue(0);
  useEffect(() => {
    const element = bannerRef.current;
    if (!element) return;
    const observer = new ResizeObserver(() => bannerWidth.set(element.offsetWidth));
    observer.observe(element);
    return () => observer.disconnect();
  }, [bannerWidth]);

  const bannerCenterX = useTransform(() => {
    const radians = (rotate.get() * Math.PI) / 180;
    const behind = x.get() - Math.cos(radians) * BANNER_DISTANCE;
    const half = bannerWidth.get() / 2;
    return clamp(behind, half + 8, width - half - 8);
  });
  const bannerCenterY = useTransform(() => {
    const radians = (rotate.get() * Math.PI) / 180;
    return y.get() - Math.sin(radians) * BANNER_DISTANCE;
  });
  const bannerLeft = useTransform(() => bannerCenterX.get() - bannerWidth.get() / 2);

  const quiet = geometry.quiet;
  const quietOpacity = useTransform(
    y,
    quiet ? [quiet.top - 60, quiet.top + 160, quiet.bottom - 160, quiet.bottom + 60] : [0, 1, 2, 3],
    [1, 0, 0, 1],
  );
  // Keep the hero's first view clean: the plane takes off once the reader starts scrolling.
  const start = geometry.y(0);
  const takeoffOpacity = useTransform(
    y,
    [start + layout.vh * 0.1, start + layout.vh * 0.45],
    [0, 1],
  );
  const opacity = useTransform(() => Math.min(quietOpacity.get(), takeoffOpacity.get()));

  const [phase, setPhase] = useState(flightPhases[0]?.text ?? "");
  useMotionValueEvent(progress, "change", (value) => {
    let next = flightLanded;
    if (value < LANDED_AT) {
      const planeY = geometry.y(value);
      const current = [...sections].reverse().find((section) => planeY >= section.top);
      next =
        flightPhases.find((item) => item.sectionId === current?.id)?.text ??
        flightPhases[0]?.text ??
        "";
    }
    if (next !== phase) setPhase(next);
  });

  return (
    <motion.div
      aria-hidden
      style={{ opacity }}
      className="pointer-events-none absolute inset-0 z-30 overflow-hidden"
    >
      <svg width={width} height={height} className="absolute inset-0">
        <defs>
          <clipPath id={clipId}>
            <motion.rect x={0} y={0} width={width} height={y} />
          </clipPath>
        </defs>
        <path
          d={geometry.trail}
          fill="none"
          stroke="var(--signal)"
          strokeOpacity={0.35}
          strokeWidth={1.5}
          strokeDasharray="2 9"
          strokeLinecap="round"
        />
        <path
          d={geometry.trail}
          fill="none"
          stroke="var(--signal)"
          strokeOpacity={0.6}
          strokeWidth={1.5}
          clipPath={`url(#${clipId})`}
        />
        {/* Tow line from the plane to the banner */}
        <motion.line
          className="hidden sm:inline"
          x1={x}
          y1={y}
          x2={bannerCenterX}
          y2={bannerCenterY}
          stroke="var(--ink)"
          strokeOpacity={0.5}
          strokeWidth={1}
          strokeDasharray="3 3"
        />
      </svg>

      <motion.div
        ref={bannerRef}
        style={{ x: bannerLeft, y: bannerCenterY }}
        className="absolute top-0 left-0 -mt-4 hidden w-max max-w-[calc(100vw-1rem)] sm:block"
      >
        <motion.div
          animate={{ rotate: [-1.5, 1.5, -1.5], skewY: [1, -1, 1] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
          className="flex h-8 items-center justify-center overflow-hidden rounded-[3px] border border-ink bg-paper px-3 px-4 shadow-[3px_3px_0_0_var(--ink)]"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={phase}
              initial={{ y: 14, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -14, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="truncate label text-ink"
            >
              {phase}
            </motion.span>
          </AnimatePresence>
        </motion.div>
      </motion.div>

      <motion.div style={{ x, y }} className="absolute top-0 left-0">
        <motion.div style={{ rotate }} className="-mt-5 -ml-5 text-signal">
          <PlaneIcon className="size-10 drop-shadow-[2px_3px_0_var(--ink)]" />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

/**
 * Wraps the home page sections and flies a plane over them as the reader scrolls.
 * The banner is hidden on small screens so it never covers the content there.
 */
export function FlightLayer({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const layout = useLayout(ref);

  return (
    <div ref={ref} className="relative">
      {children}
      {layout ? <Flight layout={layout} containerRef={ref} /> : null}
    </div>
  );
}
