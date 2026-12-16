"use client";

import { motion } from "motion/react";
import { useRef } from "react";
import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { skills } from "@/data/skills";
import { cn } from "@/lib/utils";

/** One visual style per skill group, also used in the legend. */
const GROUP_STYLES = [
  "bg-ink text-paper border-ink",
  "bg-signal text-signal-ink border-signal",
  "bg-paper text-ink border-ink",
  "bg-paper-2 text-ink border-ink border-dashed",
];

const items = skills.flatMap((group, groupIndex) =>
  group.items.map((name) => ({ name, groupIndex })),
);

/** Deterministic tilt so the pile looks tossed in but renders the same on server and client. */
function tilt(index: number) {
  return ((index * 37) % 15) - 7;
}

export function Toolkit() {
  const bagRef = useRef<HTMLDivElement>(null);

  return (
    <section id="toolkit" className="py-24 md:py-36">
      <Container>
        <SectionHeading index="03" label="Toolkit" aside={`${items.length} items packed`}>
          Carry-on, <span className="font-serif font-normal italic">packed over six years.</span>
        </SectionHeading>

        <div className="grid gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
          <Reveal className="space-y-8">
            <p className="max-w-sm text-lg leading-relaxed text-pretty">
              Everything I reach for when building on the web and on mobile. Go ahead —
              <span className="font-serif text-xl italic"> rearrange the bag.</span>
            </p>
            <ul className="space-y-3">
              {skills.map((group, i) => (
                <li key={group.name} className="flex items-center gap-3 label">
                  <span
                    className={cn(
                      "size-3 rounded-full border",
                      GROUP_STYLES[i % GROUP_STYLES.length],
                    )}
                  />
                  {group.name}
                  <span className="text-muted">({group.items.length})</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <div
              ref={bagRef}
              className="relative overflow-hidden rounded-[2rem] border-2 border-ink bg-paper-2 p-6 md:p-10"
            >
              <span className="pointer-events-none absolute top-4 left-6 label text-muted">
                Cabin bag · Drag me
              </span>
              <ul className="flex min-h-[22rem] flex-wrap content-center items-center justify-center gap-3 pt-6">
                {items.map((item, i) => (
                  <motion.li
                    key={item.name}
                    drag
                    dragConstraints={bagRef}
                    dragElastic={0.15}
                    dragTransition={{ bounceStiffness: 300, bounceDamping: 20 }}
                    initial={{ rotate: tilt(i), opacity: 0, scale: 0.6 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.03, type: "spring", stiffness: 260, damping: 18 }}
                    whileHover={{ scale: 1.06 }}
                    whileDrag={{ scale: 1.12, rotate: 0, zIndex: 10, cursor: "grabbing" }}
                    className={cn(
                      "cursor-grab touch-none rounded-full border-2 px-4 py-2 font-mono text-sm select-none md:text-base",
                      GROUP_STYLES[item.groupIndex % GROUP_STYLES.length],
                    )}
                  >
                    {item.name}
                  </motion.li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
