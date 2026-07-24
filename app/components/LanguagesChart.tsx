"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { gsap } from "@/app/lib/gsap";
import type { Project } from "@/app/data/projects";

interface TechCount {
  name: string;
  count: number;
}

function countTechStacks(projects: Project[]): TechCount[] {
  const counts = new Map<string, number>();
  for (const project of projects) {
    for (const tech of project.techStack) {
      counts.set(tech, (counts.get(tech) ?? 0) + 1);
    }
  }
  return Array.from(counts.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);
}

export function LanguagesChart({ projects }: { projects: Project[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const data = countTechStacks(projects);
  const max = Math.max(...data.map((d) => d.count), 1);

  const updateScrollButtons = () => {
    const container = containerRef.current;
    if (!container) return;
    setCanScrollPrev(container.scrollLeft > 4);
    setCanScrollNext(
      container.scrollLeft + container.clientWidth < container.scrollWidth - 4,
    );
  };

  const slide = (direction: "prev" | "next") => {
    const container = containerRef.current;
    if (!container) return;
    const amount = container.clientWidth * 0.8;
    container.scrollBy({
      left: direction === "next" ? amount : -amount,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    updateScrollButtons();
    window.addEventListener("resize", updateScrollButtons);
    return () => window.removeEventListener("resize", updateScrollButtons);
  }, [data.length]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const bars = container.querySelectorAll("[data-chart-bar]");
      gsap.from(bars, {
        scaleY: 0,
        transformOrigin: "bottom center",
        duration: 0.6,
        ease: "power2.out",
        stagger: 0.06,
        scrollTrigger: {
          trigger: container,
          start: "top 85%",
        },
      });
    }, container);

    return () => {
      ctx.revert();
    };
  }, []);

  if (data.length === 0) return null;

  return (
    <section className="mx-auto w-full max-w-5xl px-6 py-16">
      <div className="mb-8 flex items-center justify-between">
        <h2 className="text-xl font-semibold tracking-tight">
          Tech Stack Across Projects
        </h2>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Scroll left"
            onClick={() => slide("prev")}
            disabled={!canScrollPrev}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-sm transition-opacity hover:opacity-90 disabled:pointer-events-none disabled:opacity-30"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button
            type="button"
            aria-label="Scroll right"
            onClick={() => slide("next")}
            disabled={!canScrollNext}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-sm transition-opacity hover:opacity-90 disabled:pointer-events-none disabled:opacity-30"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>

      <div
        ref={containerRef}
        onScroll={updateScrollButtons}
        className="scrollbar-hide flex items-end gap-4 overflow-x-auto pb-2 sm:gap-6"
      >
        {data.map((tech) => (
          <div
            key={tech.name}
            className="relative flex w-14 shrink-0 flex-col items-center gap-2 sm:w-16"
            onMouseEnter={() => setHovered(tech.name)}
            onMouseLeave={() => setHovered(null)}
          >
            <AnimatePresence>
              {hovered === tech.name && (
                <motion.div
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.15 }}
                  className="pointer-events-none absolute -top-8 rounded-md border border-border bg-surface px-2 py-1 text-xs text-foreground shadow-sm"
                >
                  {tech.count} project{tech.count === 1 ? "" : "s"}
                </motion.div>
              )}
            </AnimatePresence>
            <div className="relative flex h-40 w-full items-end rounded-md bg-surface">
              <div
                data-chart-bar
                className="w-full rounded-md bg-accent"
                style={{ height: `${(tech.count / max) * 100}%` }}
              />
            </div>
            <span className="text-sm text-foreground-muted">
              {tech.count}
            </span>
            <span className="max-w-full truncate text-center text-xs text-foreground-muted">
              {tech.name}
            </span>
          </div>
        ))}
      </div>

      <table className="sr-only">
        <caption>Tech stack usage across projects</caption>
        <thead>
          <tr>
            <th scope="col">Technology</th>
            <th scope="col">Projects</th>
          </tr>
        </thead>
        <tbody>
          {data.map((tech) => (
            <tr key={tech.name}>
              <td>{tech.name}</td>
              <td>{tech.count}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
