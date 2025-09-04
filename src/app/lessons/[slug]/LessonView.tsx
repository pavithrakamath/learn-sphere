'use client';

import type { Lesson, Question } from '@/lib/lessons';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useProgress } from '@/hooks/use-progress';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import Link from 'next/link';
import { CheckCircle2, XCircle, PartyPopper, Lightbulb, Bot } from 'lucide-react';
import { LessonBarChart } from './LessonBarChart';
import { getMistakeExplanation } from '@/app/actions';
import { Skeleton } from '@/components/ui/skeleton';

interface LessonViewProps {
  lesson: Lesson;
}

type AnswerStatus = 'correct' | 'incorrect' | 'unanswered';

export function LessonView({ lesson }: LessonViewProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [answerStatus, setAnswerStatus] = useState<AnswerStatus>('unanswered');
  const [hasMadeMistake, setHasMadeMistake] = useState(false);
  const [explanation, setExplanation] = useState('');
  const [isThinking, setIsThinking] = useState(false);


  const { addMistake, updateScore, markAsCompleted } = useProgress();

  if (lesson.questions.length === 0) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Coming Soon!</CardTitle>
            </CardHeader>
            <CardContent>
                <p>This lesson is being prepared. Please check back later!</p>
            </CardContent>
             <CardFooter>
                 <Button asChild variant="outline">
                    <Link href="/">Back to Lessons</Link>
                 </Button>
            </CardFooter>
        </Card>
    )
  }

  const currentQuestion = lesson.questions[currentQuestionIndex];
  const isLessonFinished = currentQuestionIndex >= lesson.questions.length;

  const handleCheckAnswer = () => {
    const isCorrect = Array.isArray(currentQuestion.answer)
      ? currentQuestion.answer.map(a => a.toLowerCase()).includes(userAnswer.trim().toLowerCase())
      : userAnswer.trim().toLowerCase() === currentQuestion.answer.toString().toLowerCase();


    if (isCorrect) {
      setAnswerStatus('correct');
      if (!hasMadeMistake) {
        updateScore(lesson.slug, 10);
      }
    } else {
      setAnswerStatus('incorrect');
      if (!hasMadeMistake) {
        addMistake(lesson.slug, currentQuestion.text, currentQuestion.errorDescription);
        setHasMadeMistake(true);
      }
    }
  };

  const handleNextQuestion = () => {
    const nextIndex = currentQuestionIndex + 1;
    if(nextIndex >= lesson.questions.length) {
      markAsCompleted(lesson.slug);
    }
    setCurrentQuestionIndex(nextIndex);
    setUserAnswer('');
    setAnswerStatus('unanswered');
    setHasMadeMistake(false);
    setExplanation('');
  };

  const handleTryAgain = () => {
    setUserAnswer('');
    setAnswerStatus('unanswered');
    setExplanation('');
  }

  const handleExplain = async () => {
    setIsThinking(true);
    setExplanation('');
    const result = await getMistakeExplanation(
      currentQuestion.text,
      userAnswer,
      Array.isArray(currentQuestion.answer) ? currentQuestion.answer.join(' or ') : currentQuestion.answer,
      currentQuestion.errorDescription
    );
    setExplanation(result.explanation);
    setIsThinking(false);
  }
  
  if (isLessonFinished) {
    return (
      <Card className="text-center">
        <CardHeader>
            <div className="mx-auto w-fit rounded-full bg-green-100 p-4">
                <PartyPopper className="h-12 w-12 text-green-600" />
            </div>
          <CardTitle className="mt-4 text-2xl font-bold">Lesson Complete!</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Great job! You've finished the {lesson.title} lesson.</p>
        </CardContent>
        <CardFooter className="flex-col gap-4">
          <Button onClick={() => {
              setCurrentQuestionIndex(0);
              setAnswerStatus('unanswered');
              setHasMadeMistake(false);
              setExplanation('');
            }}>Try Again</Button>
          <Button asChild variant="outline">
            <Link href="/">Choose Another Lesson</Link>
          </Button>
        </CardFooter>
      </Card>
    );
  }

  const renderQuestion = (question: Question) => {
    switch (question.type) {
      case 'chart':
        return (
          <>
            <p className="font-code text-xl pt-2">{question.text}</p>
            <div className="my-4 h-64">
              <LessonBarChart data={question.data} />
            </div>
            <p className="font-code text-xl pt-2">{question.question}</p>
          </>
        )
      default:
        return <p className="font-code text-xl pt-2">{question.text}</p>
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl font-semibold">Question {currentQuestionIndex + 1}</CardTitle>
        {renderQuestion(currentQuestion)}
      </CardHeader>
      <CardContent>
        <div className="flex gap-2">
          <Input
            type={currentQuestion.type === 'chart' ? 'text' : currentQuestion.type}
            value={userAnswer}
            onChange={(e) => setUserAnswer(e.target.value)}
            placeholder="Type your answer here"
            disabled={answerStatus === 'correct'}
            onKeyDown={(e) => e.key === 'Enter' && answerStatus !== 'correct' && handleCheckAnswer()}
          />
          {answerStatus === 'unanswered' && (
            <Button onClick={handleCheckAnswer}>Check</Button>
          )}
          {answerStatus === 'incorrect' && (
             <Button onClick={handleTryAgain} variant="outline">Try Again</Button>
          )}
        </div>
        
        {answerStatus === 'correct' && (
             <Alert variant="default" className="mt-4 border-green-500 bg-green-50 text-green-800">
                <CheckCircle2 className="h-4 w-4 !text-green-600" />
                <AlertTitle>Correct!</AlertTitle>
                <AlertDescription>Great job! You got it right.</AlertDescription>
             </Alert>
        )}
        
        {answerStatus === 'incorrect' && (
             <Alert variant="destructive" className="mt-4">
                 <XCircle className="h-4 w-4" />
                <AlertTitle>Not quite!</AlertTitle>
                <AlertDescription>That's okay, learning is about trying. Give it another shot, or ask for a guide.</AlertDescription>
             </Alert>
        )}

        {answerStatus === 'incorrect' && (
          <div className="mt-4 flex gap-2">
            <Button onClick={handleExplain} variant="secondary" disabled={isThinking}>
              <Bot className="mr-2 h-4 w-4" />
              Guide Me
            </Button>
            {currentQuestion.hint && (
              <Button variant="outline" onClick={() => setExplanation(currentQuestion.hint)}>
                <Lightbulb className="mr-2 h-4 w-4" />
                Show Hint
              </Button>
            )}
          </div>
        )}

        {(isThinking || explanation) && (
            <Card className="mt-6 bg-primary/10">
                <CardHeader>
                    <CardTitle className="flex items-center text-primary-foreground">
                        <Bot className="mr-2 h-5 w-5 text-primary" />
                        Step-by-step Guide
                    </CardTitle>
                </CardHeader>
                <CardContent>
                  {isThinking ? (
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-full" />
                       <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-3/4" />
                    </div>
                  ) : (
                    <p className="text-muted-foreground whitespace-pre-wrap">{explanation}</p>
                  )}
                </CardContent>
            </Card>
        )}


      </CardContent>
      <CardFooter>
        {answerStatus === 'correct' && (
          <Button onClick={handleNextQuestion} className="ml-auto bg-accent hover:bg-accent/90">Next Question</Button>
        )}
      </CardFooter>
    </Card>
  );
}
