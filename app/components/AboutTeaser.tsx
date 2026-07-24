"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap, ScrollTrigger } from "@/app/lib/gsap";
import type { About } from "@/app/data/about";

export function AboutTeaser({ about }: { about: About }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(container.querySelectorAll("[data-anim]"), {
        opacity: 0,
        y: 24,
        duration: 0.5,
        ease: "power2.out",
        stagger: 0.1,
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
    <section
      ref={containerRef}
      className="mx-auto w-full max-w-5xl px-6 py-16"
    >
      <div data-anim className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-semibold tracking-tight">About</h2>
        <Link
          href="/about"
          className="text-sm text-accent transition-opacity hover:opacity-80"
        >
          Read more &rarr;
        </Link>
      </div>
      <p data-anim className="leading-relaxed text-foreground-muted">
        {about.intro}
      </p>
    </section>
  );
}
