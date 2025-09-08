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
  PenTool,
  Puzzle,
  Ruler,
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
    slug: 'playing-with-numbers',
    title: 'Playing with Numbers',
    description: 'Explore factors, multiples, and divisibility rules.',
  },
  {
    slug: 'prime-and-composite-numbers',
    title: 'Prime & Composite Numbers',
    description: 'Learn the difference between prime and composite numbers.',
  },
   {
    slug: 'patterns-in-mathematics',
    title: 'Patterns in Mathematics',
    description: 'Recognize and create patterns in numbers and shapes.',
  },
  {
    slug: 'basic-geometrical-ideas',
    title: 'Basic Geometrical Ideas',
    description: 'Understand points, lines, curves, and angles.',
  },
   {
    slug: 'understanding-elementary-shapes',
    title: 'Understanding Elementary Shapes',
    description: 'Learn about different angles and triangles.',
  },
  {
    slug: 'the-other-side-of-zero',
    title: 'Integers',
    description: 'Get to know integers and their operations.',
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
    slug: 'data-handling',
    title: 'Data Handling',
    description: 'Learn to organize and interpret data.',
  },
  {
    slug: 'perimeter-and-area',
    title: 'Perimeter and Area',
    description: 'Calculate the perimeter and area of shapes.',
  },
  {
    slug: 'equations',
    title: 'Algebra',
    description: 'Learn to solve simple algebraic equations.',
  },
  {
    slug: 'ratios',
    title: 'Ratio and Proportion',
    description: 'Explore the relationship between different quantities.',
  },
  {
    slug: 'symmetry',
    title: 'Symmetry',
    description: 'Identify lines of symmetry in different figures.',
  },
   {
    slug: 'playing-with-constructions',
    title: 'Practical Geometry',
    description: 'Use tools to construct geometric shapes.',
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
  'playing-with-numbers': Play,
  'data-handling': Presentation,
  'prime-and-composite-numbers': Gem,
  'perimeter-and-area': Ruler,
  'playing-with-constructions': Construction,
  symmetry: FlipHorizontal,
  'the-other-side-of-zero': Binary,
  'basic-geometrical-ideas': PenTool,
  'understanding-elementary-shapes': Puzzle,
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
