'use client';

import type { Question } from '@/lib/lessons';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { LessonBarChart } from './LessonBarChart';

interface QuestionRendererProps {
  question: Question;
  userAnswer: string;
  onAnswerChange: (answer: string) => void;
  isCorrect: boolean;
}

export function QuestionRenderer({
  question,
  userAnswer,
  onAnswerChange,
  isCorrect,
}: QuestionRendererProps) {
  switch (question.type) {
    case 'chart':
      return (
        <>
          <p className="font-code text-xl pt-2">{question.text}</p>
          <div className="my-4 h-64">
            <LessonBarChart 
              data={question.data} 
              onBarClick={isCorrect ? () => {} : onAnswerChange} 
              selectedValue={userAnswer}
            />
          </div>
          <p className="font-code text-xl pt-2">{question.question}</p>
          {isCorrect && (
             <Input
                type="text"
                value={userAnswer}
                disabled={true}
                className="mt-4"
          />
          )}
        </>
      );
    case 'multiple-choice':
      return (
        <>
          <p className="font-code text-xl pt-2">{question.text}</p>
          <RadioGroup
            value={userAnswer}
            onValueChange={onAnswerChange}
            className="mt-4 space-y-2"
            disabled={isCorrect}
          >
            {question.options.map((option) => (
              <div key={option} className="flex items-center space-x-2">
                <RadioGroupItem value={option} id={option} />
                <Label htmlFor={option} className="font-normal text-base">{option}</Label>
              </div>
            ))}
          </RadioGroup>
        </>
      );
    default:
      return (
        <>
          <p className="font-code text-xl pt-2">{question.text}</p>
          <Input
            type={question.type}
            value={userAnswer}
            onChange={(e) => onAnswerChange(e.target.value)}
            placeholder="Type your answer here"
            disabled={isCorrect}
            className="mt-4"
          />
        </>
      );
  }
}
