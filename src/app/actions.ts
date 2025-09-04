'use server';

import {
  generatePersonalizedHints,
  type PersonalizedHintsInput,
} from '@/ai/flows/personalized-hints';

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
