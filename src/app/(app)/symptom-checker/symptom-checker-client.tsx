'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { aiSymptomAnalysis, type AISymptomAnalysisOutput } from '@/ai/flows/ai-symptom-analysis-flow';
import { AlertCircle, Lightbulb, List, Loader2, Zap } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export function SymptomCheckerClient() {
  const [symptoms, setSymptoms] = useState('');
  const [analysis, setAnalysis] = useState<AISymptomAnalysisOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!symptoms.trim()) {
      setError('Please describe your symptoms.');
      return;
    }
    
    setIsLoading(true);
    setError(null);
    setAnalysis(null);

    try {
      const result = await aiSymptomAnalysis({ symptoms });
      setAnalysis(result);
    } catch (e) {
      setError('An error occurred while analyzing symptoms. Please try again.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <Card>
        <CardContent className="pt-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <Textarea
              placeholder="e.g., I have a persistent headache, slight fever, and a runny nose for the last 3 days..."
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              rows={6}
              className="text-base"
              disabled={isLoading}
            />
            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            <Button type="submit" disabled={isLoading || !symptoms.trim()} className="w-full sm:w-auto">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Analyzing...
                </>
              ) : (
                'Analyze Symptoms'
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
      
      {isLoading && (
         <div className="flex items-center justify-center py-12 text-muted-foreground">
            <Loader2 className="mr-3 h-8 w-8 animate-spin text-primary" />
            <span className="text-lg">Our AI is analyzing your symptoms...</span>
        </div>
      )}

      {analysis && (
        <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-3">
          <Card className="lg:col-span-3">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="text-primary" />
                Preliminary Health Information
              </CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              <p>{analysis.healthInformation}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <List className="text-primary" />
                Potential Causes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 list-disc list-inside text-muted-foreground">
                {analysis.potentialCauses.map((cause, index) => (
                  <li key={index}>{cause}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="text-primary" />
                Recommended Next Steps
              </CardTitle>
            </CardHeader>
            <CardContent>
               <ul className="space-y-3 text-muted-foreground">
                {analysis.nextSteps.map((step, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <Zap className="h-4 w-4 mt-1 flex-shrink-0 text-accent" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
