import {
  Github,
  Code,
  Star,
  GitFork,
  ExternalLink,
  BookOpen,
  Users,
  Heart,
  Copy,
  Clock,
  AlertCircle,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useGitHubRepo, GITHUB_CONFIG } from "@/hooks/useGitHubRepo";
import { RepoStats } from "./RepoStats";
import { toast } from "@/hooks/use-toast";

export const GitHubDropdown = () => {
  const { data: repoData, isLoading, isError } = useGitHubRepo();

  const repoUrl = `https://github.com/${GITHUB_CONFIG.owner}/${GITHUB_CONFIG.repo}`;

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied!",
      description: `${label} copied to clipboard`,
    });
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return "today";
    if (diffDays === 1) return "yesterday";
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return `${Math.floor(diffDays / 30)} months ago`;
  };

  return (
    <DropdownMenu>
      <Tooltip>
        <TooltipTrigger asChild>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="transition-smooth hover:shadow-glow">
              <Github className="h-4 w-4 mr-2" />
              GitHub
            </Button>
          </DropdownMenuTrigger>
        </TooltipTrigger>
        <TooltipContent>
          <p>View repository and resources</p>
        </TooltipContent>
      </Tooltip>

      <DropdownMenuContent className="w-72 bg-background" align="end" sideOffset={5}>
        <DropdownMenuLabel className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Github className="h-4 w-4" />
            <span>Repository</span>
          </div>
          {repoData?.language && (
            <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary">
              {repoData.language}
            </span>
          )}
        </DropdownMenuLabel>

        <RepoStats data={repoData} isLoading={isLoading} />

        <DropdownMenuItem asChild>
          <Link
            to="/github"
            className="flex items-center justify-between cursor-pointer"
          >
            <div className="flex items-center space-x-2">
              <Code className="h-4 w-4" />
              <div className="flex flex-col">
                <span>View Repository</span>
                {repoData?.lastCommitDate && (
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    Updated {formatDate(repoData.lastCommitDate)}
                  </span>
                )}
              </div>
            </div>
          </Link>
        </DropdownMenuItem>

        <DropdownMenuItem asChild>
          <a
            href={`${repoUrl}/stargazers`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between cursor-pointer"
          >
            <div className="flex items-center space-x-2">
              <Star className="h-4 w-4" />
              <div className="flex flex-col">
                <span>Star Repository</span>
                {repoData && (
                  <span className="text-xs text-muted-foreground">
                    {repoData.stars.toLocaleString()} stars
                  </span>
                )}
              </div>
            </div>
            <ExternalLink className="h-3 w-3" />
          </a>
        </DropdownMenuItem>

        <DropdownMenuItem asChild>
          <a
            href={`${repoUrl}/fork`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between cursor-pointer"
          >
            <div className="flex items-center space-x-2">
              <GitFork className="h-4 w-4" />
              <div className="flex flex-col">
                <span>Fork Project</span>
                {repoData && (
                  <span className="text-xs text-muted-foreground">
                    {repoData.forks.toLocaleString()} forks
                  </span>
                )}
              </div>
            </div>
            <ExternalLink className="h-3 w-3" />
          </a>
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        <DropdownMenuItem asChild>
          <a
            href="https://docs.lovable.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between cursor-pointer"
          >
            <div className="flex items-center space-x-2">
              <BookOpen className="h-4 w-4" />
              <span>Documentation</span>
            </div>
            <ExternalLink className="h-3 w-3" />
          </a>
        </DropdownMenuItem>

        <DropdownMenuItem asChild>
          <Link
            to="/github/issues"
            className="flex items-center justify-between cursor-pointer"
          >
            <div className="flex items-center space-x-2">
              <AlertCircle className="h-4 w-4" />
              <div className="flex flex-col">
                <span>View Issues</span>
                {repoData && (
                  <span className="text-xs text-muted-foreground">
                    {repoData.openIssues} open issues
                  </span>
                )}
              </div>
            </div>
          </Link>
        </DropdownMenuItem>

        <DropdownMenuItem asChild>
          <Link
            to="/github/contributors"
            className="flex items-center justify-between cursor-pointer"
          >
            <div className="flex items-center space-x-2">
              <Users className="h-4 w-4" />
              <span>Contributors</span>
            </div>
          </Link>
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        <DropdownMenuItem
          onClick={() => copyToClipboard(`${repoUrl}.git`, "Clone URL")}
          className="cursor-pointer"
        >
          <Copy className="h-4 w-4 mr-2" />
          <span>Copy Clone URL</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
