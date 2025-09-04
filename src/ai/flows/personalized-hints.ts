'use server';
/**
 * @fileOverview Generates personalized hints and sample problems based on a student's past mistakes.
 *
 * - generatePersonalizedHints - A function that generates personalized hints and sample problems.
 * - PersonalizedHintsInput - The input type for the generatePersonalizedHints function.
 * - PersonalizedHintsOutput - The return type for the generatePersonalizedHints function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedHintsInputSchema = z.object({
  lessonName: z.string().describe('The name of the lesson the student is currently working on.'),
  studentPastErrors: z.string().describe('A description of the student\'s past errors in this lesson.'),
});
export type PersonalizedHintsInput = z.infer<typeof PersonalizedHintsInputSchema>;

const PersonalizedHintsOutputSchema = z.object({
  hint: z.string().describe('A personalized hint to help the student overcome their past errors.'),
  sampleProblem: z.string().describe('A sample problem tailored to the student\'s specific weaknesses.'),
});
export type PersonalizedHintsOutput = z.infer<typeof PersonalizedHintsOutputSchema>;

export async function generatePersonalizedHints(input: PersonalizedHintsInput): Promise<PersonalizedHintsOutput> {
  return personalizedHintsFlow(input);
}

const personalizedHintsPrompt = ai.definePrompt({
  name: 'personalizedHintsPrompt',
  input: {schema: PersonalizedHintsInputSchema},
  output: {schema: PersonalizedHintsOutputSchema},
  prompt: `You are an AI assistant that provides personalized hints and sample problems for Grade 6 math students based on their past mistakes.

  The student is currently working on the lesson: {{{lessonName}}}.
  Here's a description of the student's past errors: {{{studentPastErrors}}}

  Generate a single, concise hint that directly addresses the student's errors, and create a sample math problem that the student can use to practice the skills they are struggling with. The sample problem should be similar to the ones they were struggling with, and target the same type of error.
  Adhere to the schema strictly, do not add any extra text.`,
});

const personalizedHintsFlow = ai.defineFlow(
  {
    name: 'personalizedHintsFlow',
    inputSchema: PersonalizedHintsInputSchema,
    outputSchema: PersonalizedHintsOutputSchema,
  },
  async input => {
    const {output} = await personalizedHintsPrompt(input);
    return output!;
  }
);
