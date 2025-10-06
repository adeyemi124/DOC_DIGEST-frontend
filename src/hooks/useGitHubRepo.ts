import { useQuery } from "@tanstack/react-query";

const GITHUB_CONFIG = {
  owner: "lovable-dev",
  repo: "docdigest",
  baseAPI: "https://api.github.com",
  cacheTime: 5 * 60 * 1000, // 5 minutes
};

export interface GitHubRepoData {
  stars: number;
  forks: number;
  watchers: number;
  openIssues: number;
  language: string;
  license: string | null;
  description: string;
  lastCommitDate: string;
  defaultBranch: string;
}

export const useGitHubRepo = () => {
  return useQuery({
    queryKey: ["github-repo", GITHUB_CONFIG.owner, GITHUB_CONFIG.repo],
    queryFn: async (): Promise<GitHubRepoData> => {
      const response = await fetch(
        `${GITHUB_CONFIG.baseAPI}/repos/${GITHUB_CONFIG.owner}/${GITHUB_CONFIG.repo}`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch repository data");
      }

      const data = await response.json();

      // Fetch latest commit for last commit date
      const commitsResponse = await fetch(
        `${GITHUB_CONFIG.baseAPI}/repos/${GITHUB_CONFIG.owner}/${GITHUB_CONFIG.repo}/commits?per_page=1`
      );
      const commits = commitsResponse.ok ? await commitsResponse.json() : [];
      const lastCommitDate = commits[0]?.commit?.committer?.date || new Date().toISOString();

      return {
        stars: data.stargazers_count || 0,
        forks: data.forks_count || 0,
        watchers: data.watchers_count || 0,
        openIssues: data.open_issues_count || 0,
        language: data.language || "TypeScript",
        license: data.license?.name || null,
        description: data.description || "",
        lastCommitDate,
        defaultBranch: data.default_branch || "main",
      };
    },
    staleTime: GITHUB_CONFIG.cacheTime,
    refetchOnWindowFocus: false,
    retry: 2,
  });
};

export { GITHUB_CONFIG };
