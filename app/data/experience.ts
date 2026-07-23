export interface ExperienceEntry {
  company: string;
  role: string;
  duration: string;
  highlights: string[];
}

// Filled during Milestone 4, only if applicable. Leave empty to omit the
// /experience nav item and page content entirely.
export const experience: ExperienceEntry[] = [];
