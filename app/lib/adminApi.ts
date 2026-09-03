// All admin requests go through /api/proxy/* (Next.js server-side proxy)
// This avoids cross-origin cookie issues between frontend and Express backend
const PROXY = "/api/proxy";

export interface AdminProject {
  _id: string;
  slug: string;
  name: string;
  imageSrc: string;
  techStack: string[];
  description: string;
  liveUrl?: string;
  githubUrl?: string;
  challenges: string[];
  futureImprovements: string[];
  published: boolean;
}

export interface AdminBlogPost {
  _id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage?: string;
  tags: string[];
  published: boolean;
  publishedAt?: string;
}

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message);
  }
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const res = await fetch(`${PROXY}${path}`, {
    ...options,
    credentials: "same-origin",
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({ error: res.statusText }));
    throw new ApiError(body.error ?? "Request failed", res.status);
  }

  if (res.status === 204) return undefined as T;
  return res.json();
}

export const adminApi = {
  login: (email: string, password: string) =>
    request<{ email: string }>("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),
  logout: () => request<void>("/api/auth/logout", { method: "POST" }),
  me: () => request<{ email: string }>("/api/auth/me"),

  listProjects: () => request<AdminProject[]>("/api/projects/admin/all"),
  createProject: (data: Partial<AdminProject>) =>
    request<AdminProject>("/api/projects", { method: "POST", body: JSON.stringify(data) }),
  updateProject: (id: string, data: Partial<AdminProject>) =>
    request<AdminProject>(`/api/projects/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  deleteProject: (id: string) => request<void>(`/api/projects/${id}`, { method: "DELETE" }),

  listBlogPosts: () => request<AdminBlogPost[]>("/api/blog/admin/all"),
  createBlogPost: (data: Partial<AdminBlogPost>) =>
    request<AdminBlogPost>("/api/blog", { method: "POST", body: JSON.stringify(data) }),
  updateBlogPost: (id: string, data: Partial<AdminBlogPost>) =>
    request<AdminBlogPost>(`/api/blog/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  deleteBlogPost: (id: string) => request<void>(`/api/blog/${id}`, { method: "DELETE" }),
};
