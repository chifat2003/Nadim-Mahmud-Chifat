import { ProjectsGrid } from "@/app/components/ProjectsGrid";
import { projects } from "@/app/data/projects";

export default function ProjectsPage() {
  return (
    <section className="mx-auto w-full max-w-5xl flex-1 px-6 py-24">
      <h1 className="mb-10 text-2xl font-semibold tracking-tight">
        Projects
      </h1>
      <ProjectsGrid projects={projects} />
    </section>
  );
}
