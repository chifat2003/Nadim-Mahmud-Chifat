import { EducationSection } from "@/app/components/EducationSection";
import { education } from "@/app/data/education";

export default function EducationPage() {
  return (
    <section className="mx-auto w-full max-w-3xl flex-1 px-6 py-24">
      <h1 className="mb-10 text-2xl font-semibold tracking-tight">
        Education
      </h1>
      <EducationSection entries={education} />
    </section>
  );
}
