import type { LucideIcon } from 'lucide-react';
import {
  Calculator,
  DivideCircle,
  Baseline,
  Percent,
  Scaling,
  GitCompareArrows,
} from 'lucide-react';

export interface Lesson {
  slug: string;
  title: string;
  description: string;
  questions: Question[];
}

export interface Question {
  text: string;
  type: 'text' | 'number';
  answer: string | string[];
  errorDescription: string;
}

interface LessonInfo {
  slug: string;
  title: string;
  description: string;
}

export const lessons: LessonInfo[] = [
  {
    slug: 'equations',
    title: 'Equations',
    description: 'Learn to solve simple algebraic equations.',
  },
  {
    slug: 'fractions',
    title: 'Fractions',
    description: 'Master adding, subtracting, and comparing fractions.',
  },
  {
    slug: 'decimals',
    title: 'Decimals',
    description: 'Understand decimal places and operations.',
  },
  {
    slug: 'percentages',
    title: 'Percentages',
    description: 'Convert between fractions, decimals, and percentages.',
  },
  {
    slug: 'ratios',
    title: 'Ratios',
    description: 'Explore the relationship between different quantities.',
  },
  {
    slug: 'unit-conversions',
    title: 'Unit Conversions',
    description: 'Practice converting between different units of measurement.',
  },
];

const icons: Record<string, LucideIcon> = {
  equations: Calculator,
  fractions: DivideCircle,
  decimals: Baseline,
  percentages: Percent,
  ratios: Scaling,
  'unit-conversions': GitCompareArrows,
};

export function getIconForLesson(slug: string): LucideIcon {
  return icons[slug] || Calculator;
}

const lessonDetails: Record<string, Question[]> = {
  fractions: [
    {
      text: 'What is 1/2 + 1/4?',
      type: 'text',
      answer: ['3/4', '0.75'],
      errorDescription:
        'The student struggled to add fractions with unlike denominators. They might need a reminder on finding a common denominator.',
    },
    {
      text: 'Which fraction is larger: 2/3 or 3/5?',
      type: 'text',
      answer: ['2/3'],
      errorDescription:
        'The student had trouble comparing fractions. A visual method or finding a common denominator would be helpful.',
    },
  ],
  equations: [
    {
      text: 'If x + 5 = 12, what is x?',
      type: 'number',
      answer: ['7'],
      errorDescription: 'The student needs help with isolating the variable in a simple one-step equation.',
    }
  ],
  // Add more questions for other lessons here
};

export function getLessonBySlug(slug: string): Lesson | undefined {
  const lessonInfo = lessons.find((l) => l.slug === slug);
  if (!lessonInfo) return undefined;

  return {
    ...lessonInfo,
    questions: lessonDetails[slug] || [],
  };
}
