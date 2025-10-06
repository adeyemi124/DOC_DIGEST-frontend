import { ExternalLink, Code, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Footer = () => {
  return (
    <footer className="border-t border-border/50 mt-16">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="flex flex-col items-center space-y-4">
          {/* Main Attribution */}
          <div className="flex items-center space-x-2 text-center">
            <span className="text-muted-foreground text-sm">
              Built as an open-source contribution to Developers' community 
            </span>
            {/* <Heart className="h-4 w-4 text-red-500 animate-pulse" /> */}
            <span className="text-muted-foreground text-sm">
              by
            </span>
            <Button
              variant="link"
              asChild
              className="p-0 h-auto font-semibold text-primary hover:text-primary-glow transition-smooth story-link"
            >
              <a
                href="https://adebayo-adeyemi.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2"
              >
                <Code className="h-4 w-4" />
                <span>Adebayo Adeyemi</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </Button>
          </div>

          {/* Institution Link */}
          <div className="text-center">
            <Button
              variant="link"
              asChild
              className="p-0 h-auto text-xs text-muted-foreground hover:text-primary transition-smooth story-link"
            >
              <a
                href="https://sqi.edu.ng/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-1"
              >
                <span>SQI College of ICT</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </Button>
          </div>

          {/* Subtle Branding */}
          <div className="text-center">
            <p className="text-xs text-muted-foreground/70">
              Transforming documentation into actionable insights
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};