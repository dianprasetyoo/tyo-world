"use client";

import { motion, useScroll, useSpring, useTransform } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { PlaneIcon } from "@/components/ui/plane-icon";
import { cn } from "@/lib/utils";

const NAV = [
  { id: "journey", label: "Journey" },
  { id: "work", label: "Work" },
  { id: "toolkit", label: "Toolkit" },
  { id: "notes", label: "Notes" },
  { id: "contact", label: "Contact" },
];

/** The section crossing the middle of the viewport, or null above the first one. */
function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled) return;
    const sections = NAV.map((item) => document.getElementById(item.id)).filter(
      (section): section is HTMLElement => section !== null,
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
          else if (entry.target.id === NAV[0].id && entry.boundingClientRect.top > 0) {
            setActive(null);
          }
        }
      },
      // A thin band across the middle of the screen decides which stop is "now".
      { rootMargin: "-50% 0px -50% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [enabled]);

  return enabled ? active : null;
}

/**
 * A floating route card: each section is a stop, the current one is highlighted, and a small
 * plane flies along the dashed route underneath as the page scrolls.
 */
export function SiteHeader() {
  const onHome = usePathname() === "/";
  const active = useActiveSection(onHome);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40, mass: 0.2 });
  const planeX = useTransform(progress, (value) => `${value * 100}%`);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-50 flex justify-center px-3 sm:top-4">
      <nav
        aria-label="Primary"
        className="pointer-events-auto relative rounded-full border border-ink/15 bg-paper/95 p-1 shadow-[0_10px_30px_-12px_rgb(25_34_74/0.35)] dark:shadow-[0_10px_30px_-12px_rgb(0_0_0/0.7)]"
      >
        <ul className="relative flex items-center">
          {NAV.map((item, i) => {
            const current = active === item.id;
            return (
              <li key={item.id}>
                <Link
                  href={`/#${item.id}`}
                  aria-current={current ? "location" : undefined}
                  className={cn(
                    "relative flex items-baseline gap-1.5 rounded-full px-2.5 pt-2 pb-2.5 label transition-colors max-sm:tracking-[0.06em] sm:px-4",
                    current ? "text-paper" : "text-muted hover:text-ink",
                  )}
                >
                  {current ? (
                    <motion.span
                      layoutId="nav-stop"
                      aria-hidden
                      className="absolute inset-0 rounded-full bg-ink"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  ) : null}
                  <span className="relative hidden text-signal md:inline">0{i + 1}</span>
                  <span className="relative">{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>

        {/* The route: a dashed line along the bottom edge with the plane flying it. */}
        <div aria-hidden className="pointer-events-none absolute inset-x-6 bottom-[3px] h-px">
          <span className="absolute inset-0 border-t border-dashed border-route/45" />
          <motion.div style={{ x: planeX }} className="absolute inset-0">
            <PlaneIcon className="absolute top-1/2 left-0 size-3 -translate-x-1/2 -translate-y-1/2 text-signal" />
          </motion.div>
        </div>
      </nav>
    </header>
  );
}
