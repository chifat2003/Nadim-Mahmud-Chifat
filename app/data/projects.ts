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

// Filled during Milestone 4 (Experience + Projects). Minimum 3 real projects.
export const projects: Project[] = [];
