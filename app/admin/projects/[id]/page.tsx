"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { adminApi, type AdminProject } from "@/app/lib/adminApi";
import { ProjectForm } from "../ProjectForm";

export default function EditProjectPage() {
  const params = useParams<{ id: string }>();
  const [project, setProject] = useState<AdminProject | null | undefined>(undefined);

  useEffect(() => {
    adminApi
      .listProjects()
      .then((projects) => setProject(projects.find((p) => p._id === params.id) ?? null));
  }, [params.id]);

  if (project === undefined) {
    return <p className="text-foreground-muted">Loading...</p>;
  }

  if (project === null) {
    return <p className="text-foreground-muted">Project not found.</p>;
  }

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold text-foreground">Edit project</h1>
      <ProjectForm project={project} />
    </div>
  );
}
