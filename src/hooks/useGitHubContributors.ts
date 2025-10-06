import { useQuery } from "@tanstack/react-query";
import { GITHUB_CONFIG } from "./useGitHubRepo";

export interface GitHubContributor {
  id: number;
  login: string;
  avatar_url: string;
  html_url: string;
  contributions: number;
}

export const useGitHubContributors = () => {
  return useQuery({
    queryKey: ["github-contributors", GITHUB_CONFIG.owner, GITHUB_CONFIG.repo],
    queryFn: async (): Promise<GitHubContributor[]> => {
      const response = await fetch(
        `${GITHUB_CONFIG.baseAPI}/repos/${GITHUB_CONFIG.owner}/${GITHUB_CONFIG.repo}/contributors?per_page=30`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch contributors");
      }

      return await response.json();
    },
    staleTime: GITHUB_CONFIG.cacheTime,
    refetchOnWindowFocus: false,
    retry: 2,
  });
};
