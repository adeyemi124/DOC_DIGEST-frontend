import { ArrowLeft, ExternalLink, Award } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useGitHubContributors } from "@/hooks/useGitHubContributors";
import { GITHUB_CONFIG } from "@/hooks/useGitHubRepo";

export default function GitHubContributors() {
  const { data: contributors, isLoading } = useGitHubContributors();

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" asChild>
              <Link to="/github">
                <ArrowLeft className="h-5 w-5" />
              </Link>
            </Button>
            <div className="flex-1">
              <h1 className="text-2xl font-bold">Contributors</h1>
              <p className="text-sm text-muted-foreground">
                {GITHUB_CONFIG.owner}/{GITHUB_CONFIG.repo}
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {isLoading ? (
              Array.from({ length: 8 }).map((_, i) => (
                <Card key={i} className="p-6">
                  <div className="flex items-center gap-4">
                    <Skeleton className="h-16 w-16 rounded-full" />
                    <div className="flex-1">
                      <Skeleton className="h-5 w-32 mb-2" />
                      <Skeleton className="h-4 w-24" />
                    </div>
                  </div>
                </Card>
              ))
            ) : contributors && contributors.length > 0 ? (
              contributors.map((contributor, index) => (
                <Card
                  key={contributor.id}
                  className="p-6 hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => window.open(contributor.html_url, "_blank")}
                >
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <img
                        src={contributor.avatar_url}
                        alt={contributor.login}
                        className="h-16 w-16 rounded-full"
                      />
                      {index === 0 && (
                        <div className="absolute -top-1 -right-1 bg-yellow-500 rounded-full p-1">
                          <Award className="h-4 w-4 text-white" />
                        </div>
                      )}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg hover:text-primary transition-colors">
                        {contributor.login}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {contributor.contributions.toLocaleString()} contributions
                      </p>
                    </div>
                    <ExternalLink className="h-4 w-4 text-muted-foreground" />
                  </div>
                </Card>
              ))
            ) : (
              <Card className="p-12 text-center col-span-2">
                <p className="text-muted-foreground">No contributors found</p>
              </Card>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
