"use client";

import Link from "next/link";
import Image from "next/image";
// import { getSkillIcon } from "@/app/lib/skillIcons";
import type { Project } from "@/app/data/projects";

export function ProjectsTeaser({ projects }: { projects: Project[] }) {
  const featured = projects.slice(0, 3);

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

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map((project) => {
          // const PrimaryIcon = getSkillIcon(project.techStack[0]);

          return (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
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
                  {/* {PrimaryIcon && (
                    <PrimaryIcon
                      aria-hidden="true"
                      className="h-10 w-10 text-foreground-muted"
                    />
                  )} */}
                </div>
              )}

              <div className="flex flex-1 flex-col gap-2 p-5">
                <h3 className="font-semibold">{project.name}</h3>
                <p className="line-clamp-2 text-sm text-foreground-muted">
                  {project.description}
                </p>
                {/* <div className="mt-auto flex flex-wrap gap-1 pt-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-background px-2 py-0.5 text-xs text-foreground-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div> */}
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
