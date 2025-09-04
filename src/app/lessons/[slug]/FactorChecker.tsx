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
import { Button } from '@/components/ui/button';
import { Check, X } from 'lucide-react';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';

interface FactorCheckerProps {
  numberToCheck: number;
}

export function FactorChecker({ numberToCheck }: FactorCheckerProps) {
  const numbers = Array.from({ length: Math.floor(numberToCheck / 2) - 1 }, (_, i) => i + 2);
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
        {numberToCheck} has any other factors.
        <br />
        <strong className='text-foreground'>Pro Tip:</strong> We only need to check for factors up to half of the number. Any number bigger than {numberToCheck / 2} can't divide {numberToCheck} evenly!
      </p>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Number to Divide By</TableHead>
            <TableHead>Does it Divide {numberToCheck} Evenly?</TableHead>
            <TableHead className="text-right">Result</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {numbers.map((num) => (
            <TableRow key={num}>
              <TableCell className="font-medium">{num}</TableCell>
              <TableCell>
                <RadioGroup
                  value={userAnswers[num] || ''}
                  onValueChange={(value) => handleInputChange(num, value)}
                  className="flex gap-4"
                  disabled={isChecked && results[num] === true}
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="yes" id={`yes-${num}`} />
                    <Label htmlFor={`yes-${num}`}>Yes</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="no" id={`no-${num}`} />
                    <Label htmlFor={`no-${num}`}>No</Label>
                  </div>
                </RadioGroup>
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
