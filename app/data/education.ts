export interface EducationEntry {
  institution: string;
  degree: string;
  duration: string;
  result?: string;
  notes?: string;
}

export const education: EducationEntry[] = [
  {
    institution: "Programming Hero",
    degree: "Web Development",
    duration: "January 2026 – August 2026",
  },
  {
    institution: "National University",
    degree: "BSc in Chemistry",
    duration: "2023–2027",
  },
];
