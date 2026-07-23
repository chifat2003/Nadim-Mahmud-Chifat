export interface EducationEntry {
  institution: string;
  degree: string;
  duration: string;
  result?: string;
  notes?: string;
}

export const education: EducationEntry[] = [
  {
    institution: "National University",
    degree: "BSc in Chemistry",
    duration: "2023–2027",
  },
];
