import Link from "next/link";
import type { Metadata } from "next";
import { getBlogPosts } from "@/app/lib/blogApi";

export const metadata: Metadata = {
  title: "Blog — Nadim Mahmud Chifat",
  description: "Articles and notes by Nadim Mahmud Chifat.",
};

function formatDate(value?: string) {
  if (!value) return "Recently";
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(value));
}

export default async function BlogPage() {
  const posts = await getBlogPosts().catch(() => []);

  return (
    <section className="mx-auto w-full max-w-5xl flex-1 px-6 py-24">
      <div className="mb-10 max-w-2xl">
        <p className="mb-3 font-mono text-sm text-accent">notes and articles</p>
        <h1 className="text-3xl font-semibold tracking-tight">Blog</h1>
        <p className="mt-4 leading-7 text-foreground-muted">
          Practical writeups on fullstack development, projects, tools, and the
          things I am learning along the way.
        </p>
      </div>

      {posts.length > 0 ? (
        <div className="grid gap-5">
          {posts.map((post) => (
            <article
              key={post._id}
              className="rounded-lg border border-border bg-surface p-6 transition-colors hover:border-accent/70"
            >
              <div className="flex flex-wrap items-center gap-3 text-sm text-foreground-muted">
                <time dateTime={post.publishedAt ?? post.createdAt}>
                  {formatDate(post.publishedAt ?? post.createdAt)}
                </time>
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-border px-2 py-0.5 text-xs"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <h2 className="mt-4 text-xl font-semibold text-foreground">
                <Link href={`/blog/${post.slug}`} className="hover:text-accent">
                  {post.title}
                </Link>
              </h2>
              <p className="mt-3 max-w-3xl leading-7 text-foreground-muted">
                {post.excerpt}
              </p>
              <Link
                href={`/blog/${post.slug}`}
                className="mt-5 inline-flex text-sm font-medium text-accent hover:opacity-80"
              >
                Read article
              </Link>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-lg border border-border bg-surface p-8">
          <h2 className="text-lg font-semibold">No published posts yet</h2>
          <p className="mt-2 max-w-2xl leading-7 text-foreground-muted">
            Published blog posts from the admin panel will appear here
            automatically.
          </p>
        </div>
      )}
    </section>
  );
}
