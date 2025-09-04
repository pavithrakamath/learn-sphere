'use client';

import type { Lesson } from '@/lib/lessons';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useProgress } from '@/hooks/use-progress';
import { PersonalizedHint } from '@/components/PersonalizedHint';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import Link from 'next/link';
import { CheckCircle2, XCircle, PartyPopper } from 'lucide-react';
import { ConceptExplainer } from '@/components/ConceptExplainer';

interface LessonViewProps {
  lesson: Lesson;
}

type AnswerStatus = 'correct' | 'incorrect' | 'unanswered';

export function LessonView({ lesson }: LessonViewProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [answerStatus, setAnswerStatus] = useState<AnswerStatus>('unanswered');
  const [showHint, setShowHint] = useState(false);
  const [showConcept, setShowConcept] = useState(false);

  const { addMistake, updateScore, getPastErrors, markAsCompleted } = useProgress();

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
      updateScore(lesson.slug, 10);
      setShowHint(false);
      setShowConcept(false);
    } else {
      setAnswerStatus('incorrect');
      addMistake(lesson.slug, currentQuestion.text, currentQuestion.errorDescription);
      setShowHint(true);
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
    setShowHint(false);
    setShowConcept(false);
  };
  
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
          <Button onClick={() => setCurrentQuestionIndex(0)}>Try Again</Button>
          <Button asChild variant="outline">
            <Link href="/">Choose Another Lesson</Link>
          </Button>
        </CardFooter>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl font-semibold">Question {currentQuestionIndex + 1}</CardTitle>
        <p className="font-code text-xl pt-2">{currentQuestion.text}</p>
      </CardHeader>
      <CardContent>
        <div className="flex gap-2">
          <Input
            type={currentQuestion.type}
            value={userAnswer}
            onChange={(e) => setUserAnswer(e.target.value)}
            placeholder="Type your answer here"
            disabled={answerStatus !== 'unanswered'}
            onKeyDown={(e) => e.key === 'Enter' && answerStatus === 'unanswered' && handleCheckAnswer()}
          />
          {answerStatus === 'unanswered' && (
            <Button onClick={handleCheckAnswer}>Check</Button>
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
                <AlertDescription>That's okay, learning is about trying. Here's a hint to help.
                <br />
                 <Button variant="link" className="p-0 h-auto text-destructive font-bold" onClick={() => setShowConcept(true)}>
                    Need a refresher? Click to explain the concept.
                  </Button>
                </AlertDescription>
             </Alert>
        )}

        {showConcept && <ConceptExplainer concept={currentQuestion.errorDescription} />}

        {showHint && !showConcept && (
            <PersonalizedHint lessonName={lesson.title} studentPastErrors={getPastErrors(lesson.slug)} />
        )}
      </CardContent>
      <CardFooter>
        {answerStatus !== 'unanswered' && (
          <Button onClick={handleNextQuestion} className="ml-auto bg-accent hover:bg-accent/90">Next Question</Button>
        )}
      </CardFooter>
    </Card>
  );
}
