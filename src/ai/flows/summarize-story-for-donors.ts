'use server';
/**
 * @fileOverview Summarizes user stories for donors, providing a concise overview of needs and potential donation impact.
 *
 * - summarizeStoryForDonors - A function that summarizes the story.
 * - SummarizeStoryForDonorsInput - The input type for the summarizeStoryForDonors function.
 * - SummarizeStoryForDonorsOutput - The return type for the summarizeStoryForDonors function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeStoryForDonorsInputSchema = z.object({
  storyText: z
    .string()
    .describe('The full text of the user story to be summarized.'),
});
export type SummarizeStoryForDonorsInput = z.infer<
  typeof SummarizeStoryForDonorsInputSchema
>;

const SummarizeStoryForDonorsOutputSchema = z.object({
  summary: z
    .string()
    .describe(
      'A concise summary of the user story, highlighting the needs and potential impact of a donation.'
    ),
});
export type SummarizeStoryForDonorsOutput = z.infer<
  typeof SummarizeStoryForDonorsOutputSchema
>;

export async function summarizeStoryForDonors(
  input: SummarizeStoryForDonorsInput
): Promise<SummarizeStoryForDonorsOutput> {
  return summarizeStoryForDonorsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeStoryForDonorsPrompt',
  input: {schema: SummarizeStoryForDonorsInputSchema},
  output: {schema: SummarizeStoryForDonorsOutputSchema},
  prompt: `You are an AI assistant helping donors understand the needs of individuals sharing their stories. Please summarize the following story, highlighting the key needs and the potential impact a donation could make:\n\n{{{storyText}}}`,
});

const summarizeStoryForDonorsFlow = ai.defineFlow(
  {
    name: 'summarizeStoryForDonorsFlow',
    inputSchema: SummarizeStoryForDonorsInputSchema,
    outputSchema: SummarizeStoryForDonorsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
