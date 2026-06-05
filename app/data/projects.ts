export interface Project {
  slug: string;
  name: string;
  imageSrc: string;
  techStack: string[];
  description: string;
  liveUrl?: string;
  githubUrl?: string;
  challenges?: string;
  futureImprovements?: string;
}

// DEMO DATA — placeholder projects requested by the user, pending real
// Milestone 5 project details in DATA_NEEDED.md. Feeds the home page
// tech-stack chart, the /projects grid, and /projects/[slug] detail pages.
// Replace every entry with real project data before shipping.
export const projects: Project[] = [
  {
    slug: "portfolio-website",
    name: "Portfolio Website",
    imageSrc: "",
    techStack: ["Next.js", "React.js", "TypeScript", "Tailwind CSS"],
    description: "Demo placeholder project entry.",
  },
  {
    slug: "ecommerce-storefront",
    name: "E-commerce Storefront",
    imageSrc: "",
    techStack: ["Shopify", "Liquid", "JavaScript", "CSS"],
    description: "Demo placeholder project entry.",
  },
  {
    slug: "task-manager-app",
    name: "Task Manager App",
    imageSrc: "",
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB"],
    description: "Demo placeholder project entry.",
  },
];
