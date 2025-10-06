import { ArrowLeft, Star, GitFork, Eye, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { useGitHubRepo, GITHUB_CONFIG } from "@/hooks/useGitHubRepo";
import { useGitHubReadme } from "@/hooks/useGitHubReadme";
import { useGitHubContributors } from "@/hooks/useGitHubContributors";

export default function GitHubRepository() {
  const { data: repoData, isLoading: repoLoading } = useGitHubRepo();
  const { data: readme, isLoading: readmeLoading } = useGitHubReadme();
  const { data: contributors, isLoading: contributorsLoading } = useGitHubContributors();

  const repoUrl = `https://github.com/${GITHUB_CONFIG.owner}/${GITHUB_CONFIG.repo}`;

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" asChild>
              <Link to="/">
                <ArrowLeft className="h-5 w-5" />
              </Link>
            </Button>
            <div className="flex-1">
              <h1 className="text-2xl font-bold">
                {GITHUB_CONFIG.owner}/{GITHUB_CONFIG.repo}
              </h1>
              {repoData && (
                <p className="text-sm text-muted-foreground mt-1">{repoData.description}</p>
              )}
            </div>
            <Button variant="outline" size="sm" asChild>
              <a href={repoUrl} target="_blank" rel="noopener noreferrer">
                View on GitHub <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              <Card className="p-4">
                <div className="flex items-center gap-2 text-yellow-500 mb-2">
                  <Star className="h-5 w-5" />
                  <span className="font-semibold">Stars</span>
                </div>
                {repoLoading ? (
                  <Skeleton className="h-8 w-16" />
                ) : (
                  <p className="text-3xl font-bold">{repoData?.stars.toLocaleString()}</p>
                )}
              </Card>
              <Card className="p-4">
                <div className="flex items-center gap-2 text-blue-500 mb-2">
                  <GitFork className="h-5 w-5" />
                  <span className="font-semibold">Forks</span>
                </div>
                {repoLoading ? (
                  <Skeleton className="h-8 w-16" />
                ) : (
                  <p className="text-3xl font-bold">{repoData?.forks.toLocaleString()}</p>
                )}
              </Card>
              <Card className="p-4">
                <div className="flex items-center gap-2 text-green-500 mb-2">
                  <Eye className="h-5 w-5" />
                  <span className="font-semibold">Watchers</span>
                </div>
                {repoLoading ? (
                  <Skeleton className="h-8 w-16" />
                ) : (
                  <p className="text-3xl font-bold">{repoData?.watchers.toLocaleString()}</p>
                )}
              </Card>
            </div>

            {/* README */}
            <Card className="p-6">
              <h2 className="text-xl font-bold mb-4">README</h2>
              {readmeLoading ? (
                <div className="space-y-2">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-5/6" />
                  <Skeleton className="h-4 w-4/6" />
                </div>
              ) : (
                <pre className="whitespace-pre-wrap text-sm text-muted-foreground">
                  {readme}
                </pre>
              )}
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card className="p-6">
              <h3 className="font-semibold mb-4">About</h3>
              <div className="space-y-3 text-sm">
                <div>
                  <span className="text-muted-foreground">Language:</span>
                  <Badge variant="secondary" className="ml-2">
                    {repoData?.language || "N/A"}
                  </Badge>
                </div>
                <div>
                  <span className="text-muted-foreground">License:</span>
                  <span className="ml-2 font-medium">{repoData?.license || "N/A"}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Branch:</span>
                  <span className="ml-2 font-medium">{repoData?.defaultBranch}</span>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="font-semibold mb-4">
                Contributors ({contributors?.length || 0})
              </h3>
              {contributorsLoading ? (
                <div className="flex gap-2">
                  {[1, 2, 3].map((i) => (
                    <Skeleton key={i} className="h-10 w-10 rounded-full" />
                  ))}
                </div>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {contributors?.slice(0, 10).map((contributor) => (
                    <a
                      key={contributor.id}
                      href={contributor.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={`${contributor.login} (${contributor.contributions} contributions)`}
                    >
                      <img
                        src={contributor.avatar_url}
                        alt={contributor.login}
                        className="h-10 w-10 rounded-full hover:ring-2 ring-primary transition-all"
                      />
                    </a>
                  ))}
                </div>
              )}
              <Button variant="link" className="mt-4 p-0" asChild>
                <Link to="/github/contributors">View all contributors</Link>
              </Button>
            </Card>

            <Card className="p-6">
              <h3 className="font-semibold mb-4">Quick Links</h3>
              <div className="space-y-2">
                <Button variant="ghost" className="w-full justify-start" asChild>
                  <Link to="/github/issues">View Issues</Link>
                </Button>
                <Button variant="ghost" className="w-full justify-start" asChild>
                  <a href={`${repoUrl}/fork`} target="_blank" rel="noopener noreferrer">
                    Fork Repository
                  </a>
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
