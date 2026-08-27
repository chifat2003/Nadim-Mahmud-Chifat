const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

export interface BlogPost {
  _id: string;
  slug: string;
  title: string;
  excerpt: string;
  content?: string;
  coverImage?: string;
  tags: string[];
  publishedAt?: string;
  createdAt?: string;
  updatedAt?: string;
}

async function publicRequest<T>(path: string): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch ${path}`);
  }

  return res.json();
}

export function getBlogPosts() {
  return publicRequest<BlogPost[]>("/api/blog");
}

export function getBlogPost(slug: string) {
  return publicRequest<BlogPost>(`/api/blog/${slug}`);
}
