'use server';

import {
  generatePersonalizedHints,
  type PersonalizedHintsInput,
} from '@/ai/flows/personalized-hints';
import {
  explainConcept,
  type ExplainConceptInput,
} from '@/ai/flows/explain-concept';

export async function getPersonalizedHintsAction(
  input: PersonalizedHintsInput
) {
  try {
    const hints = await generatePersonalizedHints(input);
    return { success: true, data: hints };
  } catch (error) {
    console.error('Error generating personalized hints:', error);
    return {
      success: false,
      error: 'Sorry, we had trouble generating a hint. Please try again.',
    };
  }
}

export async function explainConceptAction(
  input: ExplainConceptInput
) {
   try {
    const explanation = await explainConcept(input);
    return { success: true, data: explanation };
  } catch (error) {
    console.error('Error explaining concept:', error);
    return {
      success: false,
      error: 'Sorry, we had trouble generating an explanation. Please try again.',
    };
  }
}
