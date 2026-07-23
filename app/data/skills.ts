export interface SkillCategory {
  name: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    name: "Frontend",
    skills: ["Next.js", "React.js", "JavaScript", "HTML", "CSS"],
  },
  {
    name: "Backend",
    skills: ["Express.js", "Node.js", "MongoDB"],
  },
  {
    name: "Tools / Other",
    skills: ["Git", "GitHub", "VS Code", "Postman", "Tailwind CSS", "npm", "Vercel"],
  },
];
