export interface GithubStats {
  username: string;
  profileUrl: string;
  avatarUrl: string;
  publicRepos: number;
  followers: number;
  totalStars: number;
}

export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface GithubContributions {
  totalLastYear: number;
  days: ContributionDay[];
}

const GITHUB_API = "https://api.github.com";
const CONTRIBUTIONS_API = "https://github-contributions-api.jogruber.de/v4";

// Revalidate hourly — activity data should stay current without hammering
// the GitHub API on every request.
const REVALIDATE_SECONDS = 3600;

// A token (no scopes needed, just for the higher rate limit on public data)
// raises the GitHub REST API cap from 60/hr to 5,000/hr.
function githubHeaders(): HeadersInit {
  const token = process.env.GITHUB_TOKEN;
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export async function getGithubStats(
  username: string,
): Promise<GithubStats | null> {
  try {
    const headers = githubHeaders();
    const [userRes, reposRes] = await Promise.all([
      fetch(`${GITHUB_API}/users/${username}`, {
        headers,
        next: { revalidate: REVALIDATE_SECONDS },
      }),
      fetch(`${GITHUB_API}/users/${username}/repos?per_page=100`, {
        headers,
        next: { revalidate: REVALIDATE_SECONDS },
      }),
    ]);

    if (!userRes.ok || !reposRes.ok) return null;

    const user = await userRes.json();
    const repos = await reposRes.json();

    const totalStars = Array.isArray(repos)
      ? repos.reduce(
          (sum: number, repo: { stargazers_count?: number }) =>
            sum + (repo.stargazers_count ?? 0),
          0,
        )
      : 0;

    return {
      username,
      profileUrl: user.html_url,
      avatarUrl: user.avatar_url,
      publicRepos: user.public_repos ?? 0,
      followers: user.followers ?? 0,
      totalStars,
    };
  } catch {
    return null;
  }
}

export async function getGithubContributions(
  username: string,
): Promise<GithubContributions | null> {
  try {
    const res = await fetch(`${CONTRIBUTIONS_API}/${username}?y=last`, {
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!res.ok) return null;

    const data = await res.json();
    const days: ContributionDay[] = data.contributions ?? [];
    const totalLastYear: number = Object.values(
      (data.total ?? {}) as Record<string, number>,
    ).reduce((sum, n) => sum + n, 0);

    return { totalLastYear, days };
  } catch {
    return null;
  }
}
