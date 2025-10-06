import { Star, GitFork, Eye, AlertCircle } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { GitHubRepoData } from "@/hooks/useGitHubRepo";

interface RepoStatsProps {
  data: GitHubRepoData | undefined;
  isLoading: boolean;
}

export const RepoStats = ({ data, isLoading }: RepoStatsProps) => {
  const stats = [
    { icon: Star, value: data?.stars, label: "Stars", color: "text-yellow-500" },
    { icon: GitFork, value: data?.forks, label: "Forks", color: "text-blue-500" },
    { icon: Eye, value: data?.watchers, label: "Watchers", color: "text-green-500" },
    { icon: AlertCircle, value: data?.openIssues, label: "Issues", color: "text-orange-500" },
  ];

  if (isLoading) {
    return (
      <div className="px-4 py-3 border-b border-border/50">
        <div className="flex items-center justify-between gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex items-center gap-1.5">
              <Skeleton className="h-4 w-4 rounded" />
              <Skeleton className="h-4 w-8" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="px-4 py-3 border-b border-border/50 bg-muted/30">
      <div className="flex items-center justify-between gap-4">
        {stats.map(({ icon: Icon, value, label, color }) => (
          <div
            key={label}
            className="flex items-center gap-1.5 group cursor-default"
            title={label}
          >
            <Icon className={`h-4 w-4 ${color} group-hover:scale-110 transition-transform`} />
            <span className="text-sm font-semibold">{value?.toLocaleString() || 0}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
