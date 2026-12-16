"use client";

import { motion } from "motion/react";
import { useRef, useState } from "react";
import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { PostageStamp } from "@/components/ui/postage-stamp";
import { SuitcaseContents } from "@/components/toolkit/suitcase-contents";
import { SectionHeading } from "@/components/ui/section-heading";
import { skills } from "@/data/skills";
import { stamps } from "@/data/stamps";
import { cn, pad } from "@/lib/utils";
import { playSuitcaseLock, preloadSuitcaseSounds } from "@/lib/suitcase-sound";

const items = skills.flatMap((group) => group.items);

/** Brand color as the sticker background; dark or light logo, whichever reads better. */
function stickerColors(hex: string) {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return { backgroundColor: `#${hex}`, color: luminance > 0.55 ? "#19224a" : "#ffffff" };
}

/** Small deterministic hash in [0, 1): same result on server and client, unlike Math.random. */
function hash(index: number, salt: number) {
  let h = Math.imul(index * 31 + salt * 977 + 17, 2654435761);
  h ^= h >>> 15;
  h = Math.imul(h, 2246822519);
  h ^= h >>> 13;
  return (h >>> 0) / 4294967296;
}

/**
 * Per breakpoint (base, sm, xl): column count, and how far (in %) a label sticker's center
 * must stay from the bag's sides so it is never cut off. Fewer columns make the bag taller.
 */
const LAYOUTS = [
  { cols: 2, edge: 30 },
  { cols: 3, edge: 20 },
  { cols: 5, edge: 12 },
];

/**
 * Stuck on by hand: each sticker gets a slot on a loose grid, then is nudged, tilted and
 * resized a little so the bag looks lived-in rather than laid out.
 */
const stickers = items
  .map((item, i) => ({ item, i, order: hash(i, 99) }))
  .sort((a, b) => a.order - b.order)
  .map(({ item, i }, slot) => {
    // Logo-only circles for some; names with spaces stay readable as labels.
    const round = i % 3 === 2 && !item.name.includes(" ");
    const position = LAYOUTS.map(({ cols, edge }) => {
      const rows = Math.ceil(items.length / cols);
      const col = slot % cols;
      const row = Math.floor(slot / cols);
      const x = ((col + 0.5) / cols) * 100 + (hash(i, cols) - 0.5) * (35 / cols);
      const y = ((row + 0.5) / rows) * 100 + (hash(i, cols + 7) - 0.5) * (40 / rows);
      const side = round ? edge / 2 : edge;
      return { x: Math.min(100 - side, Math.max(side, x)), y: Math.min(94, Math.max(6, y)) };
    });
    return {
      item,
      position,
      rotate: (hash(i, 3) - 0.5) * 40,
      scale: 0.9 + hash(i, 4) * 0.25,
      layer: 1 + Math.floor(hash(i, 5) * 5),
      round,
      peeled: hash(i, 6) > 0.72,
    };
  });

export function Toolkit() {
  const bagRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  // Unlock first, then the lid drops; on the way back the lid lands first, then the latches snap.
  const toggle = () => {
    const next = !open;
    setOpen(next);
    if (next) playSuitcaseLock("open");
    else window.setTimeout(() => playSuitcaseLock("close"), 350);
  };

  return (
    <section id="toolkit" className="overflow-x-clip py-24 md:py-36">
      <Container>
        <SectionHeading index="03" label="Toolkit" aside={`${items.length} items packed`}>
          Carry-on, <span className="font-serif font-normal italic">packed over six years.</span>
        </SectionHeading>

        <div className="grid gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
          <Reveal className="space-y-8">
            <p className="max-w-sm text-lg leading-relaxed text-pretty">
              Everything I reach for when building on the web, on mobile, and on the server behind
              them. Go ahead —
              <span className="font-serif text-xl italic"> rearrange the stickers,</span> or open
              the bag to see what else comes along.
            </p>
            <ul className="space-y-3">
              {skills.map((group, i) => (
                <li key={group.name} className="flex items-center gap-3 label">
                  <span className="text-signal">{pad(i + 1)}</span>
                  {group.name}
                  <span className="text-muted">({group.items.length})</span>
                </li>
              ))}
            </ul>
            <div className="hidden gap-6 pt-6 pl-4 lg:flex">
              <PostageStamp stamp={stamps.toolkit[0]} size="sm" rotate={-8} />
              <PostageStamp stamp={stamps.toolkit[1]} size="sm" rotate={6} className="mt-6" />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            {/* The cabin bag: stickers on the lid, everyday carry inside */}
            <div className="day relative mt-20 pb-11 perspective-[2200px]">
              {/* Floor shadow grounds the bag */}
              <span
                aria-hidden
                className="absolute inset-x-10 bottom-0 h-4 rounded-[50%] bg-black/20 blur-md"
              />

              {/* Telescopic trolley handle: silver rods, rubber grip, mounts on the bag */}
              <motion.div
                aria-hidden
                animate={{ opacity: open ? 0 : 1 }}
                className="absolute bottom-full left-1/2 h-[4.5rem] w-44 -translate-x-1/2"
              >
                {["left-6", "right-6"].map((side) => (
                  <span
                    key={side}
                    className={cn(
                      "absolute top-3 bottom-1 w-3 rounded-sm bg-linear-to-r from-[#eef0f4] via-[#c9ced8] to-[#8e95a5] shadow-[0_0_0_1px_rgb(25_34_74/0.35)]",
                      side,
                    )}
                  />
                ))}
                {["left-3", "right-3"].map((side) => (
                  <span
                    key={side}
                    className={cn("absolute bottom-0 h-3 w-9 rounded-t-md bg-[#2b2f3a]", side)}
                  />
                ))}
                <span className="absolute inset-x-0 top-0 h-5 rounded-full bg-[#1f2330] shadow-[inset_0_2px_0_rgb(255_255_255/0.2),0_0_0_2px_rgb(154_161_176/0.5)]" />
              </motion.div>

              <div className="relative">
                {/* Inside: lining fabric, a zip line, and the packed items */}
                <div
                  id="carry-on-contents"
                  inert={!open}
                  className="absolute inset-0 overflow-hidden rounded-[2rem] border-[3px] border-ink bg-ink bg-[repeating-linear-gradient(45deg,rgb(255_255_255/0.05)_0_2px,transparent_2px_9px)] p-4 shadow-[inset_0_18px_30px_-12px_rgb(0_0_0/0.6)] md:p-8"
                >
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-2.5 rounded-[1.6rem] border-2 border-dashed border-white/15"
                  />
                  <SuitcaseContents open={open} />
                </div>

                {/* Lid: hinged at the bottom, its top drops forward toward you once unlocked */}
                <motion.div
                  initial={false}
                  animate={{ rotateX: open ? -96 : 0 }}
                  transition={{
                    type: "spring",
                    stiffness: 80,
                    damping: 15,
                    delay: open ? 0.6 : 0,
                  }}
                  className={cn(
                    "relative origin-bottom transform-3d",
                    open && "pointer-events-none",
                  )}
                >
                  <div
                    aria-hidden
                    className="absolute inset-0 rotate-x-180 overflow-hidden rounded-[2rem] border-[3px] border-ink bg-ink backface-hidden"
                  >
                    <span className="absolute inset-5 rounded-2xl border-2 border-white/20 bg-[repeating-linear-gradient(45deg,rgb(255_255_255/0.08)_0_1px,transparent_1px_7px),repeating-linear-gradient(-45deg,rgb(255_255_255/0.08)_0_1px,transparent_1px_7px)]" />
                  </div>
                  <div
                    ref={bagRef}
                    inert={open}
                    className="relative overflow-hidden rounded-[2rem] border-[3px] border-ink bg-sun p-4 shadow-[0_24px_40px_-24px_rgb(25_34_74/0.6)] backface-hidden md:p-10"
                  >
                    {/* Corner guards */}
                    {[
                      "top-0 left-0 rounded-tl-[1.8rem] border-t-[7px] border-l-[7px]",
                      "top-0 right-0 rounded-tr-[1.8rem] border-t-[7px] border-r-[7px]",
                      "bottom-0 left-0 rounded-bl-[1.8rem] border-b-[7px] border-l-[7px]",
                      "right-0 bottom-0 rounded-br-[1.8rem] border-r-[7px] border-b-[7px]",
                    ].map((corner) => (
                      <span
                        key={corner}
                        aria-hidden
                        className={cn(
                          "pointer-events-none absolute z-[6] size-12 border-[#2b2f3a]",
                          corner,
                        )}
                      />
                    ))}
                    <span aria-hidden className="absolute inset-y-0 left-[18%] w-7 bg-ink/10" />
                    <span aria-hidden className="absolute inset-y-0 right-[18%] w-7 bg-ink/10" />
                    <span className="pointer-events-none absolute top-4 left-6 label text-ink/70">
                      Cabin bag · Drag the stickers
                    </span>
                    <ul className="relative mt-6 h-[50rem] sm:h-[38rem] xl:h-[30rem]">
                      {stickers.map(
                        ({ item, position, rotate, scale, layer, round, peeled }, i) => (
                          <motion.li
                            key={item.name}
                            drag
                            dragConstraints={bagRef}
                            dragElastic={0.15}
                            dragTransition={{ bounceStiffness: 300, bounceDamping: 20 }}
                            initial={{ rotate, opacity: 0, scale: scale * 1.6 }}
                            whileInView={{ opacity: 1, scale }}
                            viewport={{ once: true }}
                            transition={{
                              delay: i * 0.04,
                              type: "spring",
                              stiffness: 320,
                              damping: 20,
                            }}
                            whileHover={{ scale: scale * 1.08 }}
                            whileDrag={{
                              scale: scale * 1.15,
                              rotate: 0,
                              zIndex: 30,
                              cursor: "grabbing",
                            }}
                            title={item.name}
                            // Custom properties carry the per-breakpoint position; CSSProperties has no
                            // index signature for them, hence the cast.
                            style={
                              {
                                ...stickerColors(item.icon.hex),
                                zIndex: layer,
                                "--x0": `${position[0]?.x}%`,
                                "--y0": `${position[0]?.y}%`,
                                "--x1": `${position[1]?.x}%`,
                                "--y1": `${position[1]?.y}%`,
                                "--x2": `${position[2]?.x}%`,
                                "--y2": `${position[2]?.y}%`,
                              } as React.CSSProperties
                            }
                            className={cn(
                              "absolute top-(--y0) left-(--x0) flex -translate-x-1/2 -translate-y-1/2 cursor-grab touch-none items-center overflow-hidden border-4 border-white whitespace-nowrap shadow-[0_6px_14px_-4px_rgb(25_34_74/0.45)] select-none sm:top-(--y1) sm:left-(--x1) xl:top-(--y2) xl:left-(--x2)",
                              round
                                ? "size-16 justify-center rounded-full md:size-[4.5rem]"
                                : "gap-2 rounded-2xl py-2 pr-3.5 pl-2.5",
                            )}
                          >
                            <svg
                              viewBox="0 0 24 24"
                              aria-hidden
                              className={cn("shrink-0 fill-current", round ? "size-8" : "size-6")}
                            >
                              <path d={item.icon.path} />
                            </svg>
                            <span
                              className={cn(
                                "font-mono text-xs font-bold tracking-tight md:text-sm",
                                round && "sr-only",
                              )}
                            >
                              {item.name}
                            </span>
                            {/* Glossy sticker sheen */}
                            <span
                              aria-hidden
                              className="pointer-events-none absolute inset-0 bg-linear-to-br from-white/35 via-transparent to-transparent"
                            />
                            {/* A corner that has started to peel */}
                            {peeled && !round ? (
                              <span
                                aria-hidden
                                className="pointer-events-none absolute -top-px -right-px size-4 rounded-bl-md bg-linear-to-bl from-sun from-50% to-[#f3efe6] to-50% shadow-[-2px_2px_3px_rgb(25_34_74/0.3)]"
                              />
                            ) : null}
                          </motion.li>
                        ),
                      )}
                    </ul>
                  </div>
                </motion.div>
              </div>
              {/* Spinner wheels: housing, rubber tyre, silver hub. Hidden under the open lid. */}
              {["left-12", "right-12"].map((side) => (
                <motion.span
                  key={side}
                  aria-hidden
                  animate={{ opacity: open ? 0 : 1 }}
                  transition={{ delay: open ? 0.65 : 0.4 }}
                  className={cn("absolute bottom-0 flex flex-col items-center", side)}
                >
                  <span className="h-3 w-10 rounded-t-md bg-[#2b2f3a]" />
                  <span className="grid size-9 place-items-center rounded-full bg-[#1f2330] shadow-[0_0_0_2px_rgb(154_161_176/0.55)]">
                    <span className="size-3.5 rounded-full bg-linear-to-br from-[#eef0f4] to-[#8e95a5]" />
                  </span>
                </motion.span>
              ))}
            </div>
            <div className="mt-20 flex justify-center">
              <button
                type="button"
                aria-expanded={open}
                aria-controls="carry-on-contents"
                onClick={toggle}
                onPointerEnter={preloadSuitcaseSounds}
                onFocus={preloadSuitcaseSounds}
                className="rounded-full border border-ink/40 px-5 py-2.5 label transition-colors hover:bg-ink hover:text-paper"
              >
                {open ? "Close the bag ↑" : "Open the bag ↓"}
              </button>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
