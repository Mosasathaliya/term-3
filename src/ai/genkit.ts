import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/googleai';

export const ai = genkit({
  plugins: [googleAI({apiKey: "eam0SG0tdgzpTp6lFNzzDDrlvVqJnK3QHWhpyH5hYHIS"})],
  model: 'googleai/gemini-1.5-flash-latest',
});
