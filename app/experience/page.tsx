import { notFound } from "next/navigation";
import { ExperienceSection } from "@/app/components/ExperienceSection";
import { experience } from "@/app/data/experience";

export default function ExperiencePage() {
  // Omitted from the nav entirely when unused; guard the route the same way.
  if (experience.length === 0) {
    notFound();
  }

  return (
    <section className="mx-auto w-full max-w-3xl flex-1 px-6 py-24">
      <h1 className="mb-10 text-2xl font-semibold tracking-tight">
        Experience
      </h1>
      <ExperienceSection entries={experience} />
    </section>
  );
}
