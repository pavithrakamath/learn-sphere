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

const lessonDetails: Record<string, Question[]> = {
  fractions: [
    {
      text: 'What is 1/2 + 1/4?',
      type: 'multiple-choice',
      options: ['2/6', '1/6', '3/4', '2/4'],
      answer: '3/4',
      errorDescription:
        'The student struggled to add fractions with unlike denominators. They might need a reminder on finding a common denominator.',
      hint: "To add fractions with different bottom numbers (denominators), we first need to make them match. Think about it like trying to add apples and oranges! \n\nWe have 1/2 and 1/4. Can we turn 1/2 into a fraction that has a 4 on the bottom? \n(Hint: what do you multiply 2 by to get 4? Do the same to the top number!) \n\nOnce both fractions have the same denominator, you can just add the top numbers (numerators) together!",
    },
    {
      text: 'Which fraction is larger: 2/3 or 3/5?',
      type: 'multiple-choice',
      options: ['2/3', '3/5', 'They are equal'],
      answer: '2/3',
      errorDescription:
        'The student had trouble comparing fractions. A visual method or finding a common denominator would be helpful.',
      hint: "It's tough to compare fractions just by looking at them when their denominators (the bottom numbers) are different. The best way is to find a 'common denominator'.\n\nA simple trick is to multiply the two denominators together: 3 × 5 = 15.\n\nNow, convert both fractions so they have 15 as the denominator:\n- For 2/3, how many times does 3 go into 15? Multiply the top number (2) by that.\n- For 3/5, how many times does 5 go into 15? Multiply the top number (3) by that.\n\nOnce they both have 15 on the bottom, the fraction with the bigger top number is the larger one!",
    },
    {
      text: 'What is 5/6 - 1/3?',
      type: 'multiple-choice',
      options: ['4/3', '4/6', '1/2', '3/6'],
      answer: ['1/2', '3/6'],
      errorDescription:
        'The student needs practice subtracting fractions with different denominators. Remind them to find a common denominator first.',
      hint: "Just like with adding, we need a common denominator to subtract. We have 6 and 3.\n\nCan we turn the 1/3 into a fraction with a 6 at the bottom? (Hint: what do you multiply 3 by to get 6? Do the same to the top number, 1.)\n\nOnce you have the new fraction, the subtraction becomes easy: just subtract the top numbers!",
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
      hint: "Think of an equation as a perfectly balanced scale. If you do something to one side, you have to do the exact same thing to the other side to keep it balanced.\n\nOur goal is to get 'x' all by itself. Right now, it has '+ 5' with it. What's the opposite of adding 5? If we do that to both sides of the equals sign, what answer do we get for x?",
    },
    {
      text: 'Solve for y: 3y = 21',
      type: 'multiple-choice',
      options: ['24', '18', '7', '3'],
      answer: '7',
      errorDescription:
        'The student seems to be having trouble with division to solve for a variable. They might be trying to subtract instead.',
      hint: "Let's decode '3y'. In algebra, when a number and a letter are right next to each other, it means they are multiplied. So, this equation is '3 times y equals 21'.\n\nTo find 'y', we need to get it by itself. What's the opposite operation of multiplying by 3? Let's do that to both sides of the equation to find our answer!",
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
      hint: "This pattern is a bit trickier than just adding or multiplying by the same number each time. Let's look at the position of each number in the sequence:\n\nThe 1st number is 1. (Think: 1 × 1 = 1)\nThe 2nd number is 4. (Think: 2 × 2 = 4)\nThe 3rd number is 9. (Think: 3 × 3 = 9)\nThe 4th number is 16. (Think: 4 × 4 = 16)\n\nWhat do you notice? Each number is its position number multiplied by itself. This special pattern has a name. Do you know what it is?",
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
      hint: "Let's think about some real-world examples. Look at the corner of a book, a square tile on the floor, or where the wall meets the floor. They all form a perfect 'L' shape. This special 90-degree angle has a name that sounds like it's 'correct' or 'proper'. Which option fits that description?",
    },
    {
      text: 'Two lines that never intersect and are always the same distance apart are called ___ lines.',
      type: 'multiple-choice',
      options: ['Parallel', 'Perpendicular', 'Intersecting', 'Curved'],
      answer: 'Parallel',
      errorDescription:
        'The student is confused about the definition of parallel lines versus intersecting or perpendicular lines.',
      hint: "Imagine the two steel rails of a train track. They run alongside each other for miles and miles. For the train to stay on the track, what must be true about those two lines? They can never get closer together or further apart, and they can never cross. What is the mathematical word for lines that do that?",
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
      hint: "There's a neat trick for checking divisibility by 3, so you don't have to do long division! It works for any number.\n\nStep 1: Add the digits of the number together. What is 7 + 9?\nStep 2: Look at the sum. Is that new number divisible by 3? (Hint: is it in the 3 times table? 3, 6, 9, 12, 15, 18...)\n\nIf the sum of the digits is divisible by 3, the original number is too. If not, then it isn't.",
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
      hint: "Factors are all the numbers that can be multiplied to get another number. Let's find all the pairs for 12. It's best to be systematic:\n\n- Start with 1: 1 × 12 = 12. So, 1 and 12 are factors.\n- Try 2: Does 2 go into 12 evenly? Yes, 2 × 6 = 12. So, 2 and 6 are factors.\n- Try 3: Does 3 go into 12 evenly? Yes, 3 × 4 = 12. So, 3 and 4 are factors.\n- What about 5? No.\n\nNow, collect all the numbers we found into one list, from smallest to largest. Which option matches?",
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
      hint: "The bar chart is a visual way to compare numbers. The 'taller' the bar, the larger the number it represents. To find the fruit that was sold the most, simply look for the bar that reaches the highest up the chart. Which fruit is that?",
    },
    {
      type: 'number',
      text: 'The bar chart shows the number of fruits sold. How many more Bananas were sold than Apples?',
      data: [
        { name: 'Apple', value: 45 },
        { name: 'Banana', value: 60 },
        { name: 'Orange', value: 30 },
        { name: 'Grapes', value: 50 },
        { name: 'Mango', value: 25 },
      ],
      answer: '15',
      errorDescription:
        'The student needs help with interpreting the data to find a difference. They need to find the values for both fruits and then subtract.',
      hint: 'This is a two-step problem, but it\'s straightforward!\n\nStep 1: Find the value for each fruit. Look at the bar for "Banana" and see which number it lines up with on the side. Do the same for "Apple".\n\nStep 2: The question asks "how many more," which is a clue that we need to find the difference between the two values. Which operation do we use to find the difference? (Addition, subtraction, multiplication, or division?)',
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
      hint: "A prime number can only be divided by 1 and itself. Let's test 15. Can it be divided evenly by any number other than 1 and 15? Let's check together in the section below.",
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
      hint: "Let's be number detectives and check each option. Remember, a prime number has ONLY two factors: 1 and itself.\n\n- Check 9: Can you multiply any numbers other than 1 and 9 to get 9? (Hint: think about the 3 times table).\n- Check 10: Does it end in a 0? All numbers ending in 0 can be divided by...?\n- Check 12: It's an even number. All even numbers (except 2) can be divided by...?\n- Check 11: Can you think of ANY other numbers besides 1 and 11 that divide into it evenly?\n\nThe one that has no other factors is our prime number!",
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
      hint: 'This question is about perimeter. Let\'s use the visualizer to see what that means.',
      interactiveHint: {
        type: 'shape-visualizer',
        shape: 'rectangle',
        width: 5,
        height: 4,
        calculation: 'perimeter',
      },
    },
    {
      text: 'A square has a side length of 6 cm. What is its area? Pay attention to the units!',
      type: 'multiple-choice',
      options: ['12 cm', '24 cm', '36 cm', '36 sq cm'],
      answer: '36 sq cm',
      errorDescription:
        'The student may have calculated the perimeter or is confused about the units. Remind them that area is side * side and the units are squared.',
      hint: 'This question is about area, and the units are very important! Let\'s use the visualizer to see how it works.',
      interactiveHint: {
        type: 'shape-visualizer',
        shape: 'square',
        width: 6,
        height: 6,
        calculation: 'area',
      },
    },
  ],
  'playing-with-constructions': [
    {
      text: 'Which instrument is used to draw a perfect circle?',
      type: 'multiple-choice',
      options: ['Ruler', 'Protractor', 'Compass', 'Set Square'],
      answer: 'Compass',
      errorDescription:
        'The student needs to learn the names and uses of basic geometric instruments.',
      hint: 'This is a special tool for geometry. It has a sharp point on one end to anchor it to the paper, and a holder for a pencil on the other end. By keeping the pointed end still and swinging the pencil end around, you can draw a perfect circle.',
    },
    {
      text: 'To bisect an angle means to divide it into two ___ angles.',
      type: 'multiple-choice',
      options: ['Equal', 'Unequal', 'Acute', 'Obtuse'],
      answer: 'Equal',
      errorDescription:
        'The student does not understand the term "bisect". Explain that it means to cut something into two equal halves.',
      hint: 'Let\'s break down the word. "Bi-" is a prefix that means "two" (like in "bicycle"). "Sect" means "to cut" (like in "section"). So, "bisect" literally means to cut into two. When we do this in geometry, we always mean cutting it into two perfectly... what kind of pieces?',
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
      hint: "A line of symmetry is an imaginary line where you can fold a shape and have both halves match up perfectly. Let's count them on a square:\n1. You can fold it horizontally (top edge to bottom edge).\n2. You can fold it vertically (left edge to right edge).\nBut there are two more tricky ones! Think about folding it corner-to-corner. How many ways can you do that?",
    },
    {
      text: 'Does the letter "R" have a line of symmetry?',
      type: 'multiple-choice',
      options: ['Yes', 'No'],
      answer: 'No',
      errorDescription:
        'The student is incorrectly identifying a line of symmetry. Encourage them to try folding the letter in different ways to see if the two halves match.',
      hint: 'Imagine the letter "R" is printed on a clear piece of plastic. If you fold it down the middle vertically, will the left half cover the right half exactly? No. What if you fold it horizontally? Still no. If you can\'t find any fold that makes the two halves match up perfectly, then it has no line of symmetry.',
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
      hint: "Imagine a number line like a thermometer. Start at the first number, which is -5 (5 degrees below zero). The second number is a positive 3, so we need to get warmer by 3 degrees. If you go up 3 steps from -5, which number do you land on?",
    },
    {
      text: 'What is 4 - (-2)?',
      type: 'multiple-choice',
      options: ['-2', '2', '6', '8'],
      answer: '6',
      errorDescription:
        'The student is confused about subtracting a negative number. Remind them that subtracting a negative is the same as adding a positive.',
      hint: "This looks tricky, but there's a simple rule that makes it easy: subtracting a negative number is the same as adding its positive version. The two minus signs next to each other effectively turn into a plus sign. So, '4 - (-2)' is the exact same problem as '4 + 2'. What's the answer to that?",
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
