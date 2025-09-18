
'use client';

import type { Lesson, Question } from '@/lib/lessons';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useProgress } from '@/hooks/use-progress';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import Link from 'next/link';
import { CheckCircle2, XCircle, PartyPopper, Lightbulb } from 'lucide-react';
import { FactorChecker } from './FactorChecker';
import { QuestionRenderer } from './QuestionRenderer';
import { PatternVisualizer } from './PatternVisualizer';
import { ShapeVisualizer } from './ShapeVisualizer';
import { SymmetryVisualizer } from './SymmetryVisualizer';
import { FractionVisualizer } from './FractionVisualizer';
import { CollatzVisualizer } from './CollatzVisualizer';

interface LessonViewProps {
  lesson: Omit<Lesson, 'subject'>;
  subjectSlug: string;
}

type AnswerStatus = 'correct' | 'incorrect' | 'unanswered';

// Function to shuffle an array
function shuffleArray<T>(array: T[]): T[] {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}


export function LessonView({ lesson, subjectSlug }: LessonViewProps) {
  const [shuffledQuestions, setShuffledQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [answerStatus, setAnswerStatus] = useState<AnswerStatus>('unanswered');
  const [hasMadeMistake, setHasMadeMistake] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);

  const { addMistake, updateScore, markAsCompleted } = useProgress();

  useEffect(() => {
    if (lesson.questions && lesson.questions.length > 0) {
      setShuffledQuestions(shuffleArray(lesson.questions));
    }
  }, [lesson.questions]);

  const resetLesson = () => {
    setShuffledQuestions(shuffleArray(lesson.questions));
    setCurrentQuestionIndex(0);
    setUserAnswer('');
    setAnswerStatus('unanswered');
    setHasMadeMistake(false);
    setShowExplanation(false);
  }

  if (!shuffledQuestions || shuffledQuestions.length === 0) {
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
                    <Link href={`/${subjectSlug}`}>Back to Lessons</Link>
                 </Button>
            </CardFooter>
        </Card>
    )
  }

  const currentQuestion = shuffledQuestions[currentQuestionIndex];
  const isLessonFinished = currentQuestionIndex >= shuffledQuestions.length;

  const handleCheckAnswer = () => {
    let isCorrect = false;

    if (currentQuestion.type === 'match-the-following') {
        const userAnswers = userAnswer ? JSON.parse(userAnswer) : {};
        isCorrect = Object.keys(currentQuestion.answer).every(
            stem => userAnswers[stem] === currentQuestion.answer[stem]
        );
    } else {
        const correctAnswer = Array.isArray(currentQuestion.answer)
            ? currentQuestion.answer.map(a => a.toString().toLowerCase())
            : [currentQuestion.answer.toString().toLowerCase()];
        isCorrect = correctAnswer.includes(userAnswer.trim().toLowerCase());
    }

    setShowExplanation(true);
    if (isCorrect) {
      setAnswerStatus('correct');
      if (!hasMadeMistake) {
        updateScore(lesson.slug, 10);
      }
    } else {
      setAnswerStatus('incorrect');
      const questionText = currentQuestion.type === 'assertion-reasoning' ? `Assertion: ${currentQuestion.assertion}` : currentQuestion.text;
      if (!hasMadeMistake) {
        addMistake(lesson.slug, questionText || "Match the following", currentQuestion.errorDescription);
        setHasMadeMistake(true);
      }
    }
  };

  const handleNextQuestion = () => {
    const nextIndex = currentQuestionIndex + 1;
    if(nextIndex >= shuffledQuestions.length) {
      markAsCompleted(lesson.slug);
    }
    setCurrentQuestionIndex(nextIndex);
    setUserAnswer('');
    setAnswerStatus('unanswered');
    setHasMadeMistake(false);
    setShowExplanation(false);
  };

  const handleTryAgain = () => {
    setUserAnswer('');
    setAnswerStatus('unanswered');
    setShowExplanation(false);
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
          <Button onClick={resetLesson}>Try Again</Button>
          <Button asChild variant="outline">
            <Link href={`/${subjectSlug}`}>Choose Another Lesson</Link>
          </Button>
        </CardFooter>
      </Card>
    );
  }

  const renderExplanation = () => {
    if (currentQuestion.interactiveHint) {
      switch(currentQuestion.interactiveHint.type) {
        case 'factor-checker':
          return <FactorChecker numberToCheck={currentQuestion.interactiveHint.number} />;
        case 'pattern-visualizer':
          return <PatternVisualizer {...currentQuestion.interactiveHint} />;
        case 'shape-visualizer':
            return <ShapeVisualizer {...currentQuestion.interactiveHint} />;
        case 'symmetry-visualizer':
            return <SymmetryVisualizer {...currentQuestion.interactiveHint} />;
        case 'fraction-visualizer':
            return <FractionVisualizer {...currentQuestion.interactiveHint} />;
        case 'collatz-visualizer':
            return <CollatzVisualizer {...currentQuestion.interactiveHint} />;
        default:
          return null;
      }
    }

    const title = answerStatus === 'correct' ? "Here's how we got that!" : "Let's think about this...";

    return (
      <Card className="mt-6 bg-primary/10">
          <CardHeader>
              <CardTitle className="flex items-center text-primary-foreground">
                  <Lightbulb className="mr-2 h-5 w-5 text-primary" />
                  {title}
              </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground whitespace-pre-wrap">{currentQuestion.hint}</p>
          </CardContent>
      </Card>
    );
  }

  const checkIsAnswered = () => {
    if (!userAnswer) return false;
    if (currentQuestion.type === 'match-the-following') {
        const userAnswers = JSON.parse(userAnswer);
        return Object.keys(userAnswers).length === currentQuestion.stems.length;
    }
    return userAnswer.trim() !== '';
  }

  const isAnswered = checkIsAnswered();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl font-semibold">Question {currentQuestionIndex + 1}</CardTitle>
      </CardHeader>
      <CardContent>
        <QuestionRenderer 
          question={currentQuestion}
          userAnswer={userAnswer}
          onAnswerChange={setUserAnswer}
          isCorrect={answerStatus === 'correct'}
        />
        
        <div className="mt-4 flex gap-2">
          {answerStatus === 'unanswered' && (
            <Button onClick={handleCheckAnswer} disabled={!isAnswered}>Check</Button>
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
                <AlertDescription>That's okay, learning is about trying. Have a look at the section below and give it another shot.</AlertDescription>
             </Alert>
        )}

        {showExplanation && renderExplanation()}

      </CardContent>
      <CardFooter>
        {answerStatus === 'correct' && (
          <Button onClick={handleNextQuestion} className="ml-auto bg-accent hover:bg-accent/90">Next Question</Button>
        )}
      </CardFooter>
    </Card>
  );
}
