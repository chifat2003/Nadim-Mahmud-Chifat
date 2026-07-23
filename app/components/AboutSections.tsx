"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/app/lib/gsap";
import type { About } from "@/app/data/about";

export function AboutSections({ about }: { about: About }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const blocks = container.querySelectorAll("[data-about-block]");
      blocks.forEach((block) => {
        gsap.from(block, {
          opacity: 0,
          y: 24,
          duration: 0.5,
          ease: "power2.out",
          scrollTrigger: {
            trigger: block,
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
    <div ref={containerRef} className="flex flex-col gap-10">
      <p data-about-block className="text-lg leading-relaxed text-foreground">
        {about.intro}
      </p>

      {about.sections.map((section) => (
        <div key={section.heading} data-about-block>
          <h2 className="mb-2 font-mono text-sm text-accent">
            {section.heading}
          </h2>
          <p className="leading-relaxed text-foreground-muted">
            {section.body}
          </p>
        </div>
      ))}
    </div>
  );
}
