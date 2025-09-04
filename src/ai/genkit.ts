import { genkit, Ai } from 'genkit';
import { googleAI } from '@genkit-ai/googleai';

const googleai = googleAI({
  apiVersion: 'v1beta',
});

export const ai: Ai = genkit({
  plugins: [googleai],
  logLevel: 'debug',
  enableTracingAndMetrics: true,
});
