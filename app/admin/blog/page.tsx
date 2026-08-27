"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { adminApi, type AdminBlogPost } from "@/app/lib/adminApi";

export default function AdminBlogPage() {
  const [posts, setPosts] = useState<AdminBlogPost[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  function load() {
    adminApi
      .listBlogPosts()
      .then(setPosts)
      .catch(() => setError("Failed to load posts."));
  }

  useEffect(load, []);

  async function togglePublished(post: AdminBlogPost) {
    await adminApi.updateBlogPost(post._id, { published: !post.published });
    load();
  }

  async function remove(post: AdminBlogPost) {
    if (!confirm(`Delete "${post.title}"? This can't be undone.`)) return;
    await adminApi.deleteBlogPost(post._id);
    load();
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-foreground">Blog</h1>
        <Link
          href="/admin/blog/new"
          className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-accent-foreground hover:opacity-90"
        >
          New post
        </Link>
      </div>

      {error && <p className="text-sm text-red-500">{error}</p>}
      {!posts && !error && <p className="text-foreground-muted">Loading...</p>}

      <div className="flex flex-col gap-3">
        {posts?.map((post) => (
          <div
            key={post._id}
            className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-surface p-4"
          >
            <div>
              <p className="text-foreground">
                {post.title}{" "}
                <span
                  className={post.published ? "text-xs text-accent" : "text-xs text-foreground-muted"}
                >
                  {post.published ? "Published" : "Draft"}
                </span>
              </p>
              <p className="text-sm text-foreground-muted">{post.slug}</p>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <button onClick={() => togglePublished(post)} className="text-foreground hover:text-accent">
                {post.published ? "Unpublish" : "Publish"}
              </button>
              <Link href={`/admin/blog/${post._id}`} className="text-foreground hover:text-accent">
                Edit
              </Link>
              <button onClick={() => remove(post)} className="text-red-500 hover:text-red-400">
                Delete
              </button>
            </div>
          </div>
        ))}
        {posts?.length === 0 && <p className="text-foreground-muted">No posts yet.</p>}
      </div>
    </div>
  );
}
