"use client";

import { motion, useScroll, useSpring } from "motion/react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Container } from "@/components/ui/container";
import { site } from "@/data/site";

const NAV = [
  { href: "/#journey", label: "Journey" },
  { href: "/#work", label: "Work" },
  { href: "/#toolkit", label: "Toolkit" },
  { href: "/#notes", label: "Notes" },
  { href: "/#contact", label: "Contact" },
];

function useLocalTime(timeZone: string) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone,
    });
    const tick = () => setTime(format.format(new Date()));
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, 15_000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, [timeZone]);

  return time;
}

export function SiteHeader() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40, mass: 0.2 });
  const time = useLocalTime(site.timeZone);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-paper/90 backdrop-saturate-150">
      <Container className="flex h-14 items-center justify-between gap-6">
        <Link href="/" className="group flex items-center gap-3" aria-label={`${site.name}, home`}>
          <span className="grid size-8 place-items-center rounded-full bg-ink font-serif text-lg text-paper italic transition-colors group-hover:bg-signal">
            d
          </span>
          <span className="hidden label sm:inline">{site.name}</span>
        </Link>

        <nav aria-label="Primary">
          <ul className="flex items-center gap-2.5 sm:gap-6">
            {NAV.map((item, i) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="group inline-flex items-baseline gap-1.5 label text-muted transition-colors hover:text-ink max-sm:tracking-[0.08em]"
                >
                  <span className="hidden text-signal md:inline">0{i + 1}</span>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <p className="hidden items-center gap-2 label lg:flex" aria-label="Local time, UTC+7">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-signal opacity-60 motion-reduce:animate-none" />
            <span className="relative inline-flex size-2 rounded-full bg-signal" />
          </span>
          UTC+7 {time ?? "--:--"}
        </p>
      </Container>

      <motion.div
        aria-hidden
        style={{ scaleX: progress }}
        className="absolute inset-x-0 -bottom-px h-px origin-left bg-signal"
      />
    </header>
  );
}
