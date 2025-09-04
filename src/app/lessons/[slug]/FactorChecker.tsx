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

  const handleCheckAll = () => {
    const newResults: Record<number, boolean> = {};
    numbers.forEach((num) => {
      const isDivisible = numberToCheck % num === 0;
      const userAnswerIsCorrect =
        (userAnswers[num]?.toLowerCase() === 'yes' && isDivisible) ||
        (userAnswers[num]?.toLowerCase() === 'no' && !isDivisible);
      newResults[num] = userAnswerIsCorrect;
    });
    setResults(newResults);
  };

  const handleInputChange = (num: number, value: string) => {
    setUserAnswers((prev) => ({ ...prev, [num]: value }));
    // Reset results when user changes an answer
    if (Object.keys(results).length > 0) {
      setResults({});
    }
  };
  
  const allAnswersProvided = numbers.every(num => userAnswers[num] && (userAnswers[num].toLowerCase() === 'yes' || userAnswers[num].toLowerCase() === 'no'));

  const allCorrect = numbers.every(num => {
    const isDivisible = numberToCheck % num === 0;
    const userAnswerIsCorrect = (userAnswers[num]?.toLowerCase() === 'yes' && isDivisible) || (userAnswers[num]?.toLowerCase() === 'no' && !isDivisible);
    return userAnswerIsCorrect;
  });
  
  const isChecked = Object.keys(results).length > 0;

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
            <TableHead className="text-right">Result</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {numbers.map((num) => (
            <TableRow key={num}>
              <TableCell className="font-medium">{num}</TableCell>
              <TableCell>
                <Input
                  type="text"
                  placeholder="Type yes or no"
                  value={userAnswers[num] || ''}
                  onChange={(e) => handleInputChange(num, e.target.value)}
                  className="w-36"
                  disabled={isChecked && results[num] === true}
                />
              </TableCell>
              <TableCell className="text-right">
                <div className="flex justify-end items-center h-full">
                  {results[num] === true && (
                    <Check className="h-5 w-5 text-green-500" />
                  )}
                  {results[num] === false && (
                    <X className="h-5 w-5 text-red-500" />
                  )}
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <div className="mt-4 flex justify-end">
        {!isChecked && (
          <Button onClick={handleCheckAll} disabled={!allAnswersProvided}>Check All Answers</Button>
        )}
        {isChecked && !allCorrect && (
           <Button onClick={() => setResults({})}>Try Again</Button>
        )}
      </div>
      {isChecked && allCorrect && (
        <div className="mt-6 rounded-lg border border-green-500 bg-green-50 p-4 text-green-800">
          <h4 className="font-bold flex items-center">
            <Check className="mr-2 h-5 w-5" /> All Done!
          </h4>
          <p>
            Great work! You've found that {numberToCheck} can be divided by numbers other than 1 and itself. That means {numberToCheck} is **not** a prime number. Now, try answering the original question again!
          </p>
        </div>
      )}
    </div>
  );
}
