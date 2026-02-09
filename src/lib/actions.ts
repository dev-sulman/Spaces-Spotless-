'use server';

import { generateCustomCleaningPlan, CustomCleaningPlanInput, CustomCleaningPlanOutput } from '@/ai/flows/custom-cleaning-plan-generator';
import { z } from 'zod';

const formSchema = z.object({
  propertyType: z.enum(['residential', 'commercial']),
  cleaningType: z.string().min(1, "Cleaning type is required."),
  size: z.string().min(1, "Size is required."),
  needs: z.string(),
});

type ActionResponse = {
    success: boolean;
    plan?: CustomCleaningPlanOutput;
    error?: string;
}

export async function getCustomCleaningPlan(data: CustomCleaningPlanInput): Promise<ActionResponse> {
    const parsedData = formSchema.safeParse(data);
    if (!parsedData.success) {
        return { success: false, error: 'Invalid input data.' };
    }
    
    try {
        const plan = await generateCustomCleaningPlan(parsedData.data);
        return { success: true, plan };
    } catch (error) {
        console.error("Error generating cleaning plan:", error);
        return { success: false, error: "Failed to generate a custom plan. Please try again." };
    }
}
