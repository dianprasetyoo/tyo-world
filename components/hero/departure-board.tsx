"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { FlapText } from "@/components/motion/split-flap";
import { journey } from "@/data/journey";
import { cn } from "@/lib/utils";

const COLUMNS = { year: 4, destination: 18, carrier: 12, status: 8 };
const CELL = "bg-paper/10 text-paper";
const ROW_DELAY = 140;

/** The career as an airport departures board; the current chapter is boarding. */
export function DepartureBoard() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });

  return (
    <div
      ref={ref}
      className="night rounded-2xl border border-paper/15 bg-ink p-4 text-paper shadow-[0_30px_60px_-30px_rgb(25_34_74/0.6)] md:p-7"
    >
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3 border-b border-paper/15 pb-4">
        <h2 className="flex items-center gap-3 text-2xl font-semibold tracking-tight md:text-3xl">
          <span aria-hidden className="text-signal">
            ✈
          </span>
          Departures
          <span className="hidden font-serif font-normal text-paper/60 italic sm:inline">
            · every chapter so far
          </span>
        </h2>
        <p className="label text-paper/50">Terminal Frontend</p>
      </div>

      <table className="w-full border-separate border-spacing-y-2 text-[0.68rem] md:text-[clamp(0.75rem,1.1vw,1rem)]">
        <thead>
          <tr className="text-left label text-paper/50">
            <th className="pr-4 font-normal">Year</th>
            <th className="pr-4 font-normal">Destination</th>
            <th className="hidden pr-4 font-normal md:table-cell">Carrier</th>
            <th className="font-normal">
              <span className="hidden md:inline">Status</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {journey.map((stop, row) => {
            const delay = row * ROW_DELAY;
            const status = stop.current ? "Boarding" : "Departed";
            return (
              <tr key={stop.id} className={cn(stop.current && "text-signal")}>
                <td className="pr-4">
                  <FlapText
                    text={stop.year}
                    length={COLUMNS.year}
                    active={inView}
                    delay={delay}
                    cellClassName={CELL}
                  />
                </td>
                <td className="pr-4">
                  <FlapText
                    text={stop.chapter}
                    length={COLUMNS.destination}
                    active={inView}
                    delay={delay + 80}
                    cellClassName={cn(CELL, stop.current && "text-signal")}
                  />
                </td>
                <td className="hidden pr-4 md:table-cell">
                  <FlapText
                    text={stop.carrier}
                    length={COLUMNS.carrier}
                    active={inView}
                    delay={delay + 160}
                    cellClassName={cn(CELL, "text-paper/70")}
                  />
                </td>
                <td>
                  <span className="hidden md:inline-flex">
                    {stop.current ? (
                      <motion.span
                        animate={inView ? { opacity: [1, 0.35, 1] } : undefined}
                        transition={{ duration: 1.4, repeat: Infinity, delay: 2.5 }}
                        className="inline-flex"
                      >
                        <FlapText
                          text={status}
                          length={COLUMNS.status}
                          active={inView}
                          delay={delay + 240}
                          cellClassName="bg-signal text-signal-ink"
                        />
                      </motion.span>
                    ) : (
                      <FlapText
                        text={status}
                        length={COLUMNS.status}
                        active={inView}
                        delay={delay + 240}
                        cellClassName={cn(CELL, "text-paper/50")}
                      />
                    )}
                  </span>
                  <span
                    aria-label={status}
                    className={cn(
                      "inline-block size-2.5 rounded-full md:hidden",
                      stop.current ? "animate-pulse bg-signal" : "bg-paper/30",
                    )}
                  />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
