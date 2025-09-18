
'use client';

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableRow } from '@/components/ui/table';

interface MatchTheFollowingProps {
  stems: string[];
  options: string[];
  userAnswers: Record<string, string>;
  onAnswerChange: (stem: string, option: string) => void;
  isCorrect: boolean;
  correctAnswers?: Record<string, string>;
}

export function MatchTheFollowing({
  stems,
  options,
  userAnswers,
  onAnswerChange,
  isCorrect,
  correctAnswers
}: MatchTheFollowingProps) {
  return (
    <Table className="mt-4">
      <TableBody>
        {stems.map((stem) => (
          <TableRow key={stem}>
            <TableCell className="font-medium w-1/2">{stem}</TableCell>
            <TableCell>
              <Select
                value={userAnswers[stem] || ''}
                onValueChange={(value) => onAnswerChange(stem, value)}
                disabled={isCorrect}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select a match..." />
                </SelectTrigger>
                <SelectContent>
                  {options.map((option) => (
                    <SelectItem key={option} value={option}>
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </TableCell>
            {isCorrect && correctAnswers && (
                 <TableCell className="text-right">
                    {userAnswers[stem] === correctAnswers[stem] ? '✅' : `❌ (Correct: ${correctAnswers[stem]})`}
                </TableCell>
            )}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
