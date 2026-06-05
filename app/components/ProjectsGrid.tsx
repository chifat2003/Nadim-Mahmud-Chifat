"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { gsap } from "@/app/lib/gsap";
import { getSkillIcon } from "@/app/lib/skillIcons";
import type { Project } from "@/app/data/projects";

export function ProjectsGrid({ projects }: { projects: Project[] }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const cards = container.querySelectorAll("[data-project-card]");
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
    }, container);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <div ref={containerRef} className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => {
        const PrimaryIcon = getSkillIcon(project.techStack[0]);

        return (
          <div
            key={project.slug}
            data-project-card
            className="flex flex-col overflow-hidden rounded-2xl border border-border bg-surface"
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
                    className="h-12 w-12 text-foreground-muted"
                  />
                )}
              </div>
            )}

            <div className="flex flex-1 flex-col gap-3 p-6">
              <h2 className="text-lg font-semibold">{project.name}</h2>

              <div className="flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-border px-2 py-0.5 text-xs text-foreground-muted"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <p className="flex-1 text-sm text-foreground-muted">
                {project.description}
              </p>

              <Link
                href={`/projects/${project.slug}`}
                className="mt-2 self-start rounded-full bg-accent px-4 py-1.5 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
              >
                View More
              </Link>
            </div>
          </div>
        );
      })}
    </div>
  );
}
