import { Hero } from "@/app/components/Hero";
import { AboutTeaser } from "@/app/components/AboutTeaser";
import { SkillsTeaser } from "@/app/components/SkillsTeaser";
import { ProjectsTeaser } from "@/app/components/ProjectsTeaser";
import { LanguagesChart } from "@/app/components/LanguagesChart";
import { GithubActivity } from "@/app/components/GithubActivity";
import { CurrentlyLearning } from "@/app/components/CurrentlyLearning";
import { TerminalSection } from "@/app/components/TerminalSection";
import { CTABanner } from "@/app/components/CTABanner";
import { profile } from "@/app/data/profile";
import { about } from "@/app/data/about";
import { skillCategories, softSkills } from "@/app/data/skills";
import { projects } from "@/app/data/projects";
import { experience } from "@/app/data/experience";
import { education } from "@/app/data/education";
import { contact } from "@/app/data/contact";
import { currentlyLearning } from "@/app/data/currentlyLearning";
import { getGithubStats, getGithubContributions } from "@/app/lib/github";

const GITHUB_USERNAME = "chifat2003";

export default async function Home() {
  const [githubStats, githubContributions] = await Promise.all([
    getGithubStats(GITHUB_USERNAME),
    getGithubContributions(GITHUB_USERNAME),
  ]);

  const heroStats = {
    publicRepos: githubStats?.publicRepos ?? null,
    skillsCount: skillCategories.flatMap((c) => c.skills).length,
    experienceDuration: experience[0]?.duration ?? null,
  };

  return (
    <>
      <Hero profile={profile} stats={heroStats} languages={softSkills} />
      <AboutTeaser about={about} />
      <SkillsTeaser categories={skillCategories} />
      <ProjectsTeaser projects={projects} />
      <LanguagesChart projects={projects} />
      {githubStats && (
        <GithubActivity stats={githubStats} contributions={githubContributions} />
      )}
      <CurrentlyLearning data={currentlyLearning} />
      <TerminalSection
        profile={profile}
        about={about}
        skillCategories={skillCategories}
        projects={projects}
        contact={contact}
        experience={experience}
        education={education}
      />
      <CTABanner />
    </>
  );
}
