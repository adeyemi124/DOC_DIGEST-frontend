import { useQuery } from "@tanstack/react-query";
import { GITHUB_CONFIG } from "./useGitHubRepo";

export interface GitHubIssue {
  id: number;
  number: number;
  title: string;
  state: string;
  user: {
    login: string;
    avatar_url: string;
  };
  labels: Array<{
    name: string;
    color: string;
  }>;
  created_at: string;
  updated_at: string;
  comments: number;
  html_url: string;
}

export const useGitHubIssues = () => {
  return useQuery({
    queryKey: ["github-issues", GITHUB_CONFIG.owner, GITHUB_CONFIG.repo],
    queryFn: async (): Promise<GitHubIssue[]> => {
      const response = await fetch(
        `${GITHUB_CONFIG.baseAPI}/repos/${GITHUB_CONFIG.owner}/${GITHUB_CONFIG.repo}/issues?state=open&per_page=20`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch issues");
      }

      return await response.json();
    },
    staleTime: GITHUB_CONFIG.cacheTime,
    refetchOnWindowFocus: false,
    retry: 2,
  });
};
