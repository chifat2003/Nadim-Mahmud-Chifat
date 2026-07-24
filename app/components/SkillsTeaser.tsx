"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "@/app/lib/gsap";
import { getSkillIcon } from "@/app/lib/skillIcons";
import type { SkillCategory } from "@/app/data/skills";

export function SkillsTeaser({ categories }: { categories: SkillCategory[] }) {
  const containerRef = useRef<HTMLDivElement>(null);

  const skillNames = Array.from(
    new Set(
      categories.flatMap((category) => category.skills.map((s) => s.name)),
    ),
  );

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const items = container.querySelectorAll("[data-skill-icon]");
      gsap.from(items, {
        opacity: 0,
        y: 16,
        duration: 0.4,
        ease: "power2.out",
        stagger: 0.05,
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

  return (
    <section className="mx-auto w-full max-w-5xl px-6 py-16">
      <div className="mb-8 flex items-center justify-between">
        <h2 className="text-xl font-semibold tracking-tight">Skills</h2>
        <Link
          href="/skills"
          className="text-sm text-accent transition-opacity hover:opacity-80"
        >
          View all &rarr;
        </Link>
      </div>

      <div ref={containerRef} className="flex flex-wrap justify-center gap-4">
        {skillNames.map((skill) => {
          const Icon = getSkillIcon(skill);
          return (
            <div
              key={skill}
              data-skill-icon
              title={skill}
              className="flex flex-col items-center gap-2 rounded-xl border border-border bg-surface px-4 py-3"
            >
              {Icon ? (
                <Icon aria-hidden="true" className="h-6 w-6 text-foreground" />
              ) : (
                <span className="h-6 w-6" />
              )}
              <span className="text-xs text-foreground-muted">{skill}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
