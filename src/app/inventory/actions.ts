'use server';

import { 
  getPredictiveStockRecommendations,
  type PredictiveStockRecommendationsInput,
  type PredictiveStockRecommendationsOutput
} from '@/ai/flows/predictive-stock-recommendations';
import { z } from 'zod';

const formSchema = z.object({
  historicalData: z.string(),
  currentStockLevels: z.string(),
  leadTimes: z.string(),
  storageCapacities: z.string(),
});

type State = {
  data: PredictiveStockRecommendationsOutput | null;
  error: string | null;
  message: string;
}

export async function getRecommendations(
  prevState: State,
  formData: FormData
): Promise<State> {
  const validatedFields = formSchema.safeParse({
    historicalData: formData.get('historicalData'),
    currentStockLevels: formData.get('currentStockLevels'),
    leadTimes: formData.get('leadTimes'),
    storageCapacities: formData.get('storageCapacities'),
  });

  if (!validatedFields.success) {
    return {
      data: null,
      error: 'Invalid form data.',
      message: 'Please check your inputs.',
    };
  }

  try {
    const result = await getPredictiveStockRecommendations(validatedFields.data as PredictiveStockRecommendationsInput);
    return {
      data: result,
      error: null,
      message: 'Successfully generated recommendations.',
    };
  } catch (e) {
    const error = e instanceof Error ? e.message : 'An unknown error occurred.';
    return {
      data: null,
      error,
      message: 'Failed to generate recommendations.',
    };
  }
}
