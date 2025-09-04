'use server';
/**
 * @fileOverview AI Meditation Generator flow.
 *
 * - generateMeditation - A function that generates a guided meditation.
 * - GenerateMeditationInput - The input type for the generateMeditation function.
 * - GenerateMeditationOutput - The return type for the generateMeditation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateMeditationInputSchema = z.object({
  prompt: z.string().describe("The user's prompt for the meditation."),
});
export type GenerateMeditationInput = z.infer<typeof GenerateMeditationInputSchema>;

const GenerateMeditationOutputSchema = z.object({
  title: z.string().describe('The title of the meditation.'),
  script: z.string().describe('The generated guided meditation script.'),
});
export type GenerateMeditationOutput = z.infer<typeof GenerateMeditationOutputSchema>;

export async function generateMeditation(input: GenerateMeditationInput): Promise<GenerateMeditationOutput> {
  return generateMeditationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateMeditationPrompt',
  input: {schema: GenerateMeditationInputSchema},
  output: {schema: GenerateMeditationOutputSchema},
  prompt: `You are a world-class meditation and mindfulness guide. A user wants a custom guided meditation.

Generate a soothing, guided meditation script based on the user's prompt. The script should be around 250-300 words. Give it a simple, relevant title.

The tone must be calm, gentle, and reassuring. Structure the meditation with a brief introduction to settle in, a main body for the guided practice, and a gentle conclusion to bring awareness back.

User's prompt: {{{prompt}}}
`,
  config: {
    temperature: 0.7,
  },
});

const generateMeditationFlow = ai.defineFlow(
  {
    name: 'generateMeditationFlow',
    inputSchema: GenerateMeditationInputSchema,
    outputSchema: GenerateMeditationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
