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
  const renderInput = () => {
    switch (question.type) {
      case 'multiple-choice':
        return (
          <RadioGroup
            value={userAnswer}
            onValueChange={onAnswerChange}
            className="mt-4 space-y-2"
            disabled={isCorrect}
          >
            {question.options.map((option) => (
              <div key={option} className="flex items-center space-x-2">
                <RadioGroupItem value={option} id={option} />
                <Label htmlFor={option} className="font-normal text-base">
                  {option}
                </Label>
              </div>
            ))}
          </RadioGroup>
        );
      case 'chart':
        // For chart questions, the "input" is the chart itself.
        // We show a disabled text input when the answer is correct for clarity.
         return isCorrect ? (
             <Input
                type="text"
                value={userAnswer}
                disabled={true}
                className="mt-4"
          />
          ) : null;
      default:
        return (
          <Input
            type={question.type}
            value={userAnswer}
            onChange={(e) => onAnswerChange(e.target.value)}
            placeholder="Type your answer here"
            disabled={isCorrect}
            className="mt-4"
          />
        );
    }
  };

  const renderChart = () => {
    if (question.type === 'chart') {
       return (
        <>
           <div className="my-4 h-64">
            <LessonBarChart
              data={question.data}
              onBarClick={isCorrect ? () => {} : onAnswerChange}
              selectedValue={userAnswer}
            />
          </div>
          <p className="font-code text-xl pt-2">{question.question}</p>
        </>
       );
    }
    // Render a reference chart for other question types if data is provided
    if (question.data) {
        return (
            <div className="my-4 h-64">
                <LessonBarChart 
                data={question.data} 
                onBarClick={() => {}} // No-op for reference charts
                selectedValue={null}
                />
            </div>
        )
    }
    return null;
  }

  return (
    <>
      <p className="font-code text-xl pt-2">{question.text}</p>
      {renderChart()}
      {renderInput()}
    </>
  );
}
