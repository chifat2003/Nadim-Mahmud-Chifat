import { BlogPostForm } from "../BlogPostForm";

export default function NewBlogPostPage() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold text-foreground">New post</h1>
      <BlogPostForm />
    </div>
  );
}
