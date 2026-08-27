"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { adminApi, type AdminBlogPost, type AdminProject } from "@/app/lib/adminApi";

export default function AdminDashboardPage() {
  const [projects, setProjects] = useState<AdminProject[]>([]);
  const [posts, setPosts] = useState<AdminBlogPost[]>([]);
  const [adminEmail, setAdminEmail] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([adminApi.me(), adminApi.listProjects(), adminApi.listBlogPosts()])
      .then(([admin, projectData, postData]) => {
        setAdminEmail(admin.email);
        setProjects(projectData);
        setPosts(postData);
      })
      .catch(() => setError("Failed to load dashboard data."))
      .finally(() => setLoading(false));
  }, []);

  const stats = useMemo(
    () => [
      {
        label: "Projects",
        value: projects.length,
        detail: `${projects.filter((project) => project.published).length} published`,
      },
      {
        label: "Blog posts",
        value: posts.length,
        detail: `${posts.filter((post) => post.published).length} published`,
      },
      {
        label: "Drafts",
        value:
          projects.filter((project) => !project.published).length +
          posts.filter((post) => !post.published).length,
        detail: "waiting to publish",
      },
    ],
    [posts, projects],
  );

  const recentPosts = posts.slice(0, 3);
  const recentProjects = projects.slice(0, 3);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 font-mono text-sm text-accent">active admin</p>
          <h1 className="text-2xl font-semibold text-foreground">Dashboard</h1>
          <p className="mt-2 text-sm text-foreground-muted">
            {adminEmail ? `Signed in as ${adminEmail}` : "Managing portfolio content"}
          </p>
        </div>
        <div className="flex gap-2">
          <Link
            href="/admin/projects/new"
            className="rounded-lg border border-border px-3 py-2 text-sm text-foreground-muted hover:border-accent hover:text-accent"
          >
            New project
          </Link>
          <Link
            href="/admin/blog/new"
            className="rounded-lg bg-accent px-3 py-2 text-sm font-medium text-accent-foreground hover:opacity-90"
          >
            New post
          </Link>
        </div>
      </div>

      {error && <p className="text-sm text-red-500">{error}</p>}

      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map((item) => (
          <div key={item.label} className="rounded-lg border border-border bg-surface p-5">
            <p className="text-sm text-foreground-muted">{item.label}</p>
            <p className="mt-3 text-3xl font-semibold text-foreground">
              {loading ? "-" : item.value}
            </p>
            <p className="mt-1 text-sm text-foreground-muted">{item.detail}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Link
          href="/admin/projects"
          className="rounded-lg border border-border bg-surface p-6 hover:border-accent"
        >
          <p className="text-lg text-foreground">Projects</p>
          <p className="mt-1 text-sm text-foreground-muted">
            Create, edit, publish/unpublish, and delete portfolio projects.
          </p>
        </Link>
        <Link
          href="/admin/blog"
          className="rounded-lg border border-border bg-surface p-6 hover:border-accent"
        >
          <p className="text-lg text-foreground">Blog</p>
          <p className="mt-1 text-sm text-foreground-muted">
            Write, edit, publish/unpublish, and delete blog posts.
          </p>
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <RecentList title="Recent projects" empty="No projects yet.">
          {recentProjects.map((project) => (
            <RecentItem
              key={project._id}
              title={project.name}
              href={`/admin/projects/${project._id}`}
              status={project.published ? "Published" : "Draft"}
            />
          ))}
        </RecentList>

        <RecentList title="Recent posts" empty="No posts yet.">
          {recentPosts.map((post) => (
            <RecentItem
              key={post._id}
              title={post.title}
              href={`/admin/blog/${post._id}`}
              status={post.published ? "Published" : "Draft"}
            />
          ))}
        </RecentList>
      </div>
    </div>
  );
}

function RecentList({
  title,
  empty,
  children,
}: {
  title: string;
  empty: string;
  children: React.ReactNode;
}) {
  const hasChildren = Array.isArray(children) ? children.length > 0 : Boolean(children);

  return (
    <section className="rounded-lg border border-border bg-surface p-5">
      <h2 className="text-lg font-semibold text-foreground">{title}</h2>
      <div className="mt-4 flex flex-col divide-y divide-border">
        {hasChildren ? children : <p className="py-3 text-sm text-foreground-muted">{empty}</p>}
      </div>
    </section>
  );
}

function RecentItem({
  title,
  href,
  status,
}: {
  title: string;
  href: string;
  status: string;
}) {
  return (
    <Link href={href} className="flex items-center justify-between gap-4 py-3">
      <span className="text-sm text-foreground hover:text-accent">{title}</span>
      <span className="shrink-0 rounded-full border border-border px-2 py-0.5 text-xs text-foreground-muted">
        {status}
      </span>
    </Link>
  );
}
