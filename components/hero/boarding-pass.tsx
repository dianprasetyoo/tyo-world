"use client";

import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useSpring,
  useTransform,
  type PanInfo,
} from "motion/react";
import Image from "next/image";
import { useRef, useState } from "react";
import portrait from "@/public/passenger/dian-prasetyo-portrait.webp";
import { PlaneIcon } from "@/components/ui/plane-icon";
import { journey } from "@/data/journey";
import { site, socials } from "@/data/site";
import { skills } from "@/data/skills";
import { EASE_IN_OUT, EASE_OUT } from "@/lib/motion";
import { cn } from "@/lib/utils";

/** Deterministic barcode bars so server and client render the same markup. */
const BARCODE = Array.from({ length: 30 }, (_, i) => ((i * 7 + 3) % 5) + 1);
/** Degrees of flip per pixel dragged. */
const DRAG_RATIO = 0.5;
const FLICK_VELOCITY = 400;

/** Pointer-driven 3D tilt with a moving glare. */
function useTilt() {
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const hover = useMotionValue(0);
  const spring = { stiffness: 180, damping: 18 };
  const rotateX = useSpring(useTransform(py, [0, 1], [8, -8]), spring);
  const rotateY = useSpring(useTransform(px, [0, 1], [-10, 10]), spring);
  const glareOpacity = useSpring(hover, spring);
  const glareX = useTransform(px, (v) => `${v * 100}%`);
  const glareY = useTransform(py, (v) => `${v * 100}%`);
  const glare = useMotionTemplate`radial-gradient(circle at ${glareX} ${glareY}, rgb(255 255 255 / 0.5), transparent 45%)`;

  const handlers = {
    onPointerMove: (event: React.PointerEvent<HTMLElement>) => {
      if (event.pointerType !== "mouse") return;
      const rect = event.currentTarget.getBoundingClientRect();
      px.set((event.clientX - rect.left) / rect.width);
      py.set((event.clientY - rect.top) / rect.height);
      hover.set(1);
    },
    onPointerLeave: () => {
      px.set(0.5);
      py.set(0.5);
      hover.set(0);
    },
  };

  return { rotateX, rotateY, glare, glareOpacity, handlers };
}

function Field({
  label,
  children,
  className,
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <p className="font-mono text-[0.6rem] tracking-[0.18em] text-muted uppercase">{label}</p>
      <div className="mt-1 text-sm leading-tight font-semibold md:text-base">{children}</div>
    </div>
  );
}

function FlightTrack() {
  return (
    <div className="relative h-6 w-full">
      <span className="absolute inset-x-0 top-1/2 border-t border-dashed border-ink/40" />
      <motion.span
        className="absolute inset-x-0 top-1/2 h-px origin-left bg-route"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 2.2, delay: 1.3, ease: EASE_IN_OUT }}
      />
      <span className="absolute inset-y-0 right-6 left-0">
        <motion.span
          className="absolute top-1/2 -mt-3"
          initial={{ left: "0%" }}
          animate={{ left: "100%" }}
          transition={{ duration: 2.2, delay: 1.3, ease: EASE_IN_OUT }}
        >
          <motion.span
            className="block text-signal"
            initial={{ scale: 0.7 }}
            animate={{ scale: [0.7, 1.25, 1], y: [0, -6, 0] }}
            transition={{ duration: 2.2, delay: 1.3, ease: EASE_IN_OUT }}
          >
            <PlaneIcon className="size-6" />
          </motion.span>
        </motion.span>
      </span>
    </div>
  );
}

/** A passport-style photo of the passenger, held onto the stub by a paper clip. */
function PassengerPhoto() {
  return (
    <div className="relative w-16 shrink-0 -rotate-3 md:w-full">
      <div className="bg-white p-1 shadow-[0_6px_14px_-6px_rgb(25_34_74/0.45)] ring-1 ring-ink/10">
        <Image
          src={portrait}
          alt={`Passport-style photo of ${site.name}`}
          placeholder="blur"
          draggable={false}
          sizes="(min-width: 768px) 104px, 64px"
          className="aspect-3/4 w-full object-cover"
        />
      </div>
      {/* Paper clip over the top edge */}
      <svg
        aria-hidden
        viewBox="0 0 16 44"
        className="absolute -top-3 left-2 h-8 w-3 rotate-6 text-muted md:-top-4 md:left-3 md:h-11 md:w-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      >
        <path d="M5 30V8a4 4 0 0 1 8 0v26a6 6 0 0 1-12 0V12" />
      </svg>
    </div>
  );
}

function Front({
  glare,
  glareOpacity,
}: Pick<ReturnType<typeof useTilt>, "glare" | "glareOpacity">) {
  const origin = journey[0];
  const current = journey[journey.length - 1];

  return (
    <div className="day relative flex h-full flex-col overflow-hidden rounded-2xl bg-paper text-ink shadow-[0_30px_60px_-20px_rgb(25_34_74/0.45)] md:flex-row">
      {/* Main part */}
      <div className="flex flex-1 flex-col">
        <div className="flex items-center justify-between bg-signal px-5 py-2.5 text-signal-ink">
          <span className="font-mono text-[0.65rem] font-bold tracking-[0.22em] uppercase">
            Boarding pass
          </span>
          <span className="font-mono text-[0.65rem] tracking-[0.22em] uppercase">
            Flight DP {origin.year}
          </span>
        </div>
        <div className="flex flex-1 flex-col gap-5 p-5 md:p-6">
          <Field label="Passenger">
            <span className="text-xl md:text-2xl">{site.name}</span>
          </Field>

          <div className="grid grid-cols-[auto_minmax(3rem,1fr)_auto] items-end gap-3">
            <div>
              <p className="font-mono text-[0.6rem] tracking-[0.18em] text-muted uppercase">From</p>
              <p className="mt-1 font-serif text-xl leading-none whitespace-nowrap italic sm:text-2xl xl:text-[1.75rem]">
                {origin.chapter}
              </p>
              <p className="mt-1 font-mono text-[0.6rem] tracking-[0.18em] uppercase">
                {origin.year}
              </p>
            </div>
            <div className="pb-4">
              <FlightTrack />
            </div>
            <div className="text-right">
              <p className="font-mono text-[0.6rem] tracking-[0.18em] text-muted uppercase">To</p>
              <p className="mt-1 font-serif text-xl leading-none whitespace-nowrap italic sm:text-2xl xl:text-[1.75rem]">
                {current.chapter}
              </p>
              <p className="mt-1 font-mono text-[0.6rem] tracking-[0.18em] uppercase">Now</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 border-t border-dashed border-ink/25 pt-4 sm:grid-cols-4">
            <Field label="Class">Senior</Field>
            <Field label="Seat">Fullstack</Field>
            <Field label="Gate">Web + Mobile</Field>
            <Field label="Flight time">{site.experience} years</Field>
          </div>
        </div>
      </div>

      {/* Stub */}
      <div className="relative flex items-center justify-between gap-4 border-t-2 border-dashed border-ink/30 p-5 md:w-36 md:flex-col md:items-start md:border-t-0 md:border-l-2">
        <div className="flex items-center gap-4 md:w-full md:flex-col md:items-start md:gap-3">
          <PassengerPhoto />
          <Field label="Passenger" className="whitespace-nowrap">
            D. Prasetyo
          </Field>
        </div>
        <div aria-hidden className="flex h-12 items-stretch gap-[2px] md:h-12 md:w-full">
          {BARCODE.map((width, i) => (
            <span key={i} className="bg-ink" style={{ width }} />
          ))}
        </div>
      </div>

      {/* Glare */}
      <motion.span
        aria-hidden
        style={{ backgroundImage: glare, opacity: glareOpacity }}
        className="pointer-events-none absolute inset-0 mix-blend-soft-light"
      />

      {/* Stamp, thumped on once the little plane has landed */}
      <motion.span
        aria-hidden
        initial={{ opacity: 0, scale: 2.4, rotate: -24 }}
        animate={{ opacity: 0.9, scale: 1, rotate: -12 }}
        transition={{ delay: 3.7, type: "spring", stiffness: 420, damping: 16 }}
        className="pointer-events-none absolute right-5 bottom-24 rounded-md border-[3px] border-double border-signal px-3 py-1.5 text-center font-mono text-[0.65rem] leading-tight font-bold tracking-[0.2em] text-signal uppercase md:right-4 md:bottom-[4.25rem]"
      >
        Cleared for
        <br />
        takeoff ✓
      </motion.span>
    </div>
  );
}

function Back() {
  const carryOn = skills[0]?.items.slice(0, 5) ?? [];
  const links = [
    { label: "Email", href: `mailto:${site.email}`, detail: site.email },
    ...socials.map((social) => ({ label: social.label, href: social.href, detail: social.handle })),
    // { label: "Résumé", href: site.resume, detail: "PDF" },
  ];

  return (
    <div className="day flex h-full flex-col overflow-hidden rounded-2xl bg-paper text-ink shadow-[0_30px_60px_-20px_rgb(25_34_74/0.45)]">
      {/* Magnetic stripe */}
      <div aria-hidden className="mt-5 h-9 bg-ink" />

      <div className="grid flex-1 gap-6 p-5 md:grid-cols-[1.3fr_1fr] md:p-6">
        <div className="space-y-4">
          <div>
            <p className="font-mono text-[0.6rem] tracking-[0.18em] text-muted uppercase">
              Passenger notes
            </p>
            <p className="mt-1.5 text-base leading-snug md:text-lg">{site.ticket.note}</p>
          </div>
          <div>
            <p className="font-mono text-[0.6rem] tracking-[0.18em] text-muted uppercase">
              Carry-on
            </p>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {carryOn.map((item) => (
                <li
                  key={item.name}
                  className="rounded-full border border-ink/30 px-2.5 py-0.5 font-mono text-[0.7rem]"
                >
                  {item.name}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Links must not start a drag-to-flip */}
        <div onPointerDown={(event) => event.stopPropagation()}>
          <p className="font-mono text-[0.6rem] tracking-[0.18em] text-muted uppercase">
            Contact the passenger
          </p>
          <ul className="mt-2 divide-y divide-dashed divide-ink/20">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noreferrer"
                  className="group flex items-baseline justify-between gap-3 py-1.5 text-sm"
                >
                  <span className="font-semibold">{link.label}</span>
                  <span className="truncate font-mono text-[0.7rem] text-muted transition-colors group-hover:text-signal">
                    {link.detail} ↗
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="border-t border-dashed border-ink/25 px-5 py-3 font-mono text-[0.6rem] leading-relaxed tracking-wide text-muted md:px-6">
        {site.ticket.finePrint}
      </p>
    </div>
  );
}

/**
 * The hero's boarding pass: floats, tilts toward the cursor, and flips to show its back
 * by tapping, dragging sideways, or using the button below it.
 */
export function BoardingPass() {
  const reduceMotion = useReducedMotion();
  const tilt = useTilt();
  const flip = useMotionValue(0);
  const panStart = useRef(0);
  const [side, setSide] = useState<"front" | "back">("front");

  useMotionValueEvent(flip, "change", (value) => {
    const angle = ((value % 360) + 360) % 360;
    const next = angle > 90 && angle < 270 ? "back" : "front";
    setSide((previous) => (previous === next ? previous : next));
  });

  const settle = (target: number) =>
    animate(
      flip,
      target,
      reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 140, damping: 18 },
    );
  const nearest = (value: number) => Math.round(value / 180) * 180;
  const flipOver = () => settle(nearest(flip.get()) + 180);

  const onPanEnd = (_: PointerEvent, info: PanInfo) => {
    const flicked = Math.abs(info.velocity.x) > FLICK_VELOCITY;
    settle(
      flicked ? nearest(panStart.current) + Math.sign(info.velocity.x) * 180 : nearest(flip.get()),
    );
  };

  return (
    <div className="w-full lg:-rotate-2">
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, delay: 0.5, ease: EASE_OUT }}
        className="perspective-[1600px]"
        {...(reduceMotion ? {} : tilt.handlers)}
      >
        {/* Idle float */}
        <motion.div
          animate={reduceMotion ? undefined : { y: [0, -10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="transform-3d"
        >
          <motion.div
            style={reduceMotion ? undefined : { rotateX: tilt.rotateX, rotateY: tilt.rotateY }}
            className="transform-3d"
          >
            <motion.div
              role="group"
              aria-roledescription="boarding pass"
              aria-label={side === "front" ? "Boarding pass, front" : "Boarding pass, back"}
              style={{ rotateY: flip, touchAction: "pan-y" }}
              onPanStart={() => {
                panStart.current = flip.get();
              }}
              onPan={(_, info) => flip.set(panStart.current + info.offset.x * DRAG_RATIO)}
              onPanEnd={onPanEnd}
              onTap={flipOver}
              className="grid cursor-grab transform-3d active:cursor-grabbing"
            >
              <div inert={side !== "front"} className="[grid-area:1/1] backface-hidden">
                <Front glare={tilt.glare} glareOpacity={tilt.glareOpacity} />
              </div>
              <div inert={side !== "back"} className="rotate-y-180 [grid-area:1/1] backface-hidden">
                <Back />
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>

      <div className="mt-6 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={flipOver}
          aria-pressed={side === "back"}
          className={cn(
            "rounded-full border border-ink/40 bg-paper/40 px-4 py-2 label text-ink transition-colors hover:bg-ink hover:text-paper",
          )}
        >
          {side === "front" ? "Flip the ticket ↻" : "Back to the front ↺"}
        </button>
        <span className="hidden label text-ink/60 sm:inline">or drag it sideways</span>
      </div>
    </div>
  );
}
