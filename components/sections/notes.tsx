"use client";

import { motion, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { PostageStamp } from "@/components/ui/postage-stamp";
import { stamps } from "@/data/stamps";
import { SectionHeading } from "@/components/ui/section-heading";
import { notes, type StickyNote, type StickyNoteColor } from "@/data/notes";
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

/** Deterministic scatter so server and client render the same pile. */
function scatter(index: number) {
  return {
    rotate: ((index * 47) % 13) - 6,
    offsetY: ((index * 31) % 5) * 10,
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
            "absolute inset-0 flex flex-col justify-between p-3.5 text-[#1d1a14] shadow-[0_18px_30px_-18px_rgba(0,0,0,0.55)] backface-hidden sm:p-5 md:p-6",
            paper.front,
          )}
        >
          <p className="font-hand text-[1.05rem] leading-[1.15] sm:text-[clamp(1.3rem,2.1vw,1.75rem)]">
            {note.text}
          </p>
          <p className="flex items-center justify-between font-mono text-[0.65rem] tracking-[0.18em] uppercase opacity-60">
            <span>Note {pad(index + 1)}</span>
            <span className="hidden sm:inline">Tap to flip ↻</span>
          </p>
          {/* Curled corner */}
          <span
            aria-hidden
            className="absolute right-0 bottom-0 size-8 bg-[linear-gradient(135deg,transparent_50%,rgb(0_0_0/0.12)_50%)]"
          />
        </div>

        {/* Back */}
        <div
          className={cn(
            "absolute inset-0 flex rotate-y-180 flex-col justify-between p-3.5 text-[#1d1a14] shadow-[0_18px_30px_-18px_rgba(0,0,0,0.55)] backface-hidden sm:p-5 md:p-6",
            paper.back,
          )}
        >
          <p className="font-mono text-[0.65rem] tracking-[0.18em] uppercase opacity-60">
            Where I learned it
          </p>
          <p className="font-hand text-[0.95rem] leading-snug sm:text-[clamp(1.1rem,1.7vw,1.4rem)]">
            {note.learnedAt}
          </p>
          <p className="hidden font-mono text-[0.65rem] tracking-[0.18em] uppercase opacity-60 sm:block">
            Tap to flip back ↻
          </p>
        </div>
      </motion.div>

      {/* Tape */}
      <span
        aria-hidden
        className="pointer-events-none absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 -rotate-3 bg-white/55 shadow-sm backdrop-blur-[1px]"
      />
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
          Things I picked up along the way. Drag them around, or tap one to see where I learned it.
        </Reveal>

        <div
          ref={boardRef}
          className="relative rounded-[2rem] border-2 border-dashed border-line p-4 sm:p-6 md:p-12"
        >
          <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-5 md:grid-cols-3 md:gap-x-8 md:gap-y-12 lg:grid-cols-4">
            {notes.map((note, i) => (
              <Note key={note.text} note={note} index={i} boardRef={boardRef} />
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
