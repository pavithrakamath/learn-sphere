'use server';

import { explainMistakeFlow } from '@/ai/flows/explain-mistake-flow';

export async function getMistakeExplanation(
  question: string,
  userAnswer: string,
  correctAnswer: string,
  concept: string
) {
  return await explainMistakeFlow({
    question,
    userAnswer,
    correctAnswer,
    concept,
  });
}
