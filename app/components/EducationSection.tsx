"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/app/lib/gsap";
import type { EducationEntry } from "@/app/data/education";

export function EducationSection({ entries }: { entries: EducationEntry[] }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const cards = container.querySelectorAll("[data-education-card]");
      gsap.from(cards, {
        opacity: 0,
        y: 24,
        duration: 0.5,
        ease: "power2.out",
        stagger: 0.12,
        scrollTrigger: {
          trigger: container,
          start: "top 85%",
        },
      });
    }, container);

    return () => {
      ctx.revert();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div ref={containerRef} className="flex flex-col gap-6">
      {entries.map((entry) => (
        <div
          key={`${entry.institution}-${entry.degree}`}
          data-education-card
          className="rounded-2xl border border-border bg-surface p-6"
        >
          <h2 className="text-lg font-semibold">{entry.degree}</h2>
          <p className="mt-1 text-accent">{entry.institution}</p>
          <p className="mt-1 font-mono text-sm text-foreground-muted">
            {entry.duration}
          </p>
          {entry.result && (
            <p className="mt-2 text-sm text-foreground-muted">
              Result: {entry.result}
            </p>
          )}
          {entry.notes && (
            <p className="mt-2 text-sm text-foreground-muted">
              {entry.notes}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}
