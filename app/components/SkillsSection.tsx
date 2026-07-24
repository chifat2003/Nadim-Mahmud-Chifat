"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { gsap, ScrollTrigger } from "@/app/lib/gsap";
import { getSkillIcon } from "@/app/lib/skillIcons";
import type { SkillCategory } from "@/app/data/skills";

export function SkillsSection({
  categories,
}: {
  categories: SkillCategory[];
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const activeCategory = categories[activeIndex];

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

  if (!activeCategory) return null;

  return (
    <div ref={containerRef} className="flex flex-col gap-6">
      <div className="flex flex-wrap justify-center gap-2">
        {categories.map((category, index) => (
          <button
            key={category.name}
            type="button"
            onClick={() => setActiveIndex(index)}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
              index === activeIndex
                ? "border-accent bg-accent text-accent-foreground"
                : "border-border bg-surface text-foreground-muted hover:text-foreground"
            }`}
          >
            {category.name}
          </button>
        ))}
      </div>

      <div className="relative mx-auto w-full max-w-md">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory.name}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="rounded-2xl border border-border bg-surface p-6"
          >
            <h2 className="mb-4 font-mono text-sm text-foreground-muted">
              {activeCategory.name}
            </h2>
            <div className="flex flex-col gap-4">
              {activeCategory.skills.map((skill) => {
                const Icon = getSkillIcon(skill.name);
                return (
                  <div key={skill.name}>
                    <div className="mb-1.5 flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-sm text-foreground">
                        {Icon && (
                          <Icon aria-hidden="true" className="h-4 w-4" />
                        )}
                        {skill.name}
                      </span>
                      <span className="text-xs text-foreground-muted">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-background">
                      <motion.div
                        className="h-1.5 rounded-full bg-accent"
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
