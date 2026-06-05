import { notFound } from "next/navigation";
import { ProjectDetail } from "@/app/components/ProjectDetail";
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
      <ProjectDetail project={project} />
    </section>
  );
}
