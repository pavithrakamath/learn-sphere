'use server';
/**
 * @fileOverview A flow that explains a student's mistake in a step-by-step manner.
 *
 * - explainMistakeFlow - A function that generates a step-by-step explanation.
 * - MistakeExplanationInput - The input type for the explainMistakeFlow function.
 * - MistakeExplanationOutput - The return type for the explainMistakeFlow function.
 */

import { ai } from '@/ai/genkit';
import { googleAI } from '@genkit-ai/googleai';
import { z } from 'zod';

const MistakeExplanationInputSchema = z.object({
  question: z.string().describe('The question the student was asked.'),
  userAnswer: z.string().describe("The student's incorrect answer."),
  correctAnswer: z.string().describe('The correct answer to the question.'),
  concept: z
    .string()
    .describe(
      'A brief description of the mathematical concept being tested.'
    ),
});
export type MistakeExplanationInput = z.infer<
  typeof MistakeExplanationInputSchema
>;

const MistakeExplanationOutputSchema = z.object({
  explanation: z
    .string()
    .describe(
      'A step-by-step explanation to help the student understand their mistake, delivered in a friendly, conversational tone. Use questions to guide them to the right answer.'
    ),
});
export type MistakeExplanationOutput = z.infer<
  typeof MistakeExplanationOutputSchema
>;

const prompt = ai.definePrompt({
  name: 'explainMistakePrompt',
  model: googleAI.model('gemini-1.5-flash-preview'),
  input: { schema: MistakeExplanationInputSchema },
  output: { schema: MistakeExplanationOutputSchema },
  prompt: `You are a friendly and patient math tutor for 6th-grade students in India. Your goal is to help a student understand why their answer was incorrect without just giving them the solution.

The student was asked the following question:
"{{question}}"

They answered:
"{{userAnswer}}"

The correct answer is:
"{{correctAnswer}}"

The underlying concept being tested is: {{concept}}.

Please provide a step-by-step, conversational explanation that guides the student to the correct answer. Use the Socratic method by asking leading questions. Keep the language simple and encouraging.

For example, if the question was "What is 1/2 + 1/4?", the user answered "2/6", and the correct answer is "3/4", a good explanation would be:

"That's a good first try! It looks like you added the numbers on the top (the numerators) and the numbers on the bottom (the denominators). That's a common mistake!

When we add fractions, we need to have the same number on the bottom for both. We call this a 'common denominator.'

Can you think of a number that both 2 and 4 go into? What's the smallest one?"

Now, generate a similar step-by-step guide for the student's mistake.`,
});

export const explainMistakeFlow = ai.defineFlow(
  {
    name: 'explainMistakeFlow',
    inputSchema: MistakeExplanationInputSchema,
    outputSchema: MistakeExplanationOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
