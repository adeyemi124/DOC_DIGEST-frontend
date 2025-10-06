import { ArrowLeft, MessageSquare, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { useGitHubIssues } from "@/hooks/useGitHubIssues";
import { GITHUB_CONFIG } from "@/hooks/useGitHubRepo";
import { formatDistanceToNow } from "date-fns";

export default function GitHubIssues() {
  const { data: issues, isLoading } = useGitHubIssues();
  const repoUrl = `https://github.com/${GITHUB_CONFIG.owner}/${GITHUB_CONFIG.repo}`;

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
              <h1 className="text-2xl font-bold">Issues</h1>
              <p className="text-sm text-muted-foreground">
                {GITHUB_CONFIG.owner}/{GITHUB_CONFIG.repo}
              </p>
            </div>
            <Button variant="outline" size="sm" asChild>
              <a href={`${repoUrl}/issues/new`} target="_blank" rel="noopener noreferrer">
                New Issue <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-4">
          {isLoading ? (
            Array.from({ length: 5 }).map((_, i) => (
              <Card key={i} className="p-6">
                <Skeleton className="h-6 w-3/4 mb-2" />
                <Skeleton className="h-4 w-1/2" />
              </Card>
            ))
          ) : issues && issues.length > 0 ? (
            issues.map((issue) => (
              <Card
                key={issue.id}
                className="p-6 hover:shadow-lg transition-shadow cursor-pointer"
                onClick={() => window.open(issue.html_url, "_blank")}
              >
                <div className="flex gap-4">
                  <img
                    src={issue.user.avatar_url}
                    alt={issue.user.login}
                    className="h-10 w-10 rounded-full"
                  />
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg mb-1 hover:text-primary transition-colors">
                          {issue.title}
                        </h3>
                        <p className="text-sm text-muted-foreground mb-2">
                          #{issue.number} opened{" "}
                          {formatDistanceToNow(new Date(issue.created_at), { addSuffix: true })}{" "}
                          by {issue.user.login}
                        </p>
                      </div>
                      <ExternalLink className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                      {issue.labels.map((label) => (
                        <Badge
                          key={label.name}
                          variant="outline"
                          style={{
                            borderColor: `#${label.color}`,
                            color: `#${label.color}`,
                          }}
                        >
                          {label.name}
                        </Badge>
                      ))}
                      {issue.comments > 0 && (
                        <div className="flex items-center gap-1 text-sm text-muted-foreground ml-auto">
                          <MessageSquare className="h-4 w-4" />
                          <span>{issue.comments}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            ))
          ) : (
            <Card className="p-12 text-center">
              <p className="text-muted-foreground">No open issues found</p>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
}
