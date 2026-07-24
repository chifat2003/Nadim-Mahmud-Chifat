"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { getSkillIcon } from "@/app/lib/skillIcons";
import type { Project } from "@/app/data/projects";

export function ProjectDetail({ project }: { project: Project }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="flex flex-col gap-8"
    >
      {project.imageSrc && (
        <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-border">
          <Image
            src={project.imageSrc}
            alt={project.name}
            fill
            className="object-cover"
            priority
          />
        </div>
      )}

      <div>
        <h1 className="text-2xl font-semibold tracking-tight">
          {project.name}
        </h1>
        <div className="mt-3 flex flex-wrap gap-2">
          {project.techStack.map((tech) => {
            const Icon = getSkillIcon(tech);
            return (
              <span
                key={tech}
                className="flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 text-sm text-foreground"
              >
                {Icon && <Icon aria-hidden="true" className="h-4 w-4" />}
                {tech}
              </span>
            );
          })}
        </div>
      </div>

      <p className="leading-relaxed text-foreground-muted">
        {project.description}
      </p>

      {(project.liveUrl || project.githubUrl) && (
        <div className="flex flex-wrap gap-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-accent px-5 py-2 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
            >
              Live Site
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-border px-5 py-2 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              GitHub
            </a>
          )}
        </div>
      )}

      {project.challenges && (
        <div>
          <h2 className="mb-2 font-mono text-sm text-accent">
            Challenges Faced
          </h2>
          <p className="leading-relaxed text-foreground-muted">
            {project.challenges}
          </p>
        </div>
      )}

      {project.futureImprovements && (
        <div>
          <h2 className="mb-2 font-mono text-sm text-accent">
            Future Improvements
          </h2>
          <p className="leading-relaxed text-foreground-muted">
            {project.futureImprovements}
          </p>
        </div>
      )}
    </motion.div>
  );
}
