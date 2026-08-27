"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { adminApi, type AdminBlogPost } from "@/app/lib/adminApi";

type BlogFormValues = {
  title: string;
  excerpt: string;
  content: string;
  coverImage: string;
  tags: string;
  published: boolean;
};

function toFormValues(post?: AdminBlogPost): BlogFormValues {
  return {
    title: post?.title ?? "",
    excerpt: post?.excerpt ?? "",
    content: post?.content ?? "",
    coverImage: post?.coverImage ?? "",
    tags: post?.tags?.join(", ") ?? "",
    published: post?.published ?? false,
  };
}

function splitCommas(value: string): string[] {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

export function BlogPostForm({ post }: { post?: AdminBlogPost }) {
  const router = useRouter();
  const [values, setValues] = useState<BlogFormValues>(toFormValues(post));
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  function set<K extends keyof BlogFormValues>(key: K, value: BlogFormValues[K]) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSaving(true);

    const payload = {
      title: values.title,
      excerpt: values.excerpt,
      content: values.content,
      coverImage: values.coverImage || undefined,
      tags: splitCommas(values.tags),
      published: values.published,
    };

    try {
      if (post) {
        await adminApi.updateBlogPost(post._id, payload);
      } else {
        await adminApi.createBlogPost(payload);
      }
      router.push("/admin/blog");
    } catch {
      setError("Failed to save post. Check required fields.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Field label="Title">
        <input
          required
          value={values.title}
          onChange={(e) => set("title", e.target.value)}
          className={inputClass}
        />
      </Field>
      <Field label="Excerpt">
        <textarea
          required
          rows={2}
          value={values.excerpt}
          onChange={(e) => set("excerpt", e.target.value)}
          className={inputClass}
        />
      </Field>
      <Field label="Content (Markdown)">
        <textarea
          required
          rows={12}
          value={values.content}
          onChange={(e) => set("content", e.target.value)}
          className={`${inputClass} font-mono text-sm`}
        />
      </Field>
      <Field label="Cover image path (optional)">
        <input
          value={values.coverImage}
          onChange={(e) => set("coverImage", e.target.value)}
          className={inputClass}
        />
      </Field>
      <Field label="Tags (comma-separated)">
        <input
          value={values.tags}
          onChange={(e) => set("tags", e.target.value)}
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
        {saving ? "Saving..." : post ? "Save changes" : "Create post"}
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
