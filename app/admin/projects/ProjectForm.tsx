"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { adminApi, type AdminProject } from "@/app/lib/adminApi";

type ProjectFormValues = {
  name: string;
  imageSrc: string;
  techStack: string;
  description: string;
  liveUrl: string;
  githubUrl: string;
  challenges: string;
  futureImprovements: string;
  published: boolean;
};

function toFormValues(project?: AdminProject): ProjectFormValues {
  return {
    name: project?.name ?? "",
    imageSrc: project?.imageSrc ?? "",
    techStack: project?.techStack?.join(", ") ?? "",
    description: project?.description ?? "",
    liveUrl: project?.liveUrl ?? "",
    githubUrl: project?.githubUrl ?? "",
    challenges: project?.challenges?.join("\n") ?? "",
    futureImprovements: project?.futureImprovements?.join("\n") ?? "",
    published: project?.published ?? true,
  };
}

function splitLines(value: string): string[] {
  return value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

function splitCommas(value: string): string[] {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

export function ProjectForm({ project }: { project?: AdminProject }) {
  const router = useRouter();
  const [values, setValues] = useState<ProjectFormValues>(toFormValues(project));
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  function set<K extends keyof ProjectFormValues>(key: K, value: ProjectFormValues[K]) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSaving(true);

    const payload = {
      name: values.name,
      imageSrc: values.imageSrc,
      description: values.description,
      liveUrl: values.liveUrl || undefined,
      githubUrl: values.githubUrl || undefined,
      techStack: splitCommas(values.techStack),
      challenges: splitLines(values.challenges),
      futureImprovements: splitLines(values.futureImprovements),
      published: values.published,
    };

    try {
      if (project) {
        await adminApi.updateProject(project._id, payload);
      } else {
        await adminApi.createProject(payload);
      }
      router.push("/admin/projects");
    } catch {
      setError("Failed to save project. Check required fields.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Field label="Name">
        <input
          required
          value={values.name}
          onChange={(e) => set("name", e.target.value)}
          className={inputClass}
        />
      </Field>
      <Field label="Image path (e.g. /elevora.png)">
        <input
          required
          value={values.imageSrc}
          onChange={(e) => set("imageSrc", e.target.value)}
          className={inputClass}
        />
      </Field>
      <Field label="Tech stack (comma-separated)">
        <input
          value={values.techStack}
          onChange={(e) => set("techStack", e.target.value)}
          className={inputClass}
        />
      </Field>
      <Field label="Description">
        <textarea
          required
          rows={4}
          value={values.description}
          onChange={(e) => set("description", e.target.value)}
          className={inputClass}
        />
      </Field>
      <Field label="Live URL">
        <input
          value={values.liveUrl}
          onChange={(e) => set("liveUrl", e.target.value)}
          className={inputClass}
        />
      </Field>
      <Field label="GitHub URL">
        <input
          value={values.githubUrl}
          onChange={(e) => set("githubUrl", e.target.value)}
          className={inputClass}
        />
      </Field>
      <Field label="Challenges (one per line)">
        <textarea
          rows={3}
          value={values.challenges}
          onChange={(e) => set("challenges", e.target.value)}
          className={inputClass}
        />
      </Field>
      <Field label="Future improvements (one per line)">
        <textarea
          rows={3}
          value={values.futureImprovements}
          onChange={(e) => set("futureImprovements", e.target.value)}
          className={inputClass}
        />
      </Field>
      <label className="flex items-center gap-2 text-sm text-foreground-muted">
        <input
          type="checkbox"
          checked={values.published}
          onChange={(e) => set("published", e.target.checked)}
        />
        Published
      </label>

      {error && <p className="text-sm text-red-500">{error}</p>}

      <button
        type="submit"
        disabled={saving}
        className="mt-2 self-start rounded-lg bg-accent px-4 py-2 font-medium text-accent-foreground hover:opacity-90 disabled:opacity-50"
      >
        {saving ? "Saving..." : project ? "Save changes" : "Create project"}
      </button>
    </form>
  );
}

const inputClass =
  "rounded-lg border border-border bg-surface px-3 py-2 text-foreground outline-none focus:border-accent";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm text-foreground-muted">{label}</label>
      {children}
    </div>
  );
}
