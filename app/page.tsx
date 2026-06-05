import { Hero } from "@/app/components/Hero";
import { SkillsTeaser } from "@/app/components/SkillsTeaser";
import { LanguagesChart } from "@/app/components/LanguagesChart";
import { profile } from "@/app/data/profile";
import { skillCategories } from "@/app/data/skills";
import { projects } from "@/app/data/projects";

export default function Home() {
  return (
    <>
      <Hero profile={profile} />
      <SkillsTeaser categories={skillCategories} />
      <LanguagesChart projects={projects} />
    </>
  );
}
