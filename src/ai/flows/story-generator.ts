'use server';
/**
 * @fileOverview AI Story Generator flow.
 *
 * - generateStory - A function that generates a bedtime story.
 * - GenerateStoryInput - The input type for the generateStory function.
 * - GenerateStoryOutput - The return type for the generateStory function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateStoryInputSchema = z.object({
  prompt: z.string().describe("The user's prompt for the story."),
});
export type GenerateStoryInput = z.infer<typeof GenerateStoryInputSchema>;

const GenerateStoryOutputSchema = z.object({
  title: z.string().describe('The title of the story.'),
  story: z.string().describe('The generated bedtime story.'),
});
export type GenerateStoryOutput = z.infer<typeof GenerateStoryOutputSchema>;

export async function generateStory(input: GenerateStoryInput): Promise<GenerateStoryOutput> {
  return generateStoryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateStoryPrompt',
  input: {schema: GenerateStoryInputSchema},
  output: {schema: GenerateStoryOutputSchema},
  prompt: `You are a master storyteller for children. A user wants a short, calming bedtime story.

Generate a simple, soothing story based on the user's prompt. The story should be about 150-200 words long, with a clear beginning, middle, and a gentle, happy ending. Give it a simple, memorable title.

The tone should be peaceful, imaginative, and perfect for helping a child fall asleep.

User's prompt: {{{prompt}}}
`,
  config: {
    temperature: 0.8,
  },
});

const generateStoryFlow = ai.defineFlow(
  {
    name: 'generateStoryFlow',
    inputSchema: GenerateStoryInputSchema,
    outputSchema: GenerateStoryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
