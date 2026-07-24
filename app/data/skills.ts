export interface Skill {
  name: string;
  level: number;
}

export interface SkillCategory {
  name: string;
  skills: Skill[];
}

export interface Language {
  flag: string;
  name: string;
  proficiency: string;
  note?: string;
}

export const skillCategories: SkillCategory[] = [
  {
    name: "Frontend",
    skills: [
      { name: "Next.js", level: 85 },
      { name: "React.js", level: 75 },
      { name: "JavaScript", level: 70 },
      { name: "HTML", level: 90 },
      { name: "CSS", level: 90 },
    ],
  },
  {
    name: "Backend",
    skills: [
      { name: "Express.js", level: 80 },
      { name: "Node.js", level: 80 },
      { name: "MongoDB", level: 85 },
    ],
  },
  {
    name: "Tools / Other",
    skills: [
      { name: "Git", level: 80 },
      { name: "GitHub", level: 95 },
      { name: "VS Code", level: 95 },
      { name: "Postman", level: 90 },
      { name: "Tailwind CSS", level: 95 },
      { name: "npm", level: 90 },
      { name: "Vercel", level: 90 },
    ],
  },
];

export const softSkills: Language[] = [
  {
    flag: "🇬🇧",
    name: "English",
    proficiency: "Professional Working Proficiency",
    note: "Estimated IELTS mock score: 6.5–7.0",
  },
  {
    flag: "🇮🇳",
    name: "Hindi",
    proficiency: "Conversational",
  },
  {
    flag: "🇧🇩",
    name: "Bengali",
    proficiency: "Native",
  },
];
