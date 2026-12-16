"use client";

import { AnimatePresence, motion, useMotionValue } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import {
  preloadWhiteboardSounds,
  startStrokeSound,
  type StrokeSound,
} from "@/lib/whiteboard-sound";

/** Marker ink. Fixed color: the board is white in both light and dark mode. */
const INK = "#1d2433";
type Tool = "hand" | "marker" | "eraser";

const MARKER_WIDTH = 4.5;
const ERASER_WIDTH = 38;

type Point = { x: number; y: number };
type Box = { x: number; y: number; w: number; h: number };

/** Small deterministic wobble in [-1, 1], so the handwriting is the same on every visit. */
function wobble(seed: number) {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return (x - Math.floor(x)) * 2 - 1;
}

/**
 * Writes one line letter by letter, each slightly tilted, lifted and resized, the way a
 * hand moves with a marker. Returns the line's width.
 */
function writeLine(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  size: number,
  family: string,
  seed: number,
) {
  let cursor = 0;
  Array.from(text).forEach((char, i) => {
    const jitter = wobble(seed + i);
    const letterSize = size * (1 + 0.05 * wobble(seed + i + 50));
    ctx.font = `600 ${letterSize}px ${family}`;
    ctx.save();
    ctx.translate(x + cursor, y + size * 0.035 * wobble(seed + i + 100));
    ctx.rotate(0.07 * jitter);
    ctx.fillText(char, 0, 0);
    ctx.restore();
    cursor += ctx.measureText(char).width * 0.97;
  });
  return cursor;
}

/** Measures a line at a given size, for fitting it to the box. */
function lineWidth(ctx: CanvasRenderingContext2D, text: string, size: number, family: string) {
  ctx.font = `600 ${size}px ${family}`;
  return ctx.measureText(text).width;
}

function smiley(ctx: CanvasRenderingContext2D, cx: number, cy: number, radius: number) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(0.1);
  ctx.lineWidth = Math.max(3, radius * 0.13);
  ctx.beginPath();
  // Hand-drawn circle: a little wobbly, and it overshoots where it closes.
  const steps = 120;
  for (let i = 0; i <= steps; i++) {
    const angle = (i / steps) * Math.PI * 2.08 - 1.4;
    const r = radius * (1 + 0.04 * Math.sin(angle * 3));
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r * 0.95;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.moveTo(-radius * 0.35, -radius * 0.36);
  ctx.lineTo(-radius * 0.33, -radius * 0.12);
  ctx.moveTo(radius * 0.33, -radius * 0.38);
  ctx.lineTo(radius * 0.35, -radius * 0.14);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, radius * 0.05, radius * 0.55, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  ctx.restore();
}

/**
 * The board's opening scribble: two lines of marker handwriting, an underline, an arrow
 * pointing down to the tray, and a smiley, all fitted inside the given box.
 */
function drawGreeting(
  ctx: CanvasRenderingContext2D,
  box: Box,
  [first = "", second = ""]: readonly string[],
  family: string,
) {
  ctx.fillStyle = INK;
  ctx.strokeStyle = INK;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  const left = box.x + 8;
  const size1 = Math.min(
    (box.w * 0.9 * 100) / Math.max(1, lineWidth(ctx, first, 100, family)),
    box.h / 2.9,
    96,
  );
  const size2 = Math.min(
    size1 * 0.68,
    (box.w * 0.86 * 100) / Math.max(1, lineWidth(ctx, second, 100, family)),
  );

  const y1 = box.y + size1 * 0.9;
  ctx.save();
  ctx.translate(left, y1);
  ctx.rotate(-0.05);
  const width1 = writeLine(ctx, first, 0, 0, size1, family, 1);
  ctx.lineWidth = Math.max(2.5, size1 * 0.045);
  ctx.beginPath();
  ctx.moveTo(2, size1 * 0.2);
  ctx.bezierCurveTo(
    width1 * 0.3,
    size1 * 0.3,
    width1 * 0.65,
    size1 * 0.1,
    width1 * 0.95,
    size1 * 0.24,
  );
  ctx.stroke();
  ctx.restore();

  const y2 = y1 + size1 * 0.35 + size2 * 1.05;
  ctx.save();
  ctx.translate(left + size2 * 0.3, y2);
  ctx.rotate(0.02);
  const width2 = writeLine(ctx, second, 0, 0, size2, family, 40);

  // Arrow curling down toward the marker tray.
  const sx = width2 + size2 * 0.15;
  const sy = -size2 * 0.25;
  const ex = width2 - size2 * 0.25;
  const ey = size2 * 1.15;
  ctx.lineWidth = Math.max(2.5, size2 * 0.06);
  ctx.beginPath();
  ctx.moveTo(sx, sy);
  ctx.bezierCurveTo(sx + size2 * 0.7, sy + size2 * 0.4, sx + size2 * 0.3, ey - size2 * 0.1, ex, ey);
  ctx.moveTo(ex, ey);
  ctx.lineTo(ex + size2 * 0.32, ey - size2 * 0.12);
  ctx.moveTo(ex, ey);
  ctx.lineTo(ex + size2 * 0.12, ey - size2 * 0.36);
  ctx.stroke();
  ctx.restore();

  // Smiley beside the first line if it fits, otherwise under the second line.
  const radius = Math.max(16, size1 * 0.42);
  const fitsBeside = box.w - (width1 + 8) > radius * 3;
  const cx = fitsBeside ? left + width1 + radius * 1.7 : left + radius * 1.3;
  const cy = fitsBeside ? y1 - size1 * 0.3 : y2 + size2 * 0.6 + radius * 1.2;
  smiley(ctx, cx, cy, radius);
}

/** A whiteboard marker lying on its side; the tip is at the left. */
function MarkerArt({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 16" aria-hidden className={className}>
      <path d="M0 8 7 4.5v7Z" fill={INK} />
      <rect x="7" y="4" width="4" height="8" fill="#9aa1b0" />
      <rect x="11" y="2" width="49" height="12" rx="2" fill="#f4f5f7" stroke="#c9ced8" />
      <rect x="22" y="2" width="20" height="12" fill={INK} opacity="0.85" />
      <rect x="58" y="1" width="22" height="14" rx="3" fill={INK} />
    </svg>
  );
}

function EraserArt({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "block rounded-md border-b-[6px] border-[#d9dbe0] bg-linear-to-b from-[#3a4152] to-[#262b37] shadow-sm",
        className,
      )}
    />
  );
}

type WhiteboardProps = {
  /** Scribbled on the board in marker when it first appears (two short lines). */
  greeting: readonly string[];
  /** The writing surface; also what pinned notes are dragged within. */
  surfaceRef: React.RefObject<HTMLDivElement | null>;
  children: React.ReactNode;
};

/**
 * A whiteboard with a marker and an eraser on its tray. Pick one up to draw or wipe (the
 * opening scribble included), put it back to move the notes again.
 */
export function Whiteboard({ greeting, surfaceRef, children }: WhiteboardProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const slotRef = useRef<HTMLDivElement>(null);
  const dirty = useRef(false);
  const stroke = useRef<{ last: Point; mid: Point; time: number; sound: StrokeSound } | null>(null);
  const [tool, setTool] = useState<Tool>("hand");
  const [hovering, setHovering] = useState(false);
  const pointerX = useMotionValue(-100);
  const pointerY = useMotionValue(-100);
  const drawing = tool !== "hand";
  const greetingKey = greeting.join("\n");

  // Size the canvas to the surface (sharp on high-DPI screens) and write the greeting.
  useEffect(() => {
    const surface = surfaceRef.current;
    const canvas = canvasRef.current;
    const slot = slotRef.current;
    const ctx = canvas?.getContext("2d");
    if (!surface || !canvas || !slot || !ctx) return;

    let cancelled = false;
    const size = { w: 0, h: 0 };

    const paintGreeting = async () => {
      const family = getComputedStyle(slot).fontFamily;
      try {
        await document.fonts.load(`600 64px ${family}`);
      } catch {
        // Fall back to whatever font is available.
      }
      if (cancelled || dirty.current) return;
      const s = slot.getBoundingClientRect();
      const b = surface.getBoundingClientRect();
      ctx.clearRect(0, 0, size.w, size.h);
      drawGreeting(
        ctx,
        { x: s.left - b.left, y: s.top - b.top, w: s.width, h: s.height },
        greetingKey.split("\n"),
        family,
      );
    };

    const resize = () => {
      const { width, height } = surface.getBoundingClientRect();
      if (Math.round(width) === size.w && Math.round(height) === size.h) return;
      const dpr = window.devicePixelRatio || 1;

      // Once someone has drawn, keep their drawing where it is instead of starting over.
      let snapshot: HTMLCanvasElement | null = null;
      if (dirty.current && canvas.width > 0) {
        snapshot = document.createElement("canvas");
        snapshot.width = canvas.width;
        snapshot.height = canvas.height;
        snapshot.getContext("2d")?.drawImage(canvas, 0, 0);
      }

      size.w = Math.round(width);
      size.h = Math.round(height);
      canvas.width = size.w * dpr;
      canvas.height = size.h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (snapshot) ctx.drawImage(snapshot, 0, 0, snapshot.width / dpr, snapshot.height / dpr);
      else void paintGreeting();
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(surface);
    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [greetingKey, surfaceRef]);

  // Escape puts the tool back on the tray.
  useEffect(() => {
    if (!drawing) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setTool("hand");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [drawing]);

  const toPoint = (event: { clientX: number; clientY: number }): Point => {
    const rect = canvasRef.current?.getBoundingClientRect();
    return { x: event.clientX - (rect?.left ?? 0), y: event.clientY - (rect?.top ?? 0) };
  };

  const prepare = (ctx: CanvasRenderingContext2D) => {
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    if (tool === "eraser") {
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineWidth = ERASER_WIDTH;
      ctx.strokeStyle = "#000";
    } else {
      ctx.globalCompositeOperation = "source-over";
      ctx.lineWidth = MARKER_WIDTH;
      ctx.strokeStyle = INK;
    }
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!drawing || !ctx) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    dirty.current = true;
    const point = toPoint(event);
    const sound = startStrokeSound(tool === "eraser" ? "eraser" : "marker");
    stroke.current = { last: point, mid: point, time: event.timeStamp, sound };
    prepare(ctx);
    ctx.beginPath();
    ctx.moveTo(point.x, point.y);
    ctx.lineTo(point.x + 0.01, point.y);
    ctx.stroke();
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const ctx = canvasRef.current?.getContext("2d");
    const current = stroke.current;
    if (!ctx || !current) return;
    prepare(ctx);
    const start = current.last;
    // Coalesced events keep fast strokes smooth.
    const coalesced = event.nativeEvent.getCoalescedEvents?.() ?? [];
    for (const item of coalesced.length ? coalesced : [event.nativeEvent]) {
      const point = toPoint(item);
      const mid = { x: (current.last.x + point.x) / 2, y: (current.last.y + point.y) / 2 };
      ctx.beginPath();
      ctx.moveTo(current.mid.x, current.mid.y);
      ctx.quadraticCurveTo(current.last.x, current.last.y, mid.x, mid.y);
      ctx.stroke();
      current.last = point;
      current.mid = mid;
    }
    // The sound follows how fast the hand is moving.
    const elapsed = Math.max(1, event.timeStamp - current.time);
    const distance = Math.hypot(current.last.x - start.x, current.last.y - start.y);
    current.sound.update(distance / elapsed);
    current.time = event.timeStamp;
  };

  const endStroke = () => {
    stroke.current?.sound.stop();
    stroke.current = null;
  };

  const pick = (next: Tool) => {
    preloadWhiteboardSounds();
    setTool((current) => (current === next ? "hand" : next));
  };

  return (
    <div className="day rounded-[1.75rem] bg-linear-to-b from-[#eef0f4] to-[#b4bbc7] p-2 shadow-[0_30px_50px_-30px_rgb(25_34_74/0.6),inset_0_1px_0_#fff] sm:p-3">
      <div
        ref={surfaceRef}
        data-drawing={drawing}
        onPointerMove={(event) => {
          const rect = event.currentTarget.getBoundingClientRect();
          pointerX.set(event.clientX - rect.left);
          pointerY.set(event.clientY - rect.top);
        }}
        onPointerEnter={(event) => setHovering(event.pointerType !== "touch")}
        onPointerLeave={() => setHovering(false)}
        className="group/board relative overflow-hidden rounded-[1.25rem] bg-white shadow-[inset_0_2px_12px_rgb(25_34_74/0.12)]"
      >
        {/* Gloss and the faint ghosts of old, badly erased meetings */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_70%,rgb(29_36_51/0.045),transparent_40%),radial-gradient(ellipse_at_75%_25%,rgb(29_36_51/0.04),transparent_35%),linear-gradient(115deg,transparent_40%,rgb(255_255_255/0.9)_50%,transparent_60%)]"
        />

        <canvas
          ref={canvasRef}
          aria-label="Whiteboard drawing area"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endStroke}
          onPointerCancel={endStroke}
          className={cn(
            "absolute inset-0 size-full",
            drawing ? "cursor-none touch-none" : "pointer-events-none",
          )}
        />

        <div className="relative grid gap-6 p-4 group-data-[drawing=true]/board:pointer-events-none sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.8fr)] lg:gap-10 lg:p-10">
          {/* Room for the opening scribble, drawn on the canvas so it can be erased */}
          <div ref={slotRef} aria-hidden className="h-44 font-marker sm:h-48 lg:h-auto" />
          <span className="sr-only">
            Scribbled on the whiteboard in marker: {greeting.join(", ")}, with a smiley face.
          </span>
          {children}
        </div>

        {/* The tool in your hand follows the pointer */}
        <AnimatePresence>
          {drawing && hovering ? (
            <motion.div
              aria-hidden
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{ x: pointerX, y: pointerY }}
              className="pointer-events-none absolute top-0 left-0 z-30"
            >
              {tool === "eraser" ? (
                <EraserArt className="h-8 w-[4.5rem] -translate-x-1/2 -translate-y-1/2 -rotate-6" />
              ) : (
                <MarkerArt className="absolute top-[-8px] left-0 h-4 w-24 origin-[0_8px] -rotate-[40deg] drop-shadow-md" />
              )}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      {/* Tray */}
      <div className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-2 rounded-t-sm rounded-b-xl bg-linear-to-b from-[#d9dde3] to-[#aeb5c1] px-4 py-2.5 shadow-[inset_0_2px_3px_rgb(0_0_0/0.15)] sm:px-8">
        <button
          type="button"
          aria-pressed={tool === "marker"}
          aria-label="Marker"
          onClick={() => pick("marker")}
          onPointerEnter={preloadWhiteboardSounds}
          className="rounded-md p-1"
        >
          <motion.span
            className="block"
            animate={
              tool === "marker"
                ? { y: -8, rotate: -8, opacity: 0.4 }
                : { y: 0, rotate: 0, opacity: 1 }
            }
          >
            <MarkerArt className="h-5 w-24 drop-shadow-sm sm:w-28" />
          </motion.span>
        </button>
        <button
          type="button"
          aria-pressed={tool === "eraser"}
          aria-label="Eraser"
          onClick={() => pick("eraser")}
          onPointerEnter={preloadWhiteboardSounds}
          className="rounded-md p-1"
        >
          <motion.span
            className="block"
            animate={
              tool === "eraser"
                ? { y: -8, rotate: 6, opacity: 0.4 }
                : { y: 0, rotate: 0, opacity: 1 }
            }
          >
            <EraserArt className="h-7 w-16" />
          </motion.span>
        </button>
        <p className="w-full label text-[#3a4152] sm:ml-auto sm:w-auto">
          {drawing
            ? "Click it again or press Esc to put it back"
            : "Pick up the marker or the eraser"}
        </p>
      </div>
    </div>
  );
}
