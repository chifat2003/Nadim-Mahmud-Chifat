"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/app/lib/gsap";
import type { SkillCategory } from "@/app/data/skills";

export function SkillsSection({
  categories,
}: {
  categories: SkillCategory[];
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const ctx = gsap.context(() => {
      const cards = container.querySelectorAll("[data-skill-card]");

      cards.forEach((card) => {
        const badges = card.querySelectorAll("[data-skill-badge]");

        if (prefersReducedMotion) return;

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

        gsap.from(badges, {
          opacity: 0,
          y: 10,
          duration: 0.35,
          ease: "power2.out",
          stagger: 0.05,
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
    <div ref={containerRef} className="grid gap-8 sm:grid-cols-2">
      {categories.map((category) => (
        <div
          key={category.name}
          data-skill-card
          className="rounded-2xl border border-border bg-surface p-6"
        >
          <h2 className="mb-4 font-mono text-sm text-foreground-muted">
            {category.name}
          </h2>
          <div className="flex flex-wrap gap-2">
            {category.skills.map((skill) => (
              <span
                key={skill}
                data-skill-badge
                className="rounded-full border border-border bg-background px-3 py-1 text-sm text-foreground"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
