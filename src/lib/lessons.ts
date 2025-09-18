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
  Leaf,
  Magnet,
  FlaskConical,
  Beaker,
  Dna,
} from 'lucide-react';
import fs from 'fs/promises';
import path from 'path';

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
      shape: 'square' | 'letter-r' | 'rectangle' | 'pinwheel' | 'equilateral-triangle';
    }
  | {
      type: 'fraction-visualizer';
      fraction1: { numerator: number; denominator: number };
      fraction2: { numerator: number; denominator: number };
      operation: 'add' | 'subtract';
    }
  | {
      type: 'collatz-visualizer';
      startingNumber: number;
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
  'diversity-in-the-living-world': Leaf,
  'exploring-magnets': Magnet,
  'materials-around-us': FlaskConical,
  'methods-of-separation': Beaker,
  'living-creatures': Dna,
};

export function getIconForLesson(slug: string): LucideIcon {
  return icons[slug] || Calculator;
}

const lessonsDirectory = path.join(process.cwd(), 'src/data/lessons');

export async function getAllLessons(): Promise<Omit<Lesson, 'questions'>[]> {
  try {
    const filenames = await fs.readdir(lessonsDirectory);
    const lessonFiles = filenames.filter((filename) => filename.endsWith('.json'));

    const lessons = await Promise.all(
      lessonFiles.map(async (filename) => {
        const filePath = path.join(lessonsDirectory, filename);
        const fileContents = await fs.readFile(filePath, 'utf8');
        const data = JSON.parse(fileContents);
        const slug = filename.replace(/\.json$/, '');
        return {
          slug,
          title: data.title,
          description: data.description,
        };
      })
    );

    return lessons;
  } catch (error) {
    console.error('Error reading lessons directory:', error);
    return [];
  }
}


export async function getLessonBySlug(slug: string): Promise<Lesson | undefined> {
  const filePath = path.join(lessonsDirectory, `${slug}.json`);
  try {
    const fileContents = await fs.readFile(filePath, 'utf8');
    const data = JSON.parse(fileContents);
    return {
      slug,
      title: data.title,
      description: data.description,
      questions: data.questions as Question[],
    };
  } catch (e) {
    console.error(`Could not load lesson data for slug: ${slug}`, e);
    return undefined;
  }
}
