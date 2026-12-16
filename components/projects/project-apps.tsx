"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useRef, useState } from "react";
import { ProjectGallery } from "@/components/projects/project-gallery";
import { EASE_OUT } from "@/lib/motion";
import { cn, pad } from "@/lib/utils";
import type { ProjectApp } from "@/types";

type ProjectAppsProps = {
  apps: ProjectApp[];
};

/**
 * Projects that ship several apps read like one ticket with several legs: each tab is a leg,
 * with its own gallery, summary, stack, and features.
 */
export function ProjectApps({ apps }: ProjectAppsProps) {
  const baseId = useId();
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const app = apps[active];
  if (!app) return null;

  const tabId = (i: number) => `${baseId}-tab-${i}`;
  const panelId = `${baseId}-panel`;

  // Arrow keys move between tabs, as in a native tab list.
  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const keys: Record<string, number> = {
      ArrowRight: active + 1,
      ArrowLeft: active - 1,
      Home: 0,
      End: apps.length - 1,
    };
    if (!(event.key in keys)) return;
    event.preventDefault();
    const next = (keys[event.key] + apps.length) % apps.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div>
      <p className="label text-muted">
        One ticket, {apps.length} legs <span aria-hidden>·</span> pick an app
      </p>
      <div
        role="tablist"
        aria-label="Apps in this project"
        onKeyDown={onKeyDown}
        className="mt-4 grid border-y border-ink"
        style={{ gridTemplateColumns: `repeat(${apps.length}, minmax(0, 1fr))` }}
      >
        {apps.map((item, i) => {
          const selected = i === active;
          return (
            <button
              key={item.id}
              ref={(node) => {
                tabs.current[i] = node;
              }}
              id={tabId(i)}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={panelId}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              className={cn(
                "group relative border-dashed border-line px-3 py-4 text-left transition-colors not-last:border-r sm:px-5 sm:py-5",
                selected ? "text-ink" : "text-muted hover:text-ink",
              )}
            >
              {selected ? (
                <motion.span
                  layoutId={`${baseId}-leg`}
                  aria-hidden
                  className="absolute inset-x-0 -bottom-px h-[3px] bg-signal"
                  transition={{ type: "spring", stiffness: 420, damping: 36 }}
                />
              ) : null}
              <span className={cn("label", selected ? "text-signal" : "text-muted")}>
                Leg {pad(i + 1)}
              </span>
              <span className="mt-1.5 block text-lg leading-tight font-semibold tracking-tight sm:text-2xl">
                <span className="sm:hidden">{item.shortName}</span>
                <span className="hidden sm:inline">{item.name}</span>
              </span>
              <span className="mt-1 hidden text-sm text-muted md:block">{item.audience}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={app.id}
          id={panelId}
          role="tabpanel"
          aria-labelledby={tabId(active)}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35, ease: EASE_OUT }}
          className="mt-8 md:mt-10"
        >
          <ProjectGallery images={app.images} />

          <div className="mt-12 grid gap-8 md:mt-16 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] md:gap-12">
            <h2 className="label text-muted">About this leg</h2>
            <div>
              <p className="text-xl leading-relaxed text-pretty md:text-2xl">{app.summary}</p>
              {app.stack.length > 0 ? (
                <div className="mt-6 flex flex-wrap items-center gap-2">
                  <span className="mr-1 label text-muted">Built with</span>
                  {app.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-ink/20 px-3 py-1 text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              ) : null}
            </div>

            {app.highlights.length > 0 ? (
              <>
                <h2 className="label text-muted">On this leg</h2>
                <ol className="border-t border-line">
                  {app.highlights.map((highlight, i) => (
                    <li
                      key={highlight}
                      className="flex gap-6 border-b border-line py-4 text-lg md:text-xl"
                    >
                      <span className="pt-1.5 label text-signal">{pad(i + 1)}</span>
                      {highlight}
                    </li>
                  ))}
                </ol>
              </>
            ) : null}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
