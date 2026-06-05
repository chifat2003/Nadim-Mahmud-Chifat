"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/app/lib/gsap";
import { getSkillIcon } from "@/app/lib/skillIcons";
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
        const rows = card.querySelectorAll("[data-skill-row]");
        const bars = card.querySelectorAll("[data-skill-bar]");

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

        gsap.from(rows, {
          opacity: 0,
          y: 10,
          duration: 0.35,
          ease: "power2.out",
          stagger: 0.06,
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
          },
        });

        gsap.from(bars, {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 0.6,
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
          <div className="flex flex-col gap-4">
            {category.skills.map((skill) => {
              const Icon = getSkillIcon(skill.name);
              return (
                <div key={skill.name} data-skill-row>
                  <div className="mb-1.5 flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-sm text-foreground">
                      {Icon && <Icon aria-hidden="true" className="h-4 w-4" />}
                      {skill.name}
                    </span>
                    <span className="text-xs text-foreground-muted">
                      {skill.level}%
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-background">
                    <div
                      data-skill-bar
                      className="h-1.5 rounded-full bg-accent"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
