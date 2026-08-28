import { GithubActivity } from "@/app/components/GithubActivity";
import { getGithubStats, getGithubContributions } from "@/app/lib/github";

const GITHUB_USERNAME = "chifat2003";

export async function GithubActivityServer() {
  const [githubStats, githubContributions] = await Promise.all([
    getGithubStats(GITHUB_USERNAME),
    getGithubContributions(GITHUB_USERNAME),
  ]);

  if (!githubStats) return null;

  return (
    <GithubActivity stats={githubStats} contributions={githubContributions} />
  );
}
