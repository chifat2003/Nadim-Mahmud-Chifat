import { experience } from "@/app/data/experience";
import { notFound } from "next/navigation";

export default function ExperiencePage() {
  // Omitted from the nav entirely when unused; guard the route the same way.
  if (experience.length === 0) {
    notFound();
  }

  return (
    <section className="mx-auto w-full max-w-3xl flex-1 px-6 py-24">
      <h1 className="font-mono text-sm text-foreground-muted">
        Experience content lands in Milestone 4
      </h1>
    </section>
  );
}
