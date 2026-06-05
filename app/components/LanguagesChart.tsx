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

  const data = countTechStacks(projects);
  const max = Math.max(...data.map((d) => d.count), 1);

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
        scaleX: 0,
        transformOrigin: "left center",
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
    <section className="mx-auto w-full max-w-3xl px-6 py-16">
      <h2 className="mb-8 text-xl font-semibold tracking-tight">
        Tech Stack Across Projects
      </h2>

      <div ref={containerRef} className="flex flex-col gap-3">
        {data.map((tech) => (
          <div
            key={tech.name}
            className="relative flex items-center gap-3"
            onMouseEnter={() => setHovered(tech.name)}
            onMouseLeave={() => setHovered(null)}
          >
            <span className="w-28 shrink-0 text-sm text-foreground-muted">
              {tech.name}
            </span>
            <div className="relative h-2.5 flex-1 rounded-full bg-surface">
              <div
                data-chart-bar
                className="h-2.5 rounded-full bg-accent"
                style={{ width: `${(tech.count / max) * 100}%` }}
              />
              <AnimatePresence>
                {hovered === tech.name && (
                  <motion.div
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.15 }}
                    className="pointer-events-none absolute -top-8 left-0 rounded-md border border-border bg-surface px-2 py-1 text-xs text-foreground shadow-sm"
                    style={{ left: `${(tech.count / max) * 100}%` }}
                  >
                    {tech.count} project{tech.count === 1 ? "" : "s"}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <span className="w-6 shrink-0 text-right text-sm text-foreground-muted">
              {tech.count}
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
