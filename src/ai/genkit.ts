import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/googleai';

export const ai = genkit({
  plugins: [googleAI({apiKey: "AIzaSyBFjm064tTLPO65nNQS6X3S2PFaA5HPzqU"})],
  model: 'googleai/gemini-2.0-flash',
});
