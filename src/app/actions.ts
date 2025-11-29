
'use server';

import { z } from 'zod';
import { summarizeModule } from '@/ai/flows/ai-summarize-module';
import { aiAutoGradeAssignment } from '@/ai/flows/ai-auto-grade-assignment';

async function fileToDataUri(file: File): Promise<string> {
  const buffer = await file.arrayBuffer();
  const base64 = Buffer.from(buffer).toString('base64');
  return `data:${file.type};base64,${base64}`;
}

const summarizeSchema = z.object({
  file: z
    .instanceof(File)
    .refine((file) => file.size > 0, 'File cannot be empty.')
    .refine(
      (file) => file.type === 'application/pdf',
      'Only PDF files are supported.'
    ),
});

export type SummarizeState = {
  summary?: string;
  error?: string;
};

export async function summarizeAction(
  prevState: SummarizeState,
  formData: FormData
): Promise<SummarizeState> {
  const validatedFields = summarizeSchema.safeParse({
    file: formData.get('file'),
  });

  if (!validatedFields.success) {
    return { error: validatedFields.error.flatten().fieldErrors.file?.[0] };
  }

  const { file } = validatedFields.data;

  try {
    const fileDataUri = await fileToDataUri(file);
    const result = await summarizeModule({ fileDataUri });
    if (!result.summaryText) {
        return { error: 'The AI could not generate a summary for this file.'}
    }
    return { summary: result.summaryText };
  } catch (e) {
    console.error(e);
    return { error: 'An unexpected error occurred while summarizing the module.' };
  }
}

const gradeSchema = z.object({
    file: z
      .instanceof(File)
      .refine((file) => file.size > 0, 'File cannot be empty.')
      .refine(
        (file) => file.type === 'application/pdf',
        'Only PDF files are supported.'
      ),
    keywords: z.string().min(1, 'Keywords are required.'),
  });
  
  export type GradeState = {
    score?: number;
    reasoning?: string;
    error?: string;
  };
  
  export async function gradeAction(
    prevState: GradeState,
    formData: FormData
  ): Promise<GradeState> {
    const validatedFields = gradeSchema.safeParse({
      file: formData.get('file'),
      keywords: formData.get('keywords'),
    });
  
    if (!validatedFields.success) {
      const errors = validatedFields.error.flatten().fieldErrors;
      return { error: errors.file?.[0] || errors.keywords?.[0] };
    }
  
    const { file, keywords } = validatedFields.data;
    const keywordList = keywords.split(',').map(k => k.trim()).filter(Boolean);

    if (keywordList.length === 0) {
        return { error: 'Please provide at least one keyword.'}
    }
  
    try {
      const studentAnswerDataUri = await fileToDataUri(file);
      const result = await aiAutoGradeAssignment({
        studentAnswerDataUri,
        keywords: keywordList,
      });

      if (result.score === undefined || !result.reasoning) {
        return { error: 'The AI could not grade this submission.'}
      }

      return { score: result.score, reasoning: result.reasoning };
    } catch (e) {
      console.error(e);
      return { error: 'An unexpected error occurred while grading the assignment.' };
    }
  }
