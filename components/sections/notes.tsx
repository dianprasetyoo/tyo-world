"use client";

import { motion, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import { Reveal } from "@/components/motion/reveal";
import { Whiteboard } from "@/components/notes/whiteboard";
import { Container } from "@/components/ui/container";
import { PostageStamp } from "@/components/ui/postage-stamp";
import { stamps } from "@/data/stamps";
import { SectionHeading } from "@/components/ui/section-heading";
import { notes, whiteboardGreeting, type StickyNote, type StickyNoteColor } from "@/data/notes";
import { cn, pad } from "@/lib/utils";

/** Fixed paper colors: sticky notes look the same in light and dark mode. */
const PAPER: Record<StickyNoteColor, { front: string; back: string }> = {
  yellow: { front: "bg-[#f7e27c]", back: "bg-[#ecd25f]" },
  pink: { front: "bg-[#f6b8c8]", back: "bg-[#eca2b5]" },
  blue: { front: "bg-[#a9d4ec]", back: "bg-[#92c4e0]" },
  green: { front: "bg-[#c6e3a3]", back: "bg-[#b2d58b]" },
  orange: { front: "bg-[#f9c08f]", back: "bg-[#f1ab72]" },
  lilac: { front: "bg-[#d5c4f2]", back: "bg-[#c3aeea]" },
};

/** Magnet colors, cycled across the notes. */
const MAGNETS = ["bg-[#d6362b]", "bg-[#1f4fbf]", "bg-[#1d2433]", "bg-[#f2b134]"];

/** Deterministic scatter so server and client render the same pile. */
function scatter(index: number) {
  return {
    rotate: ((index * 47) % 13) - 6,
    offsetY: ((index * 31) % 4) * 8,
  };
}

function Note({
  note,
  index,
  boardRef,
}: {
  note: StickyNote;
  index: number;
  boardRef: React.RefObject<HTMLDivElement | null>;
}) {
  const [flipped, setFlipped] = useState(false);
  const reduceMotion = useReducedMotion();
  const { rotate, offsetY } = scatter(index);
  const paper = PAPER[note.color];
  const toggle = () => setFlipped((value) => !value);

  return (
    <motion.li
      drag={!reduceMotion}
      dragConstraints={boardRef}
      dragElastic={0.12}
      dragTransition={{ bounceStiffness: 300, bounceDamping: 22 }}
      initial={{ opacity: 0, y: -60, rotate: rotate * 3 }}
      whileInView={{ opacity: 1, y: 0, rotate }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ type: "spring", stiffness: 180, damping: 16, delay: index * 0.07 }}
      whileHover={{ rotate: 0, y: -8, zIndex: 10 }}
      whileDrag={{ scale: 1.08, rotate: 0, zIndex: 20, cursor: "grabbing" }}
      style={{ marginTop: offsetY }}
      className="relative aspect-square w-full cursor-grab touch-none select-none perspective-[1000px]"
    >
      <motion.div
        role="button"
        tabIndex={0}
        aria-pressed={flipped}
        aria-label={flipped ? `Where I learned it: ${note.learnedAt}` : note.text}
        onTap={toggle}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            toggle();
          }
        }}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ type: "spring", stiffness: 240, damping: 22 }}
        className="relative size-full transform-3d"
      >
        {/* Front */}
        <div
          className={cn(
            "absolute inset-0 flex flex-col justify-between p-3 text-[#1d1a14] shadow-[0_14px_22px_-14px_rgba(0,0,0,0.5)] backface-hidden sm:p-4",
            paper.front,
          )}
        >
          <p className="font-hand text-[0.95rem] leading-[1.15] sm:text-[clamp(1.05rem,1.45vw,1.3rem)]">
            {note.text}
          </p>
          <p className="flex items-center justify-between font-mono text-[0.55rem] tracking-[0.16em] uppercase opacity-60">
            <span>Note {pad(index + 1)}</span>
            <span className="hidden sm:inline">Tap to flip ↻</span>
          </p>
          {/* Curled corner */}
          <span
            aria-hidden
            className="absolute right-0 bottom-0 size-6 bg-[linear-gradient(135deg,transparent_50%,rgb(0_0_0/0.12)_50%)]"
          />
        </div>

        {/* Back */}
        <div
          className={cn(
            "absolute inset-0 flex rotate-y-180 flex-col justify-between p-3 text-[#1d1a14] shadow-[0_14px_22px_-14px_rgba(0,0,0,0.5)] backface-hidden sm:p-4",
            paper.back,
          )}
        >
          <p className="font-mono text-[0.55rem] tracking-[0.16em] uppercase opacity-60">
            Where I learned it
          </p>
          <p className="font-hand text-[0.85rem] leading-snug sm:text-[clamp(0.95rem,1.2vw,1.1rem)]">
            {note.learnedAt}
          </p>
          <p className="hidden font-mono text-[0.55rem] tracking-[0.16em] uppercase opacity-60 sm:block">
            Tap to flip back ↻
          </p>
        </div>
      </motion.div>

      {/* Magnet holding it to the board */}
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute -top-2 left-1/2 size-5 -translate-x-1/2 rounded-full shadow-[0_3px_4px_rgb(0_0_0/0.35)]",
          MAGNETS[index % MAGNETS.length],
        )}
      >
        <span className="absolute top-1 left-1 size-1.5 rounded-full bg-white/60" />
      </span>
    </motion.li>
  );
}

export function Notes() {
  const boardRef = useRef<HTMLDivElement>(null);

  return (
    <section id="notes" className="overflow-x-clip py-24 md:py-36">
      <Container>
        <SectionHeading
          index="04"
          label="Notes"
          aside={`${pad(notes.length)} notes pinned`}
          sticker={<PostageStamp stamp={stamps.notes} rotate={-6} />}
        >
          Notes from the road,{" "}
          <span className="font-serif font-normal italic">scribbled at the window seat.</span>
        </SectionHeading>

        <Reveal className="mb-10 max-w-xl text-lg leading-relaxed text-pretty">
          Things I picked up along the way, stuck to the team whiteboard. Drag them around, tap one
          to see where I learned it, or grab a marker and leave a doodle.
        </Reveal>

        <Whiteboard greeting={whiteboardGreeting} surfaceRef={boardRef}>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 sm:gap-x-6 md:gap-y-9 lg:grid-cols-4">
            {notes.map((note, i) => (
              <Note key={note.text} note={note} index={i} boardRef={boardRef} />
            ))}
          </ul>
        </Whiteboard>
      </Container>
    </section>
  );
}
