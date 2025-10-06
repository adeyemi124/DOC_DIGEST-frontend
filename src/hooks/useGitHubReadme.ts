import { useQuery } from "@tanstack/react-query";
import { GITHUB_CONFIG } from "./useGitHubRepo";

export const useGitHubReadme = () => {
  return useQuery({
    queryKey: ["github-readme", GITHUB_CONFIG.owner, GITHUB_CONFIG.repo],
    queryFn: async (): Promise<string> => {
      const response = await fetch(
        `${GITHUB_CONFIG.baseAPI}/repos/${GITHUB_CONFIG.owner}/${GITHUB_CONFIG.repo}/readme`,
        {
          headers: {
            Accept: "application/vnd.github.v3.raw",
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to fetch README");
      }

      return await response.text();
    },
    staleTime: GITHUB_CONFIG.cacheTime,
    refetchOnWindowFocus: false,
    retry: 2,
  });
};
