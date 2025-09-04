import type { LucideIcon } from 'lucide-react';
import {
  Calculator,
  DivideCircle,
  Baseline,
  Percent,
  Scaling,
  GitCompareArrows,
  Shapes,
  ScanLine,
  Play,
  Presentation,
  Gem,
  Square,
  Construction,
  FlipHorizontal,
  Binary,
} from 'lucide-react';

export type InteractiveHint =
  | {
      type: 'factor-checker';
      number: number;
    }
  | {
      type: 'pattern-visualizer';
      sequence: number[];
      operation: 'add' | 'subtract' | 'multiply' | 'divide';
      value: number;
    }
  | {
      type: 'shape-visualizer';
      shape: 'rectangle' | 'square';
      width: number;
      height: number;
      calculation: 'perimeter' | 'area';
    }
  | {
      type: 'symmetry-visualizer';
      shape: 'square' | 'letter-r';
    }
  | {
      type: 'fraction-visualizer';
      fraction1: { numerator: number; denominator: number };
      fraction2: { numerator: number; denominator: number };
      operation: 'add' | 'subtract';
    };


export type Question =
  | {
      type: 'text' | 'number';
      text: string;
      answer: string | string[];
      errorDescription: string;
      hint: string;
      interactiveHint?: never;
      data?: { name: string; value: number }[]; // For reference charts
    }
  | {
      type: 'chart';
      component: 'BarChart';
      text: string;
      data: { name: string; value: number }[];
      question: string;
      answer: string | string[];
      errorDescription: string;
      hint: string;
      interactiveHint?: never;
    }
  | {
      type: 'text' | 'number' | 'multiple-choice';
      text: string;
      options?: string[];
      answer: string | string[];
      errorDescription: string;
      hint: string;
      interactiveHint: InteractiveHint;
    }
  | {
      type: 'multiple-choice';
      text: string;
      options: string[];
      answer: string | string[];
      errorDescription: string;
      hint: string;
      interactiveHint?: never;
    };


export interface Lesson {
  slug: string;
  title: string;
  description: string;
  questions: Question[];
}

interface LessonInfo {
  slug: string;
  title: string;
  description: string;
}

export const lessons: LessonInfo[] = [
  {
    slug: 'patterns-in-mathematics',
    title: 'Patterns in Mathematics',
    description: 'Identify and create numeric and geometric patterns.',
  },
  {
    slug: 'lines-and-angles',
    title: 'Lines and Angles',
    description: 'Understand types of lines and angles.',
  },
  {
    slug: 'number-play',
    title: 'Number Play',
    description: 'Explore factors, multiples, and divisibility rules.',
  },
  {
    slug: 'data-handling-presentation',
    title: 'Data Handling',
    description: 'Learn to organize and interpret data.',
  },
  {
    slug: 'prime-time',
    title: 'Prime Time',
    description: 'Understand prime and composite numbers.',
  },
  {
    slug: 'perimeter-and-area',
    title: 'Perimeter and Area',
    description: 'Calculate the perimeter and area of shapes.',
  },
  {
    slug: 'fractions',
    title: 'Fractions',
    description: 'Master adding, subtracting, and comparing fractions.',
  },
  {
    slug: 'playing-with-constructions',
    title: 'Playing with Constructions',
    description: 'Use tools to construct geometric shapes.',
  },
  {
    slug: 'symmetry',
    title: 'Symmetry',
    description: 'Identify lines of symmetry in different figures.',
  },
  {
    slug: 'the-other-side-of-zero',
    title: 'The Other Side of Zero',
    description: 'Get to know integers and their operations.',
  },
  {
    slug: 'equations',
    title: 'Equations',
    description: 'Learn to solve simple algebraic equations.',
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
  'patterns-in-mathematics': Shapes,
  'lines-and-angles': ScanLine,
  'number-play': Play,
  'data-handling-presentation': Presentation,
  'prime-time': Gem,
  'perimeter-and-area': Square,
  'playing-with-constructions': Construction,
  symmetry: FlipHorizontal,
  'the-other-side-of-zero': Binary,
};

export function getIconForLesson(slug: string): LucideIcon {
  return icons[slug] || Calculator;
}

export async function getLessonBySlug(slug: string): Promise<Lesson | undefined> {
  const lessonInfo = lessons.find((l) => l.slug === slug);
  if (!lessonInfo) return undefined;

  try {
    const { default: questions } = await import(`@/data/lessons/${slug}.json`);
    return {
      ...lessonInfo,
      questions: questions as Question[],
    };
  } catch (e) {
    console.error(`Could not load lesson data for slug: ${slug}`, e);
    // Return lesson with empty questions if JSON is missing
    return {
      ...lessonInfo,
      questions: [],
    };
  }
}
