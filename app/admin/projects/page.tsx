"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { adminApi, type AdminProject } from "@/app/lib/adminApi";

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<AdminProject[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  function load() {
    adminApi
      .listProjects()
      .then(setProjects)
      .catch(() => setError("Failed to load projects."));
  }

  useEffect(load, []);

  async function togglePublished(project: AdminProject) {
    await adminApi.updateProject(project._id, { published: !project.published });
    load();
  }

  async function remove(project: AdminProject) {
    if (!confirm(`Delete "${project.name}"? This can't be undone.`)) return;
    await adminApi.deleteProject(project._id);
    load();
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-foreground">Projects</h1>
        <Link
          href="/admin/projects/new"
          className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-accent-foreground hover:opacity-90"
        >
          New project
        </Link>
      </div>

      {error && <p className="text-sm text-red-500">{error}</p>}
      {!projects && !error && <p className="text-foreground-muted">Loading...</p>}

      <div className="flex flex-col gap-3">
        {projects?.map((project) => (
          <div
            key={project._id}
            className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-surface p-4"
          >
            <div>
              <p className="text-foreground">
                {project.name}{" "}
                <span
                  className={
                    project.published ? "text-xs text-accent" : "text-xs text-foreground-muted"
                  }
                >
                  {project.published ? "Published" : "Draft"}
                </span>
              </p>
              <p className="text-sm text-foreground-muted">{project.slug}</p>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <button onClick={() => togglePublished(project)} className="text-foreground hover:text-accent">
                {project.published ? "Unpublish" : "Publish"}
              </button>
              <Link href={`/admin/projects/${project._id}`} className="text-foreground hover:text-accent">
                Edit
              </Link>
              <button onClick={() => remove(project)} className="text-red-500 hover:text-red-400">
                Delete
              </button>
            </div>
          </div>
        ))}
        {projects?.length === 0 && (
          <p className="text-foreground-muted">No projects yet.</p>
        )}
      </div>
    </div>
  );
}
