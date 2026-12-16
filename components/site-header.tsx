"use client";

import { motion, useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { PlaneIcon } from "@/components/ui/plane-icon";
import { cn, pad } from "@/lib/utils";

const NAV = [
  { id: "journey", label: "Journey" },
  { id: "work", label: "Work" },
  { id: "toolkit", label: "Toolkit" },
  { id: "notes", label: "Notes" },
  { id: "contact", label: "Contact" },
];

/** Width of the "next stop" stub on the right, where the ticket tears. */
const STUB = "11.5rem";

/** Index of the section crossing the middle of the viewport; -1 above the first one. */
function useActiveIndex(enabled: boolean) {
  const [active, setActive] = useState(-1);

  useEffect(() => {
    if (!enabled) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const index = NAV.findIndex((item) => item.id === entry.target.id);
          if (entry.isIntersecting) setActive(index);
          else if (index === 0 && entry.boundingClientRect.top > 0) setActive(-1);
        }
      },
      // A thin band across the middle of the screen decides which stop is "now".
      { rootMargin: "-50% 0px -50% 0px" },
    );
    NAV.forEach((item) => {
      const section = document.getElementById(item.id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, [enabled]);

  return enabled ? active : -1;
}

/** Tucks the header away while scrolling down the page and brings it back on the way up. */
function useHiddenOnScroll() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const previous = scrollY.getPrevious() ?? y;
    if (Math.abs(y - previous) < 4) return;
    setHidden(y > previous && y > 240);
  });

  return hidden;
}

/**
 * The header is a ticket: each section is a stop on the route, passed stops are punched,
 * the plane sits on the current one, and the torn-off stub points to the next stop.
 */
export function SiteHeader() {
  const onHome = usePathname() === "/";
  const active = useActiveIndex(onHome);
  const hidden = useHiddenOnScroll();
  const [focused, setFocused] = useState(false);

  const next = NAV[active + 1];

  return (
    <motion.header
      initial={false}
      animate={{ y: hidden && !focused ? "-130%" : "0%" }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={() => setFocused(false)}
      className="pointer-events-none fixed inset-x-0 top-3 z-50 flex justify-center px-3 sm:top-4"
    >
      <nav
        aria-label="Primary"
        className="pointer-events-auto drop-shadow-[0_12px_18px_rgb(25_34_74/0.22)] dark:drop-shadow-[0_12px_18px_rgb(0_0_0/0.6)]"
      >
        <div
          className="flex items-stretch rounded-2xl bg-paper md:ticket-tear dark:bg-paper-2"
          // Puts the tear notches on the line between the stops and the stub.
          style={{ "--tear": STUB } as React.CSSProperties}
        >
          <ol className="relative flex items-stretch px-1.5 sm:px-2">
            {/* The route behind the stops. */}
            <span
              aria-hidden
              className="pointer-events-none absolute inset-x-6 bottom-[0.6rem] border-t border-dashed border-route/45"
            />
            {NAV.map((item, i) => {
              const current = i === active;
              const passed = i < active;
              return (
                <li key={item.id} className="relative">
                  <Link
                    href={`/#${item.id}`}
                    aria-current={current ? "location" : undefined}
                    className={cn(
                      "group relative flex flex-col items-center px-2.5 pt-2 pb-6 transition-colors sm:px-4 sm:pt-2.5",
                      current ? "text-ink" : "text-muted hover:text-ink",
                    )}
                  >
                    <span
                      className={cn(
                        "hidden font-mono text-[0.58rem] tracking-[0.2em] sm:block",
                        current || passed ? "text-signal" : "text-muted/70",
                      )}
                    >
                      {pad(i + 1)}
                    </span>
                    <span
                      className={cn(
                        "text-[0.78rem] font-semibold tracking-tight sm:text-[0.95rem]",
                        current && "text-ink",
                      )}
                    >
                      {item.label}
                    </span>

                    {/* Stop marker on the route: punched once passed. */}
                    <span
                      aria-hidden
                      className={cn(
                        "absolute bottom-[0.38rem] size-2 rounded-full border transition-colors",
                        passed
                          ? "border-signal bg-signal"
                          : current
                            ? "border-transparent"
                            : "border-route/60 bg-paper group-hover:border-ink",
                      )}
                    />
                    {current ? (
                      <motion.span
                        layoutId="header-plane"
                        aria-hidden
                        className="absolute bottom-[0.12rem] grid size-4 place-items-center rounded-full bg-signal text-signal-ink"
                        transition={{ type: "spring", stiffness: 260, damping: 26 }}
                      >
                        <PlaneIcon className="size-2.5" />
                      </motion.span>
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ol>

          {/* Torn-off stub: where this ticket goes next. */}
          <Link
            href={next ? `/#${next.id}` : "/#top"}
            className="group hidden flex-col justify-center border-l-2 border-dashed border-ink/15 px-5 md:flex"
            style={{ width: STUB }}
          >
            <span className="font-mono text-[0.58rem] tracking-[0.2em] text-muted uppercase">
              {next ? "Next stop" : "Final stop"}
            </span>
            <span className="mt-0.5 flex items-center justify-between gap-2 text-[0.95rem] font-semibold tracking-tight text-ink">
              {next ? next.label : "Back to departure"}
              <span
                aria-hidden
                className={cn(
                  "text-signal transition-transform duration-300 group-hover:translate-x-0.5",
                  !next && "-rotate-90",
                )}
              >
                →
              </span>
            </span>
          </Link>
        </div>
      </nav>
    </motion.header>
  );
}
