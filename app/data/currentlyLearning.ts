export interface CurrentlyLearning {
  topics: string[];
  note?: string;
}

export const currentlyLearning: CurrentlyLearning = {
  topics: ["MARN Stack", "TypeScript", "FastAPI"],
  note: "Fullstack webapps",
};
