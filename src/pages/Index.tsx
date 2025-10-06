import { useState } from "react";
import axios from "axios";
import { useToast } from "@/components/ui/use-toast";
import { InputForm } from "@/components/InputForm";
import { ResultsDisplay } from "@/components/ResultsDisplay";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { Footer } from "@/components/Footer";

export type OutputMode = "summary" | "step-by-step" | "examples";

export interface ProcessingResult {
  id: string;
  mode: OutputMode;
  input: string;
  inputType: "url" | "text" | "query";
  result: {
    title: string;
    overview: string;
    sections: Array<{
      title: string;
      content: string;
      codeSnippets?: Array<{
        language: string;
        code: string;
        description?: string;
      }>;
      isExpanded?: boolean;
    }>;
  };
  timestamp: Date;
}

const Index = () => {
  const [results, setResults] = useState<ProcessingResult[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();

  const apiBase = import.meta.env.VITE_API_BASE || "";

  const handleProcess = async (input: string, inputType: "url" | "text" | "query", mode: OutputMode) => {
    setIsProcessing(true);
    try {
      const response = await axios.post(`${apiBase}/api/analysis/process`, {
        input,
        inputType,
        mode,
      });
      setResults(prev => [response.data, ...prev]);
    } catch (error) {
      console.error("Error processing request:", error);
      toast({
        variant: "destructive",
        title: "Uh oh! Something went wrong.",
        description: "There was a problem connecting to the AI service. Please try again later.",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Header />
      
      <main className="container mx-auto px-4 py-8 max-w-6xl">
        {results.length === 0 ? (
          <HeroSection />
        ) : (
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2 bg-gradient-primary bg-clip-text text-transparent">
              DocDigest
            </h1>
            <p className="text-muted-foreground">
              AI-powered developer documentation assistant
            </p>
          </div>
        )}
        
        <div className="space-y-8">
          <InputForm 
            onProcess={handleProcess}
            isProcessing={isProcessing}
          />
          
          {results.length > 0 && (
            <ResultsDisplay 
              results={results}
              onClearResults={() => setResults([])}
            />
          )}
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Index;
