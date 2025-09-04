'use client';

import { useEffect, useState } from 'react';
import { BookMarked } from 'lucide-react';
import { explainConceptAction } from '@/app/actions';
import type { ExplainConceptOutput } from '@/ai/flows/explain-concept';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Skeleton } from './ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';

interface ConceptExplainerProps {
  concept: string;
}

export function ConceptExplainer({
  concept,
}: ConceptExplainerProps) {
  const [result, setResult] = useState<
    { success: true; data: ExplainConceptOutput } | { success: false; error: string } | null
  >(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchExplanation() {
      setIsLoading(true);
      const res = await explainConceptAction({
        concept,
      });
      setResult(res);
      setIsLoading(false);
    }
    fetchExplanation();
  }, [concept]);

  if (isLoading) {
    return (
      <Card className="mt-6 bg-blue-50 border-blue-200">
        <CardHeader>
          <CardTitle className="flex items-center text-blue-800">
            <BookMarked className="mr-2 h-5 w-5" />
            Let's break it down...
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-3/4" />
        </CardContent>
      </Card>
    );
  }

  if (!result || !result.success) {
    return (
       <Alert variant="destructive" className="mt-6">
          <AlertTitle>Oh no!</AlertTitle>
          <AlertDescription>{result?.error || "Couldn't load the explanation."}</AlertDescription>
        </Alert>
    )
  }

  return (
    <div className="mt-6 space-y-4">
        <Card className="bg-primary/10">
            <CardHeader>
                <CardTitle className="flex items-center text-primary-foreground">
                    <BookMarked className="mr-2 h-5 w-5 text-primary" />
                    Understanding the Concept
                </CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground whitespace-pre-wrap">{result.data.explanation}</p>
            </CardContent>
        </Card>
    </div>
  );
}
