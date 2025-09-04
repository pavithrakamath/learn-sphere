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
    };


export type Question =
  | {
      type: 'text' | 'number';
      text: string;
      answer: string | string[];
      errorDescription: string;
      hint: string;
      interactiveHint?: never;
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
      type: 'text' | 'number';
      text: string;
      answer: string | string[];
      errorDescription: string;
      hint: string;
      interactiveHint: InteractiveHint;
    }
  | {
      type: 'multiple-choice';
      text: string;
      options: string[];
      answer: string;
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

const lessonDetails: Record<string, Question[]> = {
  fractions: [
    {
      text: 'What is 1/2 + 1/4?',
      type: 'multiple-choice',
      options: ['2/6', '1/6', '3/4', '2/4'],
      answer: '3/4',
      errorDescription:
        'The student struggled to add fractions with unlike denominators. They might need a reminder on finding a common denominator.',
      hint: "Before you can add these fractions, they need to share a common bottom number (denominator). Let's find the smallest number that both 2 and 4 can divide into evenly. What do you think that is?",
    },
    {
      text: 'Which fraction is larger: 2/3 or 3/5?',
      type: 'multiple-choice',
      options: ['2/3', '3/5', 'They are equal'],
      answer: '2/3',
      errorDescription:
        'The student had trouble comparing fractions. A visual method or finding a common denominator would be helpful.',
      hint: "It's tricky to compare fractions with different denominators! Let's make their bottom numbers the same. What's a number that both 3 and 5 can multiply into? Once you figure that out, how would you rewrite each fraction?",
    },
    {
      text: 'What is 5/6 - 1/3?',
      type: 'multiple-choice',
      options: ['4/3', '4/6', '1/2'],
      answer: '1/2',
      errorDescription:
        'The student needs practice subtracting fractions with different denominators. Remind them to find a common denominator first.',
      hint: "Just like with adding fractions, we need a common denominator to subtract. What's a good common denominator for 6 and 3? Once you have that, what does 1/3 become? Now you can subtract!",
    },
  ],
  equations: [
    {
      text: 'If x + 5 = 12, what is x?',
      type: 'multiple-choice',
      options: ['5', '7', '17', '12'],
      answer: '7',
      errorDescription:
        'The student needs help with isolating the variable in a simple one-step equation.',
      hint: "Think of it like a balancing scale. To find 'x', we need to get it all by itself on one side. What can you do to both sides of the '=' to make the '+ 5' disappear from the left side?",
    },
    {
      text: 'Solve for y: 3y = 21',
      type: 'multiple-choice',
      options: ['24', '18', '7', '3'],
      answer: '7',
      errorDescription:
        'The student seems to be having trouble with division to solve for a variable. They might be trying to subtract instead.',
      hint: "The expression '3y' means 3 is multiplied by y. To get 'y' by itself, we need to do the opposite of multiplication. What is the opposite of multiplying by 3?",
    },
  ],
  'patterns-in-mathematics': [
    {
      text: 'What is the next number in the sequence: 2, 4, 6, 8, ...?',
      type: 'number',
      answer: '10',
      errorDescription:
        'The student is having trouble identifying the simple arithmetic progression (adding 2). They may not be looking for the relationship between consecutive numbers.',
      hint: 'You noticed there is a pattern, that is a great start! Let’s look at it together below.',
      interactiveHint: {
        type: 'pattern-visualizer',
        sequence: [2, 4, 6, 8],
        operation: 'add',
        value: 2,
      },
    },
    {
      text: 'Describe the pattern: 1, 4, 9, 16, ...',
      type: 'multiple-choice',
      options: [
        'Adding 3',
        'Multiplying by 4',
        'Square Numbers',
        'Doubling the number',
      ],
      answer: 'Square Numbers',
      errorDescription:
        'The student may not recognize the pattern of perfect squares. Prompt them to think about multiplying a number by itself.',
      hint: "These numbers might look familiar if you think about multiplication. What is 1x1? What is 2x2? What is 3x3? What do you think the pattern is called?",
    },
  ],
  'lines-and-angles': [
    {
      text: 'An angle that is exactly 90 degrees is called a ___ angle.',
      type: 'multiple-choice',
      options: ['Acute', 'Obtuse', 'Right', 'Straight'],
      answer: 'Right',
      errorDescription:
        'The student needs to memorize the basic terminology for angles (acute, obtuse, right).',
      hint: "This is a special angle! Think about the corners of a square or a book. What do we call those sharp, L-shaped corners?",
    },
    {
      text: 'Two lines that never intersect are called ___ lines.',
      type: 'multiple-choice',
      options: ['Parallel', 'Perpendicular', 'Intersecting', 'Curved'],
      answer: 'Parallel',
      errorDescription:
        'The student is confused about the definition of parallel lines versus intersecting or perpendicular lines.',
      hint: 'Imagine two train tracks running side-by-side. They go on forever without ever touching. What is the word for lines that do that?',
    },
  ],
  'number-play': [
    {
      text: 'Is the number 79 divisible by 3? (yes/no)',
      type: 'multiple-choice',
      options: ['Yes', 'No'],
      answer: 'No',
      errorDescription:
        'The student does not know the divisibility rule for 3 (sum of digits). Encourage them to add the digits (7 + 9 = 16) and see if that sum is divisible by 3.',
      hint: "There's a cool trick for this! You don't have to divide. Just add the digits of the number together. What is 7 + 9? Is that sum divisible by 3?",
    },
    {
      text: 'What are the factors of 12?',
      type: 'multiple-choice',
      answer: '1, 2, 3, 4, 6, 12',
      options: [
        '1, 12',
        '1, 2, 3, 4, 6',
        '1, 2, 3, 4, 6, 12',
        '12, 24, 36',
      ],
      errorDescription:
        'The student is missing some factors or is confusing factors with multiples. Remind them that factors are numbers that divide evenly into 12.',
      hint: "Factors are numbers that multiply together to make another number. Let's find them in pairs. We know 1 x 12 = 12. What's another pair? Does 2 work? 2 x ? = 12. Keep going like that!",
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
      answer: 'Banana',
      errorDescription:
        'The student is having trouble reading the bar chart. They should look for the tallest bar.',
      hint: "To find the most popular fruit, you need to look for the highest bar on the chart. Which fruit's bar reaches the highest number?",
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
      answer: '15',
      errorDescription:
        'The student needs help with interpreting the data to find a difference. They need to find the values for both fruits and then subtract.',
      hint: 'First, let’s read the chart. How many Bananas were sold? Now, how many Apples were sold? To find out "how many more," what math operation should you use between those two numbers?',
    },
  ],
  'prime-time': [
    {
      text: 'Is 15 a prime number?',
      type: 'multiple-choice',
      options: ['Yes', 'No'],
      answer: 'No',
      errorDescription:
        'The student is confusing the definition of prime and composite numbers. Remind them that a prime number has only two factors: 1 and itself. (15 has factors 1, 3, 5, 15).',
      hint: "A prime number has only two factors: 1 and itself. Let's test 15. Can it be divided evenly by any number other than 1 and 15? Let's check together in the section below.",
      interactiveHint: {
        type: 'factor-checker',
        number: 15,
      },
    },
    {
      text: 'Which of these is a prime number?',
      type: 'multiple-choice',
      options: ['9', '10', '11', '12'],
      answer: '11',
      errorDescription:
        'The student needs more practice identifying prime numbers. Have them list the factors for each number in the list.',
      hint: "Let's check them one by one. Can 9 be divided by anything other than 1 and 9? What about 10? What about 11? Which one only has 1 and itself as factors?",
    },
  ],
  'perimeter-and-area': [
    {
      text: 'A rectangle is 5 cm long and 4 cm wide. What is its perimeter?',
      type: 'multiple-choice',
      options: ['9 cm', '18 cm', '20 cm', '20 sq cm'],
      answer: '18 cm',
      errorDescription:
        'The student may have calculated the area instead of the perimeter, or only added one length and one width. Remind them that perimeter is the distance around the entire shape.',
      hint: "Perimeter is the total distance all the way around the outside of a shape. A rectangle has four sides, right? Two sides are 5 cm and two sides are 4 cm. What do you get when you add all of those up?",
    },
    {
      text: 'A square has a side length of 6 cm. What is its area?',
      type: 'multiple-choice',
      options: ['12 cm', '24 cm', '36 cm', '36 sq cm'],
      answer: '36 sq cm',
      errorDescription:
        'The student may have calculated the perimeter or is confused about the units. Remind them that area is side * side and the units are squared.',
      hint: "Area is the space inside a shape. For a square or rectangle, you find it by multiplying the length times the width. What do you get when you multiply this square's sides together? Don't forget the units!",
    },
  ],
  'playing-with-constructions': [
    {
      text: 'Which instrument is used to draw a circle?',
      type: 'multiple-choice',
      options: ['Ruler', 'Protractor', 'Compass', 'Set Square'],
      answer: 'Compass',
      errorDescription:
        'The student needs to learn the names and uses of basic geometric instruments.',
      hint: 'This tool isn’t a ruler or a protractor. It’s the one that has a sharp point on one end and a place to hold a pencil on the other, allowing it to swing around.',
    },
    {
      text: 'To bisect an angle means to divide it into two ___ angles.',
      type: 'multiple-choice',
      options: ['Equal', 'Unequal', 'Acute', 'Obtuse'],
      answer: 'Equal',
      errorDescription:
        'The student does not understand the term "bisect". Explain that it means to cut something into two equal halves.',
      hint: 'The "bi" in bisect means "two", just like in "bicycle". When you bisect something, you are cutting it into two perfectly matching pieces. What’s another word for matching or the same?',
    },
  ],
  symmetry: [
    {
      text: 'How many lines of symmetry does a square have?',
      type: 'multiple-choice',
      options: ['1', '2', '4', '8'],
      answer: '4',
      errorDescription:
        'The student is not visualizing all the lines of symmetry (horizontal, vertical, and two diagonals). Drawing and folding a square might help.',
      hint: "Let's count them! You can fold a square in half from top to bottom (that's 1), and from side to side (that's 2). But there are more! How else can you fold a square so the two halves match up perfectly?",
    },
    {
      text: 'Does the letter "R" have a line of symmetry?',
      type: 'multiple-choice',
      options: ['Yes', 'No'],
      answer: 'No',
      errorDescription:
        'The student is incorrectly identifying a line of symmetry. Encourage them to try folding the letter in different ways to see if the two halves match.',
      hint: "Imagine you could fold the letter 'R' on a piece of paper. If you fold it down the middle, does the top half match the bottom? If you fold it side-to-side, do the two sides match? If not, it has no line of symmetry.",
    },
  ],
  'the-other-side-of-zero': [
    {
      text: 'What is -5 + 3?',
      type: 'multiple-choice',
      options: ['-8', '-2', '2', '8'],
      answer: '-2',
      errorDescription:
        'The student is struggling with adding integers. A number line can be a helpful visual tool for these operations.',
      hint: 'Imagine a number line. You start at -5. When you add a positive number (like 3), you move to the right. If you move 3 steps to the right from -5, where do you land?',
    },
    {
      text: 'What is 4 - (-2)?',
      type: 'multiple-choice',
      options: ['-2', '2', '6', '8'],
      answer: '6',
      errorDescription:
        'The student is confused about subtracting a negative number. Remind them that subtracting a negative is the same as adding a positive.',
      hint: "This looks tricky! But there's a rule: subtracting a negative number is the same as adding its positive opposite. So, what is another way to write '4 - (-2)'?",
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
