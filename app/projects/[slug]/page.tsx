import { notFound } from "next/navigation";
import { projects } from "@/app/data/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <section className="mx-auto w-full max-w-3xl flex-1 px-6 py-24">
      <h1 className="font-mono text-sm text-foreground-muted">
        Project detail template lands in Milestone 4
      </h1>
    </section>
  );
}
