'use server';
/**
 * @fileOverview An AI agent to summarize a module from a PDF/DOCX file.
 *
 * - summarizeModule - A function that handles the module summarization process.
 * - SummarizeModuleInput - The input type for the summarizeModule function.
 * - SummarizeModuleOutput - The return type for the summarizeModule function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeModuleInputSchema = z.object({
  fileDataUri: z
    .string()
    .describe(
      "A module file (PDF/DOCX), as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type SummarizeModuleInput = z.infer<typeof SummarizeModuleInputSchema>;

const SummarizeModuleOutputSchema = z.object({
  summaryText: z.string().describe('The summarized text of the module.'),
});
export type SummarizeModuleOutput = z.infer<typeof SummarizeModuleOutputSchema>;

export async function summarizeModule(input: SummarizeModuleInput): Promise<SummarizeModuleOutput> {
  return summarizeModuleFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeModulePrompt',
  input: {schema: SummarizeModuleInputSchema},
  output: {schema: SummarizeModuleOutputSchema},
  prompt: `You are an expert teacher specializing in summarizing modules for students.

You will use the content of the module to create a summary that is easy to understand for students.

Module Content: {{media url=fileDataUri}}`,
});

const summarizeModuleFlow = ai.defineFlow(
  {
    name: 'summarizeModuleFlow',
    inputSchema: SummarizeModuleInputSchema,
    outputSchema: SummarizeModuleOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
