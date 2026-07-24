import { Hero } from "@/app/components/Hero";
import { AboutTeaser } from "@/app/components/AboutTeaser";
import { SkillsTeaser } from "@/app/components/SkillsTeaser";
import { ProjectsTeaser } from "@/app/components/ProjectsTeaser";
import { LanguagesChart } from "@/app/components/LanguagesChart";
import { CTABanner } from "@/app/components/CTABanner";
import { profile } from "@/app/data/profile";
import { about } from "@/app/data/about";
import { skillCategories } from "@/app/data/skills";
import { projects } from "@/app/data/projects";

export default function Home() {
  return (
    <>
      <Hero profile={profile} />
      <AboutTeaser about={about} />
      <SkillsTeaser categories={skillCategories} />
      <ProjectsTeaser projects={projects} />
      <LanguagesChart projects={projects} />
      <CTABanner />
    </>
  );
}
