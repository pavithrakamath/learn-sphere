'use client';

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
  useCallback,
} from 'react';

const STORAGE_KEY = 'learn-sphere-progress';

interface Mistake {
  question: string;
  errorDescription: string;
  timestamp: number;
}

interface LessonProgress {
  score: number;
  completed: boolean;
  mistakes: Mistake[];
}

interface ProgressData {
  [lessonSlug: string]: LessonProgress;
}

interface ProgressContextType {
  progress: ProgressData;
  addMistake: (
    lessonSlug: string,
    question: string,
    errorDescription: string
  ) => void;
  updateScore: (lessonSlug: string, newScore: number) => void;
  markAsCompleted: (lessonSlug: string) => void;
  getLessonProgress: (lessonSlug: string) => LessonProgress | undefined;
  getPastErrors: (lessonSlug: string) => string;
}

const ProgressContext = createContext<ProgressContextType | null>(null);

export const ProgressProvider = ({ children }: { children: ReactNode }) => {
  const [progress, setProgress] = useState<ProgressData>({});
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const savedProgress = window.localStorage.getItem(STORAGE_KEY);
      if (savedProgress) {
        setProgress(JSON.parse(savedProgress));
      }
    } catch (error) {
      console.error('Failed to load progress from localStorage', error);
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
      } catch (error) {
        console.error('Failed to save progress to localStorage', error);
      }
    }
  }, [progress, isLoaded]);

  const getLessonProgress = useCallback((lessonSlug: string) => {
    return progress[lessonSlug];
  }, [progress]);

  const getPastErrors = useCallback((lessonSlug: string) => {
    const lessonProgress = progress[lessonSlug];
    if (!lessonProgress || lessonProgress.mistakes.length === 0) {
      return "No past errors recorded for this lesson.";
    }
    // Return a summary of the last few mistakes
    return lessonProgress.mistakes
      .slice(-3)
      .map(m => `On question "${m.question}", the student had this issue: ${m.errorDescription}`)
      .join('\n');
  }, [progress]);


  const updateLessonState = (
    lessonSlug: string,
    updates: Partial<LessonProgress>
  ) => {
    setProgress((prev) => ({
      ...prev,
      [lessonSlug]: {
        ...prev[lessonSlug],
        score: prev[lessonSlug]?.score || 0,
        completed: prev[lessonSlug]?.completed || false,
        mistakes: prev[lessonSlug]?.mistakes || [],
        ...updates,
      },
    }));
  };

  const addMistake = (
    lessonSlug: string,
    question: string,
    errorDescription: string
  ) => {
    const newMistake: Mistake = {
      question,
      errorDescription,
      timestamp: Date.now(),
    };
    const currentMistakes = progress[lessonSlug]?.mistakes || [];
    updateLessonState(lessonSlug, {
      mistakes: [...currentMistakes, newMistake],
    });
  };

  const updateScore = (lessonSlug: string, scoreIncrement: number) => {
    const currentScore = progress[lessonSlug]?.score || 0;
    updateLessonState(lessonSlug, { score: currentScore + scoreIncrement });
  };

  const markAsCompleted = (lessonSlug: string) => {
    updateLessonState(lessonSlug, { completed: true });
  };

  return (
    <ProgressContext.Provider
      value={{
        progress,
        addMistake,
        updateScore,
        markAsCompleted,
        getLessonProgress,
        getPastErrors
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
};

export const useProgress = () => {
  const context = useContext(ProgressContext);
  if (context === null) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return context;
};
