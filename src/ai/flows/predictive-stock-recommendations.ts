'use server';

/**
 * @fileOverview Provides predictive stock level recommendations for raw materials.
 *
 * - getPredictiveStockRecommendations - A function that returns stock level recommendations.
 * - PredictiveStockRecommendationsInput - The input type for the getPredictiveStockRecommendations function.
 * - PredictiveStockRecommendationsOutput - The return type for the getPredictiveStockRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictiveStockRecommendationsInputSchema = z.object({
  historicalData: z.string().describe('Historical production and sales data.'),
  currentStockLevels: z.string().describe('Current stock levels of raw materials.'),
  leadTimes: z.string().describe('Lead times for procuring raw materials.'),
  storageCapacities: z.string().describe('Storage capacities for raw materials.'),
});
export type PredictiveStockRecommendationsInput = z.infer<typeof PredictiveStockRecommendationsInputSchema>;

const PredictiveStockRecommendationsOutputSchema = z.object({
  recommendedStockLevels: z.string().describe('Recommended stock levels for each raw material.'),
  materialsAboutToExpire: z.string().describe('List of materials that are about to expire with expiration dates.'),
  reasons: z.string().describe('Reasons for the stock level recommendations.'),
});
export type PredictiveStockRecommendationsOutput = z.infer<typeof PredictiveStockRecommendationsOutputSchema>;

export async function getPredictiveStockRecommendations(input: PredictiveStockRecommendationsInput): Promise<PredictiveStockRecommendationsOutput> {
  return predictiveStockRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictiveStockRecommendationsPrompt',
  input: {schema: PredictiveStockRecommendationsInputSchema},
  output: {schema: PredictiveStockRecommendationsOutputSchema},
  prompt: `You are an expert in inventory management and supply chain optimization.

  Based on the historical production and sales data, current stock levels, lead times, and storage capacities, provide predictive stock level recommendations for raw materials.

  Also, identify materials that are about to expire and provide their expiration dates.

  Historical Data: {{{historicalData}}}
  Current Stock Levels: {{{currentStockLevels}}}
  Lead Times: {{{leadTimes}}}
  Storage Capacities: {{{storageCapacities}}}

  Provide the recommendations in a clear and concise manner, including the reasons for the recommendations.
  Format the output as a JSON object matching the PredictiveStockRecommendationsOutputSchema.
  `,
});

const predictiveStockRecommendationsFlow = ai.defineFlow(
  {
    name: 'predictiveStockRecommendationsFlow',
    inputSchema: PredictiveStockRecommendationsInputSchema,
    outputSchema: PredictiveStockRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
