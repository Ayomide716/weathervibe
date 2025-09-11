'use server';

/**
 * @fileOverview Provides clothing suggestions based on weather conditions.
 *
 * - generateClothingSuggestion - A function that takes weather conditions and returns clothing advice.
 * - ClothingSuggestionInput - The input type for the generateClothingSuggestion function.
 * - ClothingSuggestionOutput - The return type for the generateClothingSuggestion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ClothingSuggestionInputSchema = z.object({
  weatherCondition: z
    .string()
    .describe('The current weather condition (e.g., sunny, cloudy, rainy).'),
  temperature: z.number().describe('The current temperature in Celsius.'),
});

export type ClothingSuggestionInput = z.infer<typeof ClothingSuggestionInputSchema>;

const ClothingSuggestionOutputSchema = z.object({
  suggestion: z
    .string()
    .describe('A friendly and practical clothing suggestion based on the weather.'),
});

export type ClothingSuggestionOutput = z.infer<typeof ClothingSuggestionOutputSchema>;

export async function generateClothingSuggestion(input: ClothingSuggestionInput): Promise<ClothingSuggestionOutput> {
  return clothingSuggestionFlow(input);
}

const clothingSuggestionPrompt = ai.definePrompt({
  name: 'clothingSuggestionPrompt',
  input: {schema: ClothingSuggestionInputSchema},
  output: {schema: ClothingSuggestionOutputSchema},
  prompt: `You are a friendly fashion advisor. Based on the current weather condition of "{{weatherCondition}}" and a temperature of {{temperature}}°C, provide a practical and concise clothing suggestion.

Keep the advice to 2-3 short sentences. Start with a friendly opening.

Example for Sunny, 25°C:
"It's a beautiful day! A light t-shirt and shorts would be perfect. Don't forget your sunglasses!"

Example for Rainy, 10°C:
"Looks like a wet one! Grab a waterproof jacket and some boots to stay dry. An umbrella is a must-have."

Now, generate a suggestion for the given conditions.
`,
});

const clothingSuggestionFlow = ai.defineFlow(
  {
    name: 'clothingSuggestionFlow',
    inputSchema: ClothingSuggestionInputSchema,
    outputSchema: ClothingSuggestionOutputSchema,
  },
  async input => {
    const {output} = await clothingSuggestionPrompt(input);
    return output!;
  }
);
