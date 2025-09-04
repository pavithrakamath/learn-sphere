'use client';

import { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Check, X } from 'lucide-react';

interface FactorCheckerProps {
  numberToCheck: number;
}

export function FactorChecker({ numberToCheck }: FactorCheckerProps) {
  const numbers = Array.from({ length: numberToCheck - 2 }, (_, i) => i + 2);
  const [results, setResults] = useState<Record<number, boolean | null>>({});
  const [userAnswers, setUserAnswers] = useState<Record<number, string>>({});
  const [showFeedback, setShowFeedback] = useState<Record<number, boolean>>({});

  const handleCheck = (num: number) => {
    const isDivisible = numberToCheck % num === 0;
    const userAnswerIsCorrect = (userAnswers[num]?.toLowerCase() === 'yes' && isDivisible) || (userAnswers[num]?.toLowerCase() === 'no' && !isDivisible);
    setResults((prev) => ({ ...prev, [num]: userAnswerIsCorrect }));
    setShowFeedback((prev) => ({ ...prev, [num]: true }));
  };
  
  const handleInputChange = (num: number, value: string) => {
    setUserAnswers(prev => ({...prev, [num]: value}));
    setShowFeedback(prev => ({...prev, [num]: false}));
  }

  const allCorrect = numbers.every(num => {
      const isDivisible = numberToCheck % num === 0;
      return (userAnswers[num]?.toLowerCase() === 'yes' && isDivisible) || (userAnswers[num]?.toLowerCase() === 'no' && !isDivisible);
  });


  return (
    <div className="mt-4">
      <p className="text-muted-foreground mb-4">
        A prime number can only be divided by 1 and itself. Let's see if{' '}
        {numberToCheck} has any other factors. For each number in the table,
        decide if it divides {numberToCheck} evenly and type "yes" or "no".
      </p>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Number to Divide By</TableHead>
            <TableHead>Does it Divide {numberToCheck} Evenly? (yes/no)</TableHead>
            <TableHead className="text-right">Check</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {numbers.map((num) => (
            <TableRow key={num}>
              <TableCell className="font-medium">{num}</TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                 <Input
                    type="text"
                    placeholder="Type yes or no"
                    value={userAnswers[num] || ''}
                    onChange={(e) => handleInputChange(num, e.target.value)}
                    className="w-36"
                    disabled={results[num] === true}
                  />
                  {showFeedback[num] && results[num] === true && <Check className="h-5 w-5 text-green-500" />}
                  {showFeedback[num] && results[num] === false && <X className="h-5 w-5 text-red-500" />}
                </div>
              </TableCell>
              <TableCell className="text-right">
                <Button size="sm" onClick={() => handleCheck(num)} disabled={results[num] === true}>
                  Check Answer
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
       {allCorrect && (
          <div className="mt-6 rounded-lg border border-green-500 bg-green-50 p-4 text-green-800">
              <h4 className="font-bold flex items-center"><Check className="mr-2 h-5 w-5" /> All Done!</h4>
              <p>Great work! You've found that {numberToCheck} can be divided by numbers other than 1 and itself. That means {numberToCheck} is **not** a prime number. Now, try answering the original question again!</p>
          </div>
      )}
    </div>
  );
}
