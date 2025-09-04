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

export type Question =
  | {
      type: 'text' | 'number';
      text: string;
      answer: string | string[];
      errorDescription: string;
      hint: string;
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

const lessonDetails: Record<string, Question[]> = {
  fractions: [
    {
      text: 'What is 1/2 + 1/4?',
      type: 'text',
      answer: ['3/4', '0.75'],
      errorDescription:
        'The student struggled to add fractions with unlike denominators. They might need a reminder on finding a common denominator.',
      hint: 'To add fractions with different denominators, you first need to find a common denominator. In this case, the smallest number that both 2 and 4 go into is 4.',
    },
    {
      text: 'Which fraction is larger: 2/3 or 3/5?',
      type: 'text',
      answer: ['2/3'],
      errorDescription:
        'The student had trouble comparing fractions. A visual method or finding a common denominator would be helpful.',
      hint: 'To compare fractions, find a common denominator. The least common multiple of 3 and 5 is 15. Convert both fractions to have a denominator of 15.',
    },
    {
      text: 'What is 5/6 - 1/3?',
      type: 'text',
      answer: ['3/6', '1/2', '0.5'],
      errorDescription:
        'The student needs practice subtracting fractions with different denominators. Remind them to find a common denominator first.',
      hint: 'Find a common denominator for 6 and 3. Then, subtract the numerators.',
    },
  ],
  equations: [
    {
      text: 'If x + 5 = 12, what is x?',
      type: 'number',
      answer: ['7'],
      errorDescription:
        'The student needs help with isolating the variable in a simple one-step equation.',
      hint: 'To find x, you need to get it by itself on one side of the equation. What can you do to both sides to remove the "+ 5"?',
    },
    {
      text: 'Solve for y: 3y = 21',
      type: 'number',
      answer: ['7'],
      errorDescription:
        'The student seems to be having trouble with division to solve for a variable. They might be trying to subtract instead.',
      hint: 'The expression "3y" means 3 times y. To solve for y, you need to do the opposite of multiplication.',
    },
  ],
  'patterns-in-mathematics': [
    {
      text: 'What is the next number in the sequence: 2, 4, 6, 8, ...?',
      type: 'number',
      answer: ['10'],
      errorDescription:
        'The student is having trouble identifying the simple arithmetic progression (adding 2). They may not be looking for the relationship between consecutive numbers.',
      hint: 'Look at the difference between each number in the sequence. Is it the same?',
    },
    {
      text: 'Describe the pattern: 1, 4, 9, 16, ...',
      type: 'text',
      answer: ['square numbers', 'squares of consecutive integers'],
      errorDescription:
        'The student may not recognize the pattern of perfect squares. Prompt them to think about multiplying a number by itself.',
      hint: 'Think about what happens when you multiply a number by itself. 1x1=?, 2x2=?, 3x3=?',
    },
  ],
  'lines-and-angles': [
    {
      text: 'An angle that is exactly 90 degrees is called a ___ angle.',
      type: 'text',
      answer: ['right'],
      errorDescription:
        'The student needs to memorize the basic terminology for angles (acute, obtuse, right).',
      hint: 'This type of angle is often found in the corners of squares and rectangles.',
    },
    {
      text: 'Two lines that never intersect are called ___ lines.',
      type: 'text',
      answer: ['parallel'],
      errorDescription:
        'The student is confused about the definition of parallel lines versus intersecting or perpendicular lines.',
      hint: 'Think of train tracks. They run alongside each other but never cross.',
    },
  ],
  'number-play': [
    {
      text: 'Is the number 79 divisible by 3? (yes/no)',
      type: 'text',
      answer: ['no'],
      errorDescription:
        'The student does not know the divisibility rule for 3 (sum of digits). Encourage them to add the digits (7 + 9 = 16) and see if that sum is divisible by 3.',
      hint: 'A number is divisible by 3 if the sum of its digits is divisible by 3. What is 7 + 9?',
    },
    {
      text: 'What are the factors of 12?',
      type: 'text',
      answer: ['1, 2, 3, 4, 6, 12', '1,2,3,4,6,12'],
      errorDescription:
        'The student is missing some factors or is confusing factors with multiples. Remind them that factors are numbers that divide evenly into 12.',
      hint: 'Factors are numbers you can multiply together to get another number. For example, 2 and 6 are factors of 12 because 2 * 6 = 12. Can you find all the pairs?',
    },
  ],
  'data-handling-presentation': [
    {
      type: 'chart',
      component: 'BarChart',
      text: 'The bar chart below shows the number of fruits sold at a local shop in one day.',
      data: [
        { name: 'Apple', value: 45 },
        { name: 'Banana', value: 60 },
        { name: 'Orange', value: 30 },
        { name: 'Grapes', value: 50 },
        { name: 'Mango', value: 25 },
      ],
      question: 'Which fruit was sold the most?',
      answer: ['Banana'],
      errorDescription:
        'The student is having trouble reading the bar chart. They should look for the tallest bar.',
      hint: 'Look for the tallest bar on the chart. The name of the fruit under that bar is your answer.',
    },
    {
      type: 'chart',
      component: 'BarChart',
      text: 'The bar chart below shows the number of fruits sold at a local shop in one day.',
       data: [
        { name: 'Apple', value: 45 },
        { name: 'Banana', value: 60 },
        { name: 'Orange', value: 30 },
        { name: 'Grapes', value: 50 },
        { name: 'Mango', value: 25 },
      ],
      question: 'How many more Bananas were sold than Apples?',
      answer: ['15'],
      errorDescription:
        'The student needs help with interpreting the data to find a difference. They need to find the values for both fruits and then subtract.',
      hint: 'First, find the number of Bananas sold. Then, find the number of Apples sold. Finally, subtract the smaller number from the larger number.',
    },
  ],
  'prime-time': [
    {
      text: 'Is 15 a prime number? (yes/no)',
      type: 'text',
      answer: ['no'],
      errorDescription:
        'The student is confusing the definition of prime and composite numbers. Remind them that a prime number has only two factors: 1 and itself. (15 has factors 1, 3, 5, 15).',
      hint: 'A prime number can only be divided evenly by 1 and itself. Can 15 be divided evenly by any other numbers?',
    },
    {
      text: 'Which of these is a prime number: 9, 10, 11, 12?',
      type: 'number',
      answer: ['11'],
      errorDescription:
        'The student needs more practice identifying prime numbers. Have them list the factors for each number in the list.',
      hint: 'Check each number one by one. Can it be divided by any number other than 1 and itself?',
    },
  ],
  'perimeter-and-area': [
    {
      text: 'A rectangle is 5 cm long and 4 cm wide. What is its perimeter?',
      type: 'number',
      answer: ['18'],
      errorDescription:
        'The student may have calculated the area instead of the perimeter. Remind them that perimeter is the distance around the shape (2*length + 2*width).',
      hint: 'Perimeter is the total length of all the sides added together. A rectangle has four sides.',
    },
    {
      text: 'A square has a side length of 6 cm. What is its area?',
      type: 'number',
      answer: ['36'],
      errorDescription:
        'The student may have calculated the perimeter. Remind them that area of a square is side * side.',
      hint: 'Area is calculated by multiplying the length by the width. For a square, the length and width are the same.',
    },
  ],
  'playing-with-constructions': [
    {
      text: 'Which instrument is used to draw a circle?',
      type: 'text',
      answer: ['compass'],
      errorDescription:
        'The student needs to learn the names and uses of basic geometric instruments (compass, ruler, protractor).',
      hint: 'This tool has a sharp point on one end and a pencil on the other.',
    },
    {
      text: 'To bisect an angle means to divide it into two ___ angles.',
      type: 'text',
      answer: ['equal', 'congruent'],
      errorDescription:
        'The student does not understand the term "bisect". Explain that it means to cut something into two equal halves.',
      hint: 'The prefix "bi-" often means two. Think about what "sect" might mean in this context.',
    },
  ],
  symmetry: [
    {
      text: 'How many lines of symmetry does a square have?',
      type: 'number',
      answer: ['4'],
      errorDescription:
        'The student is not visualizing all the lines of symmetry (horizontal, vertical, and two diagonals). Drawing and folding a square might help.',
      hint: 'You can fold a square in half horizontally, vertically, and also along both diagonals.',
    },
    {
      text: 'Does the letter "R" have a line of symmetry? (yes/no)',
      type: 'text',
      answer: ['no'],
      errorDescription:
        'The student is incorrectly identifying a line of symmetry. Encourage them to try folding the letter in different ways to see if the two halves match.',
      hint: 'If you fold the letter in half, would both sides match up perfectly? Try folding it vertically and horizontally in your mind.',
    },
  ],
  'the-other-side-of-zero': [
    {
      text: 'What is -5 + 3?',
      type: 'number',
      answer: ['-2'],
      errorDescription:
        'The student is struggling with adding integers. A number line can be a helpful visual tool for these operations.',
      hint: 'Start at -5 on a number line. Adding a positive number means moving to the right. Move 3 spaces to the right.',
    },
    {
      text: 'What is 4 - (-2)?',
      type: 'number',
      answer: ['6'],
      errorDescription:
        'The student is confused about subtracting a negative number. Remind them that subtracting a negative is the same as adding a positive.',
      hint: 'Subtracting a negative number is the same as adding the positive. So, 4 - (-2) is the same as 4 + 2.',
    },
  ],
  decimals: [],
  percentages: [],
  ratios: [],
  'unit-conversions': [],
};

export function getLessonBySlug(slug: string): Lesson | undefined {
  const lessonInfo = lessons.find((l) => l.slug === slug);
  if (!lessonInfo) return undefined;

  return {
    ...lessonInfo,
    questions: lessonDetails[slug] || [],
  };
}
