import { useState } from "react";
import { ChevronDown, ChevronRight, Copy, ExternalLink, Trash2, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import type { ProcessingResult } from "@/pages/Index";

interface ResultsDisplayProps {
  results: ProcessingResult[];
  onClearResults: () => void;
}

export const ResultsDisplay = ({ results, onClearResults }: ResultsDisplayProps) => {
  const { toast } = useToast();
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({});

  const copyToClipboard = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast({
        title: "Copied!",
        description: `${label} copied to clipboard`,
        duration: 2000,
      });
    } catch (error) {
      toast({
        title: "Copy failed",
        description: "Unable to copy to clipboard",
        variant: "destructive",
        duration: 2000,
      });
    }
  };

  const toggleSection = (resultId: string, sectionIndex: number) => {
    const key = `${resultId}-${sectionIndex}`;
    setExpandedSections(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const formatTimestamp = (value: Date | string | number) => {
    const date = value instanceof Date ? value : new Date(value);
    if (isNaN(date.getTime())) return "";
    return new Intl.DateTimeFormat('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      month: 'short',
      day: 'numeric'
    }).format(date);
  };

  const getInputTypeColor = (type: string) => {
    switch (type) {
      case 'url': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'text': return 'bg-green-500/10 text-green-400 border-green-500/20';
      case 'query': return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
      default: return 'bg-muted/10 text-muted-foreground border-border/20';
    }
  };

  const getModeColor = (mode: string) => {
    switch (mode) {
      case 'summary': return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      case 'step-by-step': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'examples': return 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20';
      default: return 'bg-muted/10 text-muted-foreground border-border/20';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Results</h2>
          <p className="text-muted-foreground">{results.length} documentation analysis</p>
        </div>
        <Button
          variant="outline"
          onClick={onClearResults}
          className="hover:bg-destructive/10 hover:text-destructive hover:border-destructive/20 transition-smooth"
        >
          <Trash2 className="h-4 w-4 mr-2" />
          Clear All
        </Button>
      </div>

      <div className="space-y-4">
        {results.map((result) => (
          <Card key={result.id} className="gradient-card shadow-card border-border/50">
            <div className="p-6">
              {/* Result Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <Badge className={`text-xs border ${getInputTypeColor(result.inputType)}`}>
                      {result.inputType.toUpperCase()}
                    </Badge>
                    <Badge className={`text-xs border ${getModeColor(result.mode)}`}>
                      {result.mode === 'step-by-step' ? 'GUIDE' : result.mode.toUpperCase()}
                    </Badge>
                    <div className="flex items-center text-xs text-muted-foreground">
                      <Clock className="h-3 w-3 mr-1" />
                      {formatTimestamp(result.timestamp)}
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{result.result.title}</h3>
                  <p className="text-muted-foreground text-sm mb-3">{result.result.overview}</p>
                  {result.inputType === 'url' && (
                    <div className="flex items-center space-x-2 text-xs">
                      <ExternalLink className="h-3 w-3" />
                      <span className="text-muted-foreground truncate max-w-md">{result.input}</span>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => copyToClipboard(result.input, "URL")}
                        className="h-6 w-6 p-0"
                      >
                        <Copy className="h-3 w-3" />
                      </Button>
                    </div>
                  )}
                </div>
              </div>

              {/* Sections */}
              <div className="space-y-3">
                {result.result.sections.map((section, index) => {
                  const sectionKey = `${result.id}-${index}`;
                  const isExpanded = expandedSections[sectionKey] ?? section.isExpanded ?? false;
                  
                  return (
                    <div key={index} className="border border-border/30 rounded-lg bg-background/30">
                      <button
                        onClick={() => toggleSection(result.id, index)}
                        className="w-full flex items-center justify-between p-4 text-left hover:bg-muted/20 transition-smooth rounded-lg"
                      >
                        <span className="font-medium">{section.title}</span>
                        {isExpanded ? (
                          <ChevronDown className="h-4 w-4 text-muted-foreground" />
                        ) : (
                          <ChevronRight className="h-4 w-4 text-muted-foreground" />
                        )}
                      </button>
                      
                      {isExpanded && (
                        <div className="px-4 pb-4 space-y-4">
                          <div className="prose prose-sm max-w-none">
                            <div className="whitespace-pre-line text-sm text-foreground/90">
                              {section.content}
                            </div>
                          </div>
                          
                          {section.codeSnippets && section.codeSnippets.length > 0 && (
                            <div className="space-y-3">
                              {section.codeSnippets.map((snippet, snippetIndex) => (
                                <div key={snippetIndex} className="code-block p-4">
                                  <div className="flex items-center justify-between mb-2">
                                    <div className="flex items-center space-x-2">
                                      <Badge variant="outline" className="text-xs">
                                        {snippet.language}
                                      </Badge>
                                      {snippet.description && (
                                        <span className="text-xs text-muted-foreground">
                                          {snippet.description}
                                        </span>
                                      )}
                                    </div>
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      onClick={() => copyToClipboard(snippet.code, "Code")}
                                      className="h-8 w-8 p-0 hover:shadow-glow"
                                    >
                                      <Copy className="h-3 w-3" />
                                    </Button>
                                  </div>
                                  <pre className="font-mono text-sm overflow-x-auto custom-scrollbar">
                                    <code className="text-foreground/90">{snippet.code}</code>
                                  </pre>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};