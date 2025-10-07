
'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating creative tasks based on available educational assets.
 *
 * It includes:
 * - `generateCreativeTasks`: An exported function to trigger the flow.
 * - `GenerateCreativeTasksInput`: The input schema for the flow.
 * - `GenerateCreativeTasksOutput`: The output schema for the flow.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateCreativeTasksInputSchema = z.object({
  educationalAssets: z
    .string()
    .describe('A description of available educational assets.'),
  taskType: z
    .string()
    .describe(
      'The type of creative task to generate, e.g., writing prompt, art project, science experiment.'
    ),
  gradeLevel: z.string().describe('The grade level for the creative task.'),
  topic: z.string().describe('The specific topic for the creative task.'),
});
export type GenerateCreativeTasksInput = z.infer<typeof GenerateCreativeTasksInputSchema>;

const GenerateCreativeTasksOutputSchema = z.object({
  taskTitle: z.string().describe('The title of the generated creative task.'),
  taskDescription: z
    .string()
    .describe('A detailed description of the generated creative task.'),
  materials: z
    .string()
    .optional()
    .describe('A list of materials needed for the task, if applicable.'),
  instructions: z
    .string()
    .describe('Step-by-step instructions for completing the task.'),
  expectedOutcome: z
    .string()
    .describe('A description of the expected learning outcome of the task.'),
});
export type GenerateCreativeTasksOutput = z.infer<typeof GenerateCreativeTasksOutputSchema>;

const generateCreativeTasksPrompt = ai.definePrompt({
  name: 'generateCreativeTasksPrompt',
  input: {schema: GenerateCreativeTasksInputSchema},
  output: {schema: GenerateCreativeTasksOutputSchema},
  prompt: `You are an experienced educator skilled at creating engaging and educational tasks.

  Based on the provided educational assets, generate an original creative task of the specified type for the given grade level and topic.

  Educational Assets: {{{educationalAssets}}}
  Task Type: {{{taskType}}}
  Grade Level: {{{gradeLevel}}}
  Topic: {{{topic}}}

  The generated task should include a title, a detailed description, a list of materials (if applicable), step-by-step instructions, and a description of the expected learning outcome.

  Ensure that the task is appropriate for the specified grade level and aligns with the topic.
  `,
});

const generateCreativeTasksFlow = ai.defineFlow(
  {
    name: 'generateCreativeTasksFlow',
    inputSchema: GenerateCreativeTasksInputSchema,
    outputSchema: GenerateCreativeTasksOutputSchema,
  },
  async input => {
    const {output} = await generateCreativeTasksPrompt(input);
    if (!output) {
      throw new Error("The AI model failed to generate a task. Please try again with a different topic or input.");
    }
    return output;
  }
);


export async function generateCreativeTasks(input: GenerateCreativeTasksInput): Promise<GenerateCreativeTasksOutput> {
  return generateCreativeTasksFlow(input);
}
