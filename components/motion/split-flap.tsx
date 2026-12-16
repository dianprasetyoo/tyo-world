"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const CHARSET = " ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.,·-/+&'!?";
const STEP_MS = 42;

function charIndex(char: string) {
  const index = CHARSET.indexOf(char);
  return index === -1 ? 0 : index;
}

/** Forward-only sequence of flaps from `from` to `to`, like a real split-flap drum. */
function flapSequence(from: string, to: string, maxSteps: number) {
  const start = charIndex(from);
  const end = charIndex(to);
  const distance = (end - start + CHARSET.length) % CHARSET.length;
  const skip = Math.max(0, distance - maxSteps);
  const steps: string[] = [];
  for (let i = skip + 1; i <= distance; i++) {
    steps.push(CHARSET[(start + i) % CHARSET.length]);
  }
  return steps;
}

type FlapCellProps = {
  target: string;
  delay: number;
  /** Character shown before the first flip; defaults to the target (no intro flip). */
  initial?: string;
  maxSteps?: number;
  className?: string;
};

function FlapCell({ target, delay, initial = target, maxSteps = 14, className }: FlapCellProps) {
  const reduceMotion = useReducedMotion();
  const [shown, setShown] = useState(initial);
  const shownRef = useRef(initial);

  useEffect(() => {
    shownRef.current = shown;
  }, [shown]);

  useEffect(() => {
    const steps = reduceMotion ? [target] : flapSequence(shownRef.current, target, maxSteps);
    const timers = steps.map((char, i) => setTimeout(() => setShown(char), delay + i * STEP_MS));
    return () => timers.forEach(clearTimeout);
  }, [target, delay, reduceMotion, maxSteps]);

  return (
    <span
      className={cn(
        "relative inline-grid h-[1.55em] w-[1.1em] place-items-center overflow-hidden rounded-[0.18em] bg-ink text-paper perspective-near",
        className,
      )}
    >
      <motion.span
        key={shown}
        initial={{ rotateX: -80, opacity: 0.3 }}
        animate={{ rotateX: 0, opacity: 1 }}
        transition={{ duration: 0.08 }}
        className="block origin-top"
      >
        {shown === " " ? " " : shown}
      </motion.span>
      <span className="absolute inset-x-0 top-1/2 h-[1.5px] -translate-y-1/2 bg-current opacity-20" />
    </span>
  );
}

type SplitFlapProps = {
  words: readonly string[];
  interval?: number;
  className?: string;
  cellClassName?: string;
};

/** Departure-board text that flips through `words`. */
export function SplitFlap({ words, interval = 3400, className, cellClassName }: SplitFlapProps) {
  const [index, setIndex] = useState(0);
  const length = Math.max(...words.map((word) => word.length));
  const word = words[index].padEnd(length, " ");

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [words.length, interval]);

  return (
    <span className={cn("inline-flex flex-wrap gap-[0.12em] font-mono", className)}>
      <span className="sr-only">{words.join(", ")}</span>
      <span aria-hidden className="inline-flex gap-[0.12em]">
        {Array.from(word).map((char, i) => (
          <FlapCell key={i} target={char} delay={i * 28} className={cellClassName} />
        ))}
      </span>
    </span>
  );
}

type FlapTextProps = {
  text: string;
  /** Number of cells; the text is padded or cut to fit. */
  length: number;
  /** While false the cells stay blank; flipping to true flips the text in. */
  active?: boolean;
  delay?: number;
  stagger?: number;
  className?: string;
  cellClassName?: string;
};

/** A fixed-width row of split-flap cells that flips in from blank. */
export function FlapText({
  text,
  length,
  active = true,
  delay = 0,
  stagger = 20,
  className,
  cellClassName,
}: FlapTextProps) {
  const padded = text.toUpperCase().padEnd(length, " ").slice(0, length);

  return (
    <span className={cn("inline-flex font-mono", className)}>
      <span className="sr-only">{text}</span>
      <span aria-hidden className="inline-flex gap-[0.1em]">
        {Array.from(padded).map((char, i) => (
          <FlapCell
            key={i}
            target={active ? char : " "}
            initial=" "
            delay={delay + i * stagger}
            maxSteps={7}
            className={cellClassName}
          />
        ))}
      </span>
    </span>
  );
}
