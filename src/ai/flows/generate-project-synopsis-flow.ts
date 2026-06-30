'use server';
/**
 * @fileOverview A Genkit flow for generating an AI-crafted summary or key takeaways for a project.
 *
 * - generateProjectSynopsis - A function that handles the project synopsis generation process.
 * - GenerateProjectSynopsisInput - The input type for the generateProjectSynopsis function.
 * - GenerateProjectSynopsisOutput - The return type for the generateProjectSynopsis function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateProjectSynopsisInputSchema = z.object({
  projectDescription: z
    .string()
    .describe('The full description of the project for which to generate a synopsis.'),
});
export type GenerateProjectSynopsisInput = z.infer<
  typeof GenerateProjectSynopsisInputSchema
>;

const GenerateProjectSynopsisOutputSchema = z.object({
  synopsis: z
    .string()
    .describe('An AI-crafted summary or key takeaways for the project.'),
});
export type GenerateProjectSynopsisOutput = z.infer<
  typeof GenerateProjectSynopsisOutputSchema
>;

export async function generateProjectSynopsis(
  input: GenerateProjectSynopsisInput
): Promise<GenerateProjectSynopsisOutput> {
  return generateProjectSynopsisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateProjectSynopsisPrompt',
  input: {schema: GenerateProjectSynopsisInputSchema},
  output: {schema: GenerateProjectSynopsisOutputSchema},
  prompt: `As an expert in technical writing and project summarization, your task is to provide a concise, AI-crafted summary or key takeaways for the following project description.

Focus on the main objectives, technologies used, and the impact or outcome of the project. The summary should be easy to understand for a general audience.

Project Description: {{{projectDescription}}}

Output a JSON object with a single field 'synopsis' containing the summary.`,
});

const generateProjectSynopsisFlow = ai.defineFlow(
  {
    name: 'generateProjectSynopsisFlow',
    inputSchema: GenerateProjectSynopsisInputSchema,
    outputSchema: GenerateProjectSynopsisOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
