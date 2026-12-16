"use client";

import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useMotionValue,
  useSpring,
  type MotionValue,
} from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { getCover, projects } from "@/data/projects";
import { EASE_OUT } from "@/lib/motion";
import { cn, pad } from "@/lib/utils";
import type { Platform, Project } from "@/types";

const FILTERS = ["All", "Web", "Mobile", "Backend"] as const satisfies readonly (
  "All" | Platform
)[];
type Filter = (typeof FILTERS)[number];

type CursorPreviewProps = {
  project: Project | undefined;
  x: MotionValue<number>;
  y: MotionValue<number>;
};

/** Floating cover image that trails the pointer while a row is hovered (desktop only). */
function CursorPreview({ project, x, y }: CursorPreviewProps) {
  const cover = project ? getCover(project) : undefined;

  return (
    <motion.div
      aria-hidden
      style={{ x, y }}
      className="pointer-events-none fixed top-0 left-0 z-40 hidden md:block"
    >
      <AnimatePresence>
        {project && cover ? (
          <motion.div
            key="preview"
            initial={{ opacity: 0, scale: 0.6, rotate: -6 }}
            animate={{ opacity: 1, scale: 1, rotate: -3 }}
            exit={{ opacity: 0, scale: 0.6, rotate: 0 }}
            transition={{ duration: 0.35, ease: EASE_OUT }}
            className="absolute -top-28 left-8 aspect-[16/10] w-80 overflow-hidden rounded-md border border-ink bg-paper-2 shadow-[8px_8px_0_0_var(--ink)]"
          >
            <AnimatePresence initial={false} mode="popLayout">
              <motion.div
                key={project.slug}
                initial={{ y: "100%" }}
                animate={{ y: "0%" }}
                exit={{ y: "-100%" }}
                transition={{ duration: 0.45, ease: EASE_OUT }}
                className="absolute inset-0"
              >
                <Image
                  src={cover.src}
                  alt=""
                  fill
                  sizes="320px"
                  placeholder={cover.blurDataURL ? "blur" : "empty"}
                  blurDataURL={cover.blurDataURL}
                  className="object-cover object-top"
                />
              </motion.div>
            </AnimatePresence>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.div>
  );
}

type ProjectRowProps = {
  project: Project;
  number: number;
  onHover: (slug: string | null) => void;
};

function ProjectRow({ project, number, onHover }: ProjectRowProps) {
  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, transition: { duration: 0.15 } }}
      transition={{ duration: 0.5, ease: EASE_OUT }}
      className="border-b border-line first:border-t"
    >
      <Link
        href={`/projects/${project.slug}`}
        onPointerEnter={(event) => event.pointerType === "mouse" && onHover(project.slug)}
        onFocus={() => onHover(null)}
        className="group relative grid grid-cols-[2.5rem_minmax(0,1fr)_auto] items-baseline gap-x-4 gap-y-2 py-6 md:grid-cols-[4rem_minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,0.8fr)_8rem] md:py-9"
      >
        <span
          aria-hidden
          className="absolute inset-0 -mx-3 origin-bottom scale-y-0 rounded-sm bg-ink transition-transform duration-500 ease-out-expo group-hover:scale-y-100 md:-mx-5"
        />
        <span className="relative label text-muted transition-colors group-hover:text-signal">
          {pad(number)}
        </span>
        <span className="relative">
          <span className="block text-[clamp(1.75rem,4.5vw,3.75rem)] leading-[0.95] font-semibold tracking-[-0.04em] transition-[color,translate] duration-500 ease-out-expo group-hover:translate-x-3 group-hover:text-paper">
            {project.title}
          </span>
          <span className="mt-2 block label text-muted md:hidden">
            {project.sector} · {project.platforms.join(" + ")}
          </span>
        </span>
        <span className="relative hidden label text-muted transition-colors group-hover:text-paper/70 md:block">
          {project.sector}
        </span>
        <span className="relative hidden label transition-colors group-hover:text-paper md:block">
          {project.platforms.join(" + ")}
        </span>
        <span className="relative flex items-center justify-end gap-3 text-right label transition-colors group-hover:text-paper">
          <span className="hidden md:inline">{project.period ?? "—"}</span>
          <span
            aria-hidden
            className="inline-block -rotate-45 text-lg transition-transform duration-500 ease-out-expo group-hover:rotate-0 group-hover:text-signal"
          >
            →
          </span>
        </span>
      </Link>
    </motion.li>
  );
}

export function Work() {
  const [filter, setFilter] = useState<Filter>("All");
  const [hovered, setHovered] = useState<string | null>(null);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const x = useSpring(pointerX, { stiffness: 260, damping: 28, mass: 0.6 });
  const y = useSpring(pointerY, { stiffness: 260, damping: 28, mass: 0.6 });

  const visible =
    filter === "All" ? projects : projects.filter((project) => project.platforms.includes(filter));
  const hoveredProject = projects.find((project) => project.slug === hovered);

  return (
    <section
      id="work"
      className="py-24 md:py-36"
      onPointerMove={(event) => {
        pointerX.set(event.clientX);
        pointerY.set(event.clientY);
      }}
    >
      <Container>
        <SectionHeading index="02" label="Selected work" aside={`${pad(projects.length)} projects`}>
          Things I&apos;ve built{" "}
          <span className="font-serif font-normal italic">along the way.</span>
        </SectionHeading>

        <LayoutGroup>
          <div role="group" aria-label="Filter projects by platform" className="mb-8 flex gap-1">
            {FILTERS.map((item) => {
              const count =
                item === "All"
                  ? projects.length
                  : projects.filter((p) => p.platforms.includes(item)).length;
              const selected = item === filter;
              return (
                <button
                  key={item}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setFilter(item)}
                  className={cn(
                    "relative rounded-full px-4 py-2 label transition-colors",
                    selected ? "text-paper" : "text-muted hover:text-ink",
                  )}
                >
                  {selected ? (
                    <motion.span
                      layoutId="work-filter"
                      className="absolute inset-0 rounded-full bg-ink"
                      transition={{ type: "spring", stiffness: 400, damping: 34 }}
                    />
                  ) : null}
                  <span className="relative">
                    {item} <sup className="opacity-60">{count}</sup>
                  </span>
                </button>
              );
            })}
          </div>

          <motion.ul layout onPointerLeave={() => setHovered(null)}>
            <AnimatePresence mode="popLayout" initial={false}>
              {visible.map((project) => (
                <ProjectRow
                  key={project.slug}
                  project={project}
                  number={projects.indexOf(project) + 1}
                  onHover={setHovered}
                />
              ))}
            </AnimatePresence>
          </motion.ul>
        </LayoutGroup>
      </Container>

      <CursorPreview project={hoveredProject} x={x} y={y} />
    </section>
  );
}
