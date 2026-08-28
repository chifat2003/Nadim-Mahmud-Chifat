"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { gsap, ScrollTrigger } from "@/app/lib/gsap";
import { getSkillIcon } from "@/app/lib/skillIcons";
import type { Project } from "@/app/data/projects";

export function ProjectsTeaser({ projects }: { projects: Project[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const featured = projects.slice(0, 3);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion) return;

    // Small delay to ensure DOM is fully ready after hydration
    const timeoutId = setTimeout(() => {
      const ctx = gsap.context(() => {
        const cards = container.querySelectorAll("[data-project-teaser-card]");
        
        if (cards.length === 0) return;

        gsap.from(cards, {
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

        // Refresh ScrollTrigger after setup to recalculate positions
        ScrollTrigger.refresh();
      }, container);

      // Store cleanup function in ref for proper cleanup
      return () => {
        ctx.revert();
      };
    }, 100);

    return () => {
      clearTimeout(timeoutId);
    };
  }, [featured]);

  return (
    <section className="mx-auto w-full max-w-5xl px-6 py-16">
      <div className="mb-8 flex items-center justify-between">
        <h2 className="text-xl font-semibold tracking-tight">
          Featured Projects
        </h2>
        <Link
          href="/projects"
          className="text-sm text-accent transition-opacity hover:opacity-80"
        >
          View all &rarr;
        </Link>
      </div>

      <div
        ref={containerRef}
        className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
      >
        {featured.map((project) => {
          const PrimaryIcon = getSkillIcon(project.techStack[0]);

          return (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              data-project-teaser-card
              className="flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-opacity hover:opacity-90"
            >
              {project.imageSrc ? (
                <div className="relative aspect-video w-full">
                  <Image
                    src={project.imageSrc}
                    alt={project.name}
                    fill
                    className="object-cover"
                  />
                </div>
              ) : (
                <div className="flex aspect-video w-full items-center justify-center bg-background">
                  {PrimaryIcon && (
                    <PrimaryIcon
                      aria-hidden="true"
                      className="h-10 w-10 text-foreground-muted"
                    />
                  )}
                </div>
              )}

              <div className="flex flex-1 flex-col gap-2 p-5">
                <h3 className="font-semibold">{project.name}</h3>
                <p className="line-clamp-2 text-sm text-foreground-muted">
                  {project.description}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
