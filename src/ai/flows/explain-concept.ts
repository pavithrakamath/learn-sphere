'use server';
/**
 * @fileOverview Explains a mathematical concept to a 6th-grade student.
 *
 * - explainConcept - A function that generates a simple explanation of a math concept.
 * - ExplainConceptInput - The input type for the explainConcept function.
 * - ExplainConceptOutput - The return type for the explainConcept function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExplainConceptInputSchema = z.object({
  concept: z.string().describe('The math concept the student is struggling with, derived from the error description.'),
});
export type ExplainConceptInput = z.infer<typeof ExplainConceptInputSchema>;

const ExplainConceptOutputSchema = z.object({
  explanation: z.string().describe('A simple, step-by-step explanation of the concept, suitable for a 6th grader.'),
});
export type ExplainConceptOutput = z.infer<typeof ExplainConceptOutputSchema>;

export async function explainConcept(input: ExplainConceptInput): Promise<ExplainConceptOutput> {
  return explainConceptFlow(input);
}

const explainConceptPrompt = ai.definePrompt({
  name: 'explainConceptPrompt',
  input: {schema: ExplainConceptInputSchema},
  output: {schema: ExplainConceptOutputSchema},
  prompt: `You are an AI assistant that explains Grade 6 math concepts to students in a simple and clear way.
  The student is struggling with a concept related to: {{{concept}}}.

  Based on this, provide a simple, step-by-step explanation of the underlying mathematical concept.
  Use an encouraging and friendly tone. Break it down into small, easy-to-understand pieces.
  Do not solve the specific problem the student was working on. Instead, explain the general principle.
  For example, if the student struggled with 'adding fractions with unlike denominators', you should explain what a common denominator is and how to find one.
  
  Adhere to the schema strictly, do not add any extra text.`,
});

const explainConceptFlow = ai.defineFlow(
  {
    name: 'explainConceptFlow',
    inputSchema: ExplainConceptInputSchema,
    outputSchema: ExplainConceptOutputSchema,
  },
  async input => {
    const {output} = await explainConceptPrompt(input);
    return output!;
  }
);
