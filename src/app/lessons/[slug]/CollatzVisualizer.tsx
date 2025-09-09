'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, Lightbulb, Repeat, PartyPopper } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface CollatzVisualizerProps {
  startingNumber: number;
}

export function CollatzVisualizer({ startingNumber }: CollatzVisualizerProps) {
  const [sequence, setSequence] = useState<number[]>([startingNumber]);
  const isFinished = sequence[sequence.length - 1] === 1;

  const currentNumber = sequence[sequence.length - 1];
  const isEven = currentNumber % 2 === 0;

  const handleNextStep = () => {
    if (isFinished) return;

    let nextNumber;
    if (isEven) {
      nextNumber = currentNumber / 2;
    } else {
      nextNumber = 3 * currentNumber + 1;
    }
    setSequence((prev) => [...prev, nextNumber]);
  };
  
  const handleReset = () => {
    setSequence([startingNumber]);
  }

  const getRuleDescription = () => {
    if (isEven) {
        return <p className='text-muted-foreground'>The current number, <strong className='text-foreground'>{currentNumber}</strong>, is <strong className='text-blue-500'>EVEN</strong>. The rule is to divide by 2.</p>
    }
    return <p className='text-muted-foreground'>The current number, <strong className='text-foreground'>{currentNumber}</strong>, is <strong className='text-amber-500'>ODD</strong>. The rule is to multiply by 3 and add 1.</p>
  }
  
  const getCalculation = () => {
     if (isEven) {
        return <span className='font-code text-lg'>{currentNumber} / 2 = {currentNumber / 2}</span>
    }
    return <span className='font-code text-lg'>(3 &times; {currentNumber}) + 1 = {3 * currentNumber + 1}</span>
  }

  return (
    <Card className="mt-6 bg-primary/10">
      <CardHeader>
        <CardTitle className="flex items-center text-primary-foreground">
          <Lightbulb className="mr-2 h-5 w-5 text-primary" />
          The Collatz Conjecture Journey
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground mb-4">
          The Collatz Conjecture is a famous unsolved problem in mathematics. It says if you take any positive number and follow these simple rules, you will always eventually reach 1. Let's try it out!
        </p>
        
        <div className="flex flex-wrap items-center gap-2 rounded-lg bg-background p-4 shadow-inner min-h-[6rem]">
            {sequence.map((num, index) => (
                <div key={index} className="flex items-center gap-2">
                     <span className={cn(
                        "flex h-10 w-10 items-center justify-center rounded-md border text-xl font-bold bg-card transition-all",
                        index === sequence.length - 1 && 'border-2 border-primary ring-2 ring-primary/50'
                     )}>
                        {num}
                    </span>
                    {index < sequence.length - 1 && <ArrowRight className="h-5 w-5 text-muted-foreground" />}
                </div>
            ))}
        </div>

        {!isFinished && (
            <div className="mt-4 rounded-lg bg-background/50 p-4">
                <h4 className="font-bold mb-2">What's the next step?</h4>
                {getRuleDescription()}
                <div className='flex items-center gap-4 mt-4'>
                    <Button onClick={handleNextStep}>Calculate Next Number</Button>
                    <div className='bg-primary/10 p-2 rounded-md'>{getCalculation()}</div>
                </div>
            </div>
        )}

        {isFinished && (
          <div className="mt-6 rounded-lg border border-green-500 bg-green-50 p-4 text-green-800">
            <h4 className="font-bold flex items-center">
              <PartyPopper className="mr-2 h-5 w-5" /> You reached 1!
            </h4>
            <p className='mt-2'>
              Amazing! You've seen the conjecture in action. No matter what number mathematicians have tried, they've always ended up at 1. It's a simple pattern, but nobody has been able to prove it's true for ALL numbers.
            </p>
             <Button variant="outline" size="sm" onClick={handleReset} className="mt-4 border-green-500 text-green-800 hover:bg-green-100 hover:text-green-900">
                <Repeat className="mr-2" /> Try Again
             </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
