
'use client';

import type { Question } from '@/lib/lessons';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { LessonBarChart } from './LessonBarChart';
import { MatchTheFollowing } from './MatchTheFollowing';
import Image from 'next/image';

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

  const handleMatchChange = (stem: string, option: string) => {
    const currentAnswers = userAnswer ? JSON.parse(userAnswer) : {};
    const newAnswers = { ...currentAnswers, [stem]: option };
    onAnswerChange(JSON.stringify(newAnswers));
  };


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
      case 'assertion-reasoning':
        return (
          <RadioGroup
            value={userAnswer}
            onValueChange={onAnswerChange}
            className="mt-4 space-y-2"
            disabled={isCorrect}
          >
            <div className="flex items-center space-x-2">
                <RadioGroupItem value="A" id="A" />
                <Label htmlFor="A" className='font-normal'>Both Assertion and Reason are correct, and Reason is the correct explanation for Assertion.</Label>
            </div>
             <div className="flex items-center space-x-2">
                <RadioGroupItem value="B" id="B" />
                <Label htmlFor="B" className='font-normal'>Both Assertion and Reason are correct, but Reason is not the correct explanation for Assertion.</Label>
            </div>
             <div className="flex items-center space-x-2">
                <RadioGroupItem value="C" id="C" />
                <Label htmlFor="C" className='font-normal'>Assertion is correct, but Reason is incorrect.</Label>
            </div>
             <div className="flex items-center space-x-2">
                <RadioGroupItem value="D" id="D" />
                <Label htmlFor="D" className='font-normal'>Both Assertion and Reason are incorrect.</Label>
            </div>
          </RadioGroup>
        );
      case 'match-the-following':
         const userAnswers = userAnswer ? JSON.parse(userAnswer) : {};
        return (
            <MatchTheFollowing 
                stems={question.stems}
                options={question.options}
                userAnswers={userAnswers}
                onAnswerChange={handleMatchChange}
                isCorrect={isCorrect}
                correctAnswers={question.answer}
            />
        )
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
  
  const renderText = () => {
    if (question.type === 'assertion-reasoning') {
        return (
            <>
                <p className="font-code text-lg pt-2"><strong className='font-bold'>Assertion:</strong> {question.assertion}</p>
                <p className="font-code text-lg pt-2"><strong className='font-bold'>Reason:</strong> {question.reason}</p>
            </>
        )
    }
     if (question.type !== 'chart') {
         return <p className="font-code text-xl pt-2">{question.text}</p>
     }
     return null;
  }
  
   const renderImage = () => {
    if (question.image) {
      return (
        <div className="my-4 relative h-64">
          <Image
            src={question.image.src}
            alt={question.image.alt}
            fill
            className="object-contain rounded-md"
            data-ai-hint={question.image['data-ai-hint']}
          />
        </div>
      );
    }
    return null;
  };

  return (
    <>
      {renderText()}
      {renderImage()}
      {renderChart()}
      {renderInput()}
    </>
  );
}
