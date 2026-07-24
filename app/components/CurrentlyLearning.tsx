"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/app/lib/gsap";
import { getSkillIcon } from "@/app/lib/skillIcons";
import type { CurrentlyLearning as CurrentlyLearningData } from "@/app/data/currentlyLearning";

export function CurrentlyLearning({ data }: { data: CurrentlyLearningData }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(container, {
        opacity: 0,
        y: 24,
        duration: 0.5,
        ease: "power2.out",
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
    <section className="mx-auto w-full max-w-5xl px-6 py-16">
      <div
        ref={containerRef}
        className="flex flex-col items-center gap-2 rounded-2xl border border-border bg-surface px-6 py-8 text-center"
      >
        <p className="font-mono text-xs uppercase tracking-wide text-foreground-muted">
          Currently Learning
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          {data.topics.map((topic) => {
            const Icon = getSkillIcon(topic);
            return (
              <span
                key={topic}
                className="flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1 text-sm font-medium text-foreground"
              >
                {Icon && <Icon aria-hidden="true" className="h-4 w-4" />}
                {topic}
              </span>
            );
          })}
        </div>
        {data.note && (
          <p className="text-sm text-foreground-muted">{data.note}</p>
        )}
      </div>
    </section>
  );
}
