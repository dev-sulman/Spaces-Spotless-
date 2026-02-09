'use server';

/**
 * @fileOverview Generates a customized cleaning plan based on user needs and preferences.
 *
 * - generateCustomCleaningPlan - A function that generates the cleaning plan.
 * - CustomCleaningPlanInput - The input type for the generateCustomCleaningPlan function.
 * - CustomCleaningPlanOutput - The return type for the generateCustomCleaningPlan function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CustomCleaningPlanInputSchema = z.object({
  propertyType: z.enum(['residential', 'commercial']).describe('The type of property to be cleaned.'),
  cleaningType: z.string().describe('The type of cleaning service requested.'),
  needs: z.string().describe('Specific cleaning needs and preferences of the user.'),
  size: z.string().describe('Size of the property to be cleaned.'),
});
export type CustomCleaningPlanInput = z.infer<typeof CustomCleaningPlanInputSchema>;

const CustomCleaningPlanOutputSchema = z.object({
  planDetails: z.string().describe('A detailed custom cleaning plan based on the user input.'),
});
export type CustomCleaningPlanOutput = z.infer<typeof CustomCleaningPlanOutputSchema>;

export async function generateCustomCleaningPlan(input: CustomCleaningPlanInput): Promise<CustomCleaningPlanOutput> {
  return customCleaningPlanFlow(input);
}

const prompt = ai.definePrompt({
  name: 'customCleaningPlanPrompt',
  input: {schema: CustomCleaningPlanInputSchema},
  output: {schema: CustomCleaningPlanOutputSchema},
  prompt: `You are an expert cleaning service planner. Based on the user's input, create a customized cleaning plan.

Property Type: {{{propertyType}}}
Cleaning Type: {{{cleaningType}}}
Specific Needs: {{{needs}}}
Property Size: {{{size}}}

Provide a detailed cleaning plan tailored to the user's specific requirements and preferences. The plan should be clear and actionable.

Output format: should include the type of service, frequency, cleaning areas and other considerations and recommendations. It should include a numbered list of tasks specific to cleaning the property.
`,
});

const customCleaningPlanFlow = ai.defineFlow(
  {
    name: 'customCleaningPlanFlow',
    inputSchema: CustomCleaningPlanInputSchema,
    outputSchema: CustomCleaningPlanOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
