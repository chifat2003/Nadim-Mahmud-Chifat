import { SkillsSection } from "@/app/components/SkillsSection";
import { SoftSkills } from "@/app/components/SoftSkills";
import { skillCategories, softSkills } from "@/app/data/skills";

export default function SkillsPage() {
  return (
    <section className="mx-auto w-full max-w-5xl flex-1 px-6 py-24">
      <h1 className="mb-10 text-2xl font-semibold tracking-tight">Skills</h1>
      <div className="grid gap-12 lg:grid-cols-2">
        <div>
          <h2 className="mb-6 font-mono text-sm text-foreground-muted">
            Technical Skills
          </h2>
          <SkillsSection categories={skillCategories} />
        </div>
        <div>
          <h2 className="mb-6 font-mono text-sm text-foreground-muted">
            Soft Skills
          </h2>
          <SoftSkills languages={softSkills} />
        </div>
      </div>
    </section>
  );
}
