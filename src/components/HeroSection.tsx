import { BookOpen, Zap, Search, Code } from "lucide-react";

export const HeroSection = () => {
  return (
    <div className="text-center py-16 mb-8">
      <div className="max-w-3xl mx-auto">
      <h1 className="text-5xl font-bold mb-6 leading-tight">
    Transform Documentation into 
    <span className="bg-gradient-primary bg-clip-text text-transparent"> Actionable Insights</span>
  </h1>

  
  <p className="text-xl text-gray-400 leading-relaxed">
    Turn confusing documentation into <br />
    <span className="font-semibold text-white">
      simple, copy-paste guides
    </span> — so you can spend less time reading and more time building.
  </p> <br />

        
        <p className="text-xl text-muted-foreground mb-12 leading-relaxed">
          Learn a new language in a structured and simplified format, upload text from documentations, or ask questions. 
          Get AI-powered summaries, step-by-step guides, and practical code examples instantly.
        </p>
        
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="p-6 rounded-xl gradient-card shadow-card transition-smooth hover:shadow-glow">
            <div className="p-3 rounded-lg bg-primary/10 w-fit mx-auto mb-4">
              <BookOpen className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Smart Summaries</h3>
            <p className="text-muted-foreground text-sm">
              Convert lengthy docs into bullet-point summaries with progressive detail levels
            </p>
          </div>
          
          <div className="p-6 rounded-xl gradient-card shadow-card transition-smooth hover:shadow-glow">
            <div className="p-3 rounded-lg bg-primary/10 w-fit mx-auto mb-4">
              <Zap className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Step-by-Step Guides</h3>
            <p className="text-muted-foreground text-sm">
              Generate actionable implementation guides with real-world examples
            </p>
          </div>
          
          <div className="p-6 rounded-xl gradient-card shadow-card transition-smooth hover:shadow-glow">
            <div className="p-3 rounded-lg bg-primary/10 w-fit mx-auto mb-4">
              <Search className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Natural Search</h3>
            <p className="text-muted-foreground text-sm">
              Ask questions in plain English and get precise, contextual answers
            </p>
          </div>
        </div>
        
        <div className="flex items-center justify-center space-x-4 text-sm text-muted-foreground">
          <div className="flex items-center space-x-2">
            <Code className="h-4 w-4" />
            <span>Code Examples</span>
          </div>
          <div className="w-1 h-1 rounded-full bg-muted-foreground"></div>
          <span>Version Tracking</span>
          <div className="w-1 h-1 rounded-full bg-muted-foreground"></div>
          <span>Copy to Clipboard</span>
        </div>
      </div>
    </div>
  );
};