import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogPostBody } from "@/app/components/BlogPostBody";
import { getBlogPost } from "@/app/lib/blogApi";

type Props = {
  params: Promise<{ slug: string }>;
};

function formatDate(value?: string) {
  if (!value) return null;
  return new Intl.DateTimeFormat("en", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(value));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPost(slug).catch(() => null);

  if (!post) {
    return {
      title: "Blog Post — Nadim Mahmud Chifat",
    };
  }

  return {
    title: `${post.title} — Nadim Mahmud Chifat`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getBlogPost(slug).catch(() => null);

  if (!post?.content) {
    notFound();
  }

  const date = formatDate(post.publishedAt ?? post.createdAt);

  return (
    <article className="mx-auto w-full max-w-3xl flex-1 px-6 py-24">
      <Link href="/blog" className="text-sm font-medium text-accent hover:opacity-80">
        Back to blog
      </Link>

      <header className="mt-8 border-b border-border pb-8">
        <div className="flex flex-wrap items-center gap-3 text-sm text-foreground-muted">
          {date && <time dateTime={post.publishedAt ?? post.createdAt}>{date}</time>}
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-border px-2 py-0.5 text-xs"
            >
              {tag}
            </span>
          ))}
        </div>

        <h1 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
          {post.title}
        </h1>
        <p className="mt-5 text-lg leading-8 text-foreground-muted">{post.excerpt}</p>
      </header>

      <div className="mt-10">
        <BlogPostBody content={post.content} />
      </div>
    </article>
  );
}
