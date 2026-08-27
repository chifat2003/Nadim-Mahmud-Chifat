"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { adminApi, type AdminBlogPost } from "@/app/lib/adminApi";
import { BlogPostForm } from "../BlogPostForm";

export default function EditBlogPostPage() {
  const params = useParams<{ id: string }>();
  const [post, setPost] = useState<AdminBlogPost | null | undefined>(undefined);

  useEffect(() => {
    adminApi
      .listBlogPosts()
      .then((posts) => setPost(posts.find((p) => p._id === params.id) ?? null));
  }, [params.id]);

  if (post === undefined) {
    return <p className="text-foreground-muted">Loading...</p>;
  }

  if (post === null) {
    return <p className="text-foreground-muted">Post not found.</p>;
  }

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold text-foreground">Edit post</h1>
      <BlogPostForm post={post} />
    </div>
  );
}
