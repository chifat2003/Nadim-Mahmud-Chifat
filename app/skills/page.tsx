import { SkillsSection } from "@/app/components/SkillsSection";
import { skillCategories } from "@/app/data/skills";

export default function SkillsPage() {
  return (
    <section className="mx-auto w-full max-w-3xl flex-1 px-6 py-24">
      <h1 className="mb-10 text-2xl font-semibold tracking-tight">Skills</h1>
      <SkillsSection categories={skillCategories} />
    </section>
  );
}
