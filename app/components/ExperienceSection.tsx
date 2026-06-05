"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/app/lib/gsap";
import type { ExperienceEntry } from "@/app/data/experience";

export function ExperienceSection({ entries }: { entries: ExperienceEntry[] }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const cards = container.querySelectorAll("[data-experience-card]");
      cards.forEach((card) => {
        const items = card.querySelectorAll("[data-experience-item]");

        gsap.from(card, {
          opacity: 0,
          y: 24,
          duration: 0.5,
          ease: "power2.out",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
          },
        });

        gsap.from(items, {
          opacity: 0,
          x: -12,
          duration: 0.4,
          ease: "power2.out",
          stagger: 0.06,
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
          },
        });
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
          key={`${entry.company}-${entry.role}`}
          data-experience-card
          className="rounded-2xl border border-border bg-surface p-6"
        >
          <h2 className="text-lg font-semibold">{entry.role}</h2>
          <p className="mt-1 text-accent">{entry.company}</p>
          <p className="mt-1 font-mono text-sm text-foreground-muted">
            {entry.duration}
          </p>
          <ul className="mt-4 flex flex-col gap-2">
            {entry.highlights.map((highlight) => (
              <li
                key={highlight}
                data-experience-item
                className="flex gap-2 text-sm leading-relaxed text-foreground-muted"
              >
                <span className="text-accent">–</span>
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
