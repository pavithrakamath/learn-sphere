'use client';

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { CheckCircle2, XCircle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

interface PatternVisualizerProps {
  sequence: number[];
  operation: 'add' | 'subtract' | 'multiply' | 'divide';
  value: number;
}

const operationSymbols = {
  add: '+',
  subtract: '-',
  multiply: '×',
  divide: '÷',
};

export function PatternVisualizer({
  sequence,
  operation,
  value,
}: PatternVisualizerProps) {
  const [userAnswer, setUserAnswer] = useState('');
  const [status, setStatus] = useState<'unanswered' | 'correct' | 'incorrect'>(
    'unanswered'
  );

  const lastNumber = sequence[sequence.length - 1];
  const correctAnswer =
    operation === 'add'
      ? lastNumber + value
      : operation === 'subtract'
      ? lastNumber - value
      : operation === 'multiply'
      ? lastNumber * value
      : lastNumber / value;

  const handleCheck = () => {
    if (parseInt(userAnswer, 10) === correctAnswer) {
      setStatus('correct');
    } else {
      setStatus('incorrect');
    }
  };

  const handleTryAgain = () => {
    setUserAnswer('');
    setStatus('unanswered');
  };

  return (
    <Card className="mt-6 bg-primary/10">
      <CardContent className="pt-6">
        <h4 className="font-bold text-primary-foreground mb-4">Let's work it out together!</h4>
        <p className="text-muted-foreground mb-4">
          Look at the pattern below. We can see that we are just adding {value} each time.
        </p>
        <div className="flex items-center justify-center space-x-2 rounded-lg bg-background p-4 shadow-inner">
          {sequence.map((num, index) => (
            <div key={index} className="flex items-center space-x-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-md border bg-card text-xl font-bold">
                {num}
              </span>
              {index < sequence.length - 1 && (
                <div className="flex flex-col items-center text-sm text-muted-foreground">
                  <ArrowRight className="h-5 w-5" />
                  <span>
                    {operationSymbols[operation]}
                    {value}
                  </span>
                </div>
              )}
            </div>
          ))}
          <div className="flex items-center space-x-2">
            <div className="flex flex-col items-center text-sm text-muted-foreground">
              <ArrowRight className="h-5 w-5" />
              <span>
                {operationSymbols[operation]}
                {value}
              </span>
            </div>
            <Input
              type="number"
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              className="h-10 w-16 text-xl font-bold"
              placeholder="?"
              disabled={status === 'correct'}
            />
          </div>
        </div>

        <div className="mt-4 flex justify-end">
          {status === 'unanswered' && (
            <Button onClick={handleCheck} disabled={!userAnswer}>
              Check My Step
            </Button>
          )}
           {status === 'incorrect' && (
            <Button onClick={handleTryAgain} variant="outline">
              Try Again
            </Button>
          )}
        </div>
        
        {status === 'correct' && (
             <Alert variant="default" className="mt-4 border-green-500 bg-green-50 text-green-800">
                <CheckCircle2 className="h-4 w-4 !text-green-600" />
                <AlertTitle>Exactly!</AlertTitle>
                <AlertDescription>You've got the next number in the pattern. Now try answering the original question again!</AlertDescription>
             </Alert>
        )}
        
        {status === 'incorrect' && (
             <Alert variant="destructive" className="mt-4">
                 <XCircle className="h-4 w-4" />
                <AlertTitle>Not quite!</AlertTitle>
                <AlertDescription>That's not the right next step. Give it another look.</AlertDescription>
             </Alert>
        )}

      </CardContent>
    </Card>
  );
}
