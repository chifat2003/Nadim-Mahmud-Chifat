export interface EducationEntry {
  institution: string;
  degree: string;
  duration: string;
  result?: string;
  notes?: string;
}

// Filled during Milestone 3 (About + Skills + Education).
export const education: EducationEntry[] = [];
