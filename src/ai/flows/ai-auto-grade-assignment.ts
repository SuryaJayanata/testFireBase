'use server';

/**
 * @fileOverview AI auto-grading flow for student assignments.
 *
 * - aiAutoGradeAssignment - A function that handles the AI auto-grading process.
 * - AIAutoGradeAssignmentInput - The input type for the aiAutoGradeAssignment function.
 * - AIAutoGradeAssignmentOutput - The return type for the aiAutoGradeAssignment function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIAutoGradeAssignmentInputSchema = z.object({
  studentAnswerDataUri: z
    .string()
    .describe(
      "The student's assignment answer, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  keywords: z
    .array(z.string())
    .describe('List of keywords or concepts for grading.'),
});
export type AIAutoGradeAssignmentInput = z.infer<typeof AIAutoGradeAssignmentInputSchema>;

const AIAutoGradeAssignmentOutputSchema = z.object({
  score: z.number().describe('The AI-assigned score for the assignment.'),
  reasoning: z
    .string()
    .describe('The AI reasoning behind the assigned score.'),
});
export type AIAutoGradeAssignmentOutput = z.infer<typeof AIAutoGradeAssignmentOutputSchema>;

export async function aiAutoGradeAssignment(
  input: AIAutoGradeAssignmentInput
): Promise<AIAutoGradeAssignmentOutput> {
  return aiAutoGradeAssignmentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiAutoGradeAssignmentPrompt',
  input: {schema: AIAutoGradeAssignmentInputSchema},
  output: {schema: AIAutoGradeAssignmentOutputSchema},
  prompt: `You are an AI assistant specialized in grading student assignments.

  You will receive the student's answer and a list of keywords/concepts from the teacher.
  Your goal is to assess the student's answer based on the presence and understanding of these keywords/concepts.

  Provide a score and a detailed reasoning for the assigned score. Explain which keywords were found, their context, and if the student demonstrated understanding.

  Consider synonyms and related concepts when evaluating the student's answer.

  Student Answer: {{media url=studentAnswerDataUri}}
  Keywords/Concepts: {{{keywords}}}

  Score:`,
});

const aiAutoGradeAssignmentFlow = ai.defineFlow(
  {
    name: 'aiAutoGradeAssignmentFlow',
    inputSchema: AIAutoGradeAssignmentInputSchema,
    outputSchema: AIAutoGradeAssignmentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
