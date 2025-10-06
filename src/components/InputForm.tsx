import { useState } from "react";
import { Link, FileText, MessageSquare, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import type { OutputMode } from "@/pages/Index";

interface InputFormProps {
  onProcess: (input: string, inputType: "url" | "text" | "query", mode: OutputMode) => void;
  isProcessing: boolean;
}

export const InputForm = ({ onProcess, isProcessing }: InputFormProps) => {
  const [inputType, setInputType] = useState<"url" | "text" | "query">("url");
  const [input, setInput] = useState("");
  const [outputMode, setOutputMode] = useState<OutputMode>("summary");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      onProcess(input.trim(), inputType, outputMode);
      setInput("");
    }
  };

  const inputIcons = {
    url: Link,
    text: FileText,
    query: MessageSquare
  };

  const outputModeOptions = [
    { value: "summary", label: "Summary", description: "Concise bullet-point overview" },
    { value: "step-by-step", label: "Step-by-Step", description: "Actionable implementation guide" },
    { value: "examples", label: "Examples", description: "Practical code snippets" }
  ] as const;

  return (
    <Card className="p-6 gradient-card shadow-card border-border/50">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Input Type Selection */}
        <Tabs value={inputType} onValueChange={(value) => setInputType(value as typeof inputType)}>
          <TabsList className="grid w-full grid-cols-3 bg-muted/50">
            <TabsTrigger value="url" className="flex items-center space-x-2">
              <Link className="h-4 w-4" />
              <span>Learn</span>
            </TabsTrigger>
            <TabsTrigger value="text" className="flex items-center space-x-2">
              <FileText className="h-4 w-4" />
              <span>Text</span>
            </TabsTrigger>
            <TabsTrigger value="query" className="flex items-center space-x-2">
              <MessageSquare className="h-4 w-4" />
              <span>Query</span>
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="url" className="space-y-2">
            <Input
              type="text"
              placeholder="Learn Python"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="bg-background/50 border-border/50 focus:border-primary transition-smooth"
            />
            <p className="text-xs text-muted-foreground">
              Type any programming language you want to learn and get an AI-powered learning path.
            </p>
          </TabsContent>
          
          <TabsContent value="text" className="space-y-2">
            <Textarea
              placeholder="Paste documentation text here..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              rows={4}
              className="bg-background/50 border-border/50 focus:border-primary transition-smooth resize-none"
            />
            <p className="text-xs text-muted-foreground">
              Upload or paste documentation content directly
            </p>
          </TabsContent>
          
          <TabsContent value="query" className="space-y-2">
            <Input
              placeholder="How do I implement JWT authentication in React?"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="bg-background/50 border-border/50 focus:border-primary transition-smooth"
            />
            <p className="text-xs text-muted-foreground">
              Ask questions in natural language for targeted answers
            </p>
          </TabsContent>
        </Tabs>

        {/* Output Mode Selection */}
        <div className="space-y-3">
          <label className="text-sm font-medium">Output Format</label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {outputModeOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => setOutputMode(option.value)}
                className={`p-3 rounded-lg border transition-smooth text-left ${
                  outputMode === option.value
                    ? "border-primary bg-primary/5 shadow-glow"
                    : "border-border/50 bg-background/30 hover:border-primary/50"
                }`}
              >
                <div className="font-medium text-sm">{option.label}</div>
                <div className="text-xs text-muted-foreground mt-1">
                  {option.description}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          disabled={!input.trim() || isProcessing}
          className="w-full"
          variant="gradient"
          size="lg"
        >
          {isProcessing ? (
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>Processing...</span>
            </div>
          ) : (
            <div className="flex items-center space-x-2">
              <Sparkles className="h-4 w-4" />
              <span>{
                inputType === 'url'
                  ? 'Generate Learning Path'
                  : inputType === 'query'
                    ? 'Get Insights'
                    : 'Analyze Documentation'
              }</span>
            </div>
          )}
        </Button>
      </form>
    </Card>
  );
};