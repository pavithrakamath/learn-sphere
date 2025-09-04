'use client';

import { useEffect, useState } from 'react';
import { Lightbulb, BookOpen } from 'lucide-react';
import { getPersonalizedHintsAction } from '@/app/actions';
import type { PersonalizedHintsOutput } from '@/ai/flows/personalized-hints';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Skeleton } from './ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';

interface PersonalizedHintProps {
  lessonName: string;
  studentPastErrors: string;
}

export function PersonalizedHint({
  lessonName,
  studentPastErrors,
}: PersonalizedHintProps) {
  const [result, setResult] = useState<
    { success: true; data: PersonalizedHintsOutput } | { success: false; error: string } | null
  >(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchHint() {
      setIsLoading(true);
      const res = await getPersonalizedHintsAction({
        lessonName,
        studentPastErrors,
      });
      setResult(res);
      setIsLoading(false);
    }
    fetchHint();
  }, [lessonName, studentPastErrors]);

  if (isLoading) {
    return (
      <Card className="mt-6 bg-amber-50 border-amber-200">
        <CardHeader>
          <CardTitle className="flex items-center text-amber-800">
            <Lightbulb className="mr-2 h-5 w-5" />
            Generating a special hint for you...
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="mt-4 h-4 w-full" />
        </CardContent>
      </Card>
    );
  }

  if (!result || !result.success) {
    return (
       <Alert variant="destructive" className="mt-6">
          <AlertTitle>Oh no!</AlertTitle>
          <AlertDescription>{result?.error || "Couldn't load a hint."}</AlertDescription>
        </Alert>
    )
  }

  return (
    <div className="mt-6 space-y-4">
        <Card className="bg-primary/10">
            <CardHeader>
                <CardTitle className="flex items-center text-primary-foreground">
                    <Lightbulb className="mr-2 h-5 w-5 text-primary" />
                    Here's a hint!
                </CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">{result.data.hint}</p>
            </CardContent>
        </Card>
        
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center">
                    <BookOpen className="mr-2 h-5 w-5" />
                    Let's Practice
                </CardTitle>
            </CardHeader>
            <CardContent>
                 <p className="font-code text-lg">{result.data.sampleProblem}</p>
                 <p className="text-sm text-muted-foreground mt-2">Try solving this. It will help you master the concept!</p>
            </CardContent>
        </Card>
    </div>
  );
}
