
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
  Book,
  Atom,
  Wind,
  Projector,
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
      shape: 'square' | 'letter-r' | 'rectangle' | 'pinwheel' | 'equilateral-triangle' | 'letter-j';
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
      image?: {
        src: string;
        alt: string;
        'data-ai-hint'?: string;
      }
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
      image?: {
        src: string;
        alt: string;
        'data-ai-hint'?: string;
      }
    }
  | {
      type: 'match-the-following';
      text: string;
      stems: string[];
      options: string[];
      answer: Record<string, string>;
      errorDescription: string;
      hint: string;
      interactiveHint?: never;
    }
  | {
      type: 'assertion-reasoning';
      assertion: string;
      reason: string;
      answer: 'A' | 'B' | 'C' | 'D';
      errorDescription: string;
      hint: string;
      interactiveHint?: never;
    };


export interface Lesson {
  slug: string;
  title: string;
  description: string;
  subject: string;
  questions: Question[];
}

const icons: Record<string, LucideIcon> = {
  // Math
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
  // Science
  'diversity-in-the-living-world': Leaf,
  'exploring-magnets': Magnet,
  'materials-around-us': Wind,
  'methods-of-separation': Beaker,
  'living-creatures': Dna,
  'light-mirrors-and-lenses': Projector,
  'the-invisible-living-world': Dna,
};

const subjects = {
    math: {
        name: 'Mathematics',
        icon: Book,
        lessons: [
            'equations', 'fractions', 'decimals', 'percentages', 'ratios', 'unit-conversions',
            'patterns-in-mathematics', 'lines-and-angles', 'playing-with-numbers', 'data-handling',
            'prime-and-composite-numbers', 'perimeter-and-area', 'playing-with-constructions',
            'symmetry', 'the-other-side-of-zero', 'basic-geometrical-ideas', 'understanding-elementary-shapes'
        ]
    },
    science: {
        name: 'Science',
        icon: Atom,
        lessons: [
            'living-creatures', 'diversity-in-the-living-world', 'exploring-magnets', 'materials-around-us',
            'methods-of-separation', 'light-mirrors-and-lenses', 'the-invisible-living-world'
        ]
    }
}

export function getIconForLesson(slug: string): LucideIcon {
  return icons[slug] || Calculator;
}

export function getSubjects() {
    return Object.keys(subjects).map(slug => ({
        slug,
        ...subjects[slug as keyof typeof subjects]
    }));
}

export function getSubjectBySlug(slug: string) {
    const subjectData = subjects[slug as keyof typeof subjects];
    if (!subjectData) return null;
    return {
        slug,
        ...subjectData
    }
}

const lessonsDirectory = path.join(process.cwd(), 'src/data/lessons');

export async function getAllLessons(): Promise<Omit<Lesson, 'questions' | 'subject'>[]> {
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

export async function getLessonsBySubject(subjectSlug: string): Promise<Omit<Lesson, 'questions' | 'subject'>[]> {
    const subject = getSubjectBySlug(subjectSlug);
    if (!subject) return [];

    try {
        const lessons = await Promise.all(
            subject.lessons.map(async (lessonSlug) => {
                const filePath = path.join(lessonsDirectory, `${lessonSlug}.json`);
                try {
                    const fileContents = await fs.readFile(filePath, 'utf8');
                    const data = JSON.parse(fileContents);
                    return {
                        slug: lessonSlug,
                        title: data.title,
                        description: data.description,
                    };
                } catch (readError) {
                    console.error(`Error reading lesson file ${lessonSlug}.json:`, readError);
                    return {
                        slug: lessonSlug,
                        title: 'Error Loading Lesson',
                        description: 'Could not load lesson data.',
                    }
                }
            })
        );
        return lessons;
    } catch(error) {
        console.error(`Error reading lessons for subject ${subjectSlug}:`, error);
        return [];
    }
}


export async function getLessonBySlug(slug: string): Promise<Lesson | undefined> {
  const filePath = path.join(lessonsDirectory, `${slug}.json`);
  try {
    const fileContents = await fs.readFile(filePath, 'utf8');
    const data = JSON.parse(fileContents);

    let subjectSlug = '';
    for (const key in subjects) {
        if (subjects[key as keyof typeof subjects].lessons.includes(slug)) {
            subjectSlug = key;
            break;
        }
    }

    return {
      slug,
      title: data.title,
      description: data.description,
      questions: data.questions as Question[],
      subject: subjectSlug,
    };
  } catch (e) {
    console.error(`Could not load lesson data for slug: ${slug}`, e);
    return undefined;
  }
}

export async function generateStaticParams() {
    const lessons = await getAllLessons();
    return lessons.map((lesson) => ({
      slug: lesson.slug,
    }));
}
