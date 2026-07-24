"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/app/lib/gsap";
import type { Language } from "@/app/data/skills";

export function SoftSkills({ languages }: { languages: Language[] }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(container.querySelectorAll("[data-soft-skill-card]"), {
        opacity: 0,
        y: 24,
        duration: 0.5,
        ease: "power2.out",
        stagger: 0.08,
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
    <div ref={containerRef} className="flex flex-col gap-4">
      {languages.map((language) => (
        <div
          key={language.name}
          data-soft-skill-card
          className="rounded-2xl border border-border bg-surface p-4"
        >
          <p className="flex items-center gap-2 text-foreground">
            <span aria-hidden="true">{language.flag}</span>
            {language.name}
          </p>
          <p className="mt-1 text-sm text-foreground-muted">
            {language.proficiency}
          </p>
          {language.note && (
            <p className="mt-1 text-xs text-foreground-muted/80">
              {language.note}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}
