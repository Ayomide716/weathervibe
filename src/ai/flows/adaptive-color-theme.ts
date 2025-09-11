'use server';

/**
 * @fileOverview Dynamically adjusts the app's color theme based on the current weather conditions.
 *
 * - generateAdaptiveTheme - A function that takes weather conditions as input and returns an adaptive color theme.
 * - AdaptiveThemeInput - The input type for the generateAdaptiveTheme function.
 * - AdaptiveThemeOutput - The return type for the generateAdaptiveTheme function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdaptiveThemeInputSchema = z.object({
  weatherCondition: z
    .string()
    .describe('The current weather condition (e.g., sunny, cloudy, rainy).'),
  temperature: z.number().describe('The current temperature in Celsius.'),
});

export type AdaptiveThemeInput = z.infer<typeof AdaptiveThemeInputSchema>;

const AdaptiveThemeOutputSchema = z.object({
  primaryColor: z
    .string()
    .describe('The primary color for the theme in hex format (e.g., #FFFFFF).'),
  backgroundColor: z
    .string()
    .describe('The background color for the theme in hex format (e.g., #0F172A).'),
  accentColor: z
    .string()
    .describe('The accent color for the theme in hex format (e.g., #334155).'),
});

export type AdaptiveThemeOutput = z.infer<typeof AdaptiveThemeOutputSchema>;

export async function generateAdaptiveTheme(input: AdaptiveThemeInput): Promise<AdaptiveThemeOutput> {
  return adaptiveColorThemeFlow(input);
}

const adaptiveColorThemePrompt = ai.definePrompt({
  name: 'adaptiveColorThemePrompt',
  input: {schema: AdaptiveThemeInputSchema},
  output: {schema: AdaptiveThemeOutputSchema},
  prompt: `Based on the current weather condition "{{{weatherCondition}}}" and temperature {{{temperature}}}°C, suggest an adaptive color theme for a modern, minimalist weather app.

The color theme should include:
- A primary color for text and important elements.
- A background color that sets the mood.
- An accent color for secondary elements and highlights.

The overall aesthetic should be clean, professional, and visually appealing, avoiding overly bright or "cartoonish" colors. The theme should work well in both light and dark mode contexts, but you are designing for a dark-mode first UI.

Output the colors in hex format.

Example for Sunny, 25°C:
- Primary: #FFFFFF
- Background: #0F172A (dark blue)
- Accent: #3B82F6 (a nice blue)

Example for Cloudy, 15°C:
- Primary: #E5E7EB (light grey)
- Background: #1F2937 (cool dark grey)
- Accent: #6B7280 (medium grey)

Example for Rainy, 10°C:
- Primary: #D1D5DB (pale grey)
- Background: #111827 (very dark blue/grey)
- Accent: #4B5563 (steel blue)

Now, generate a theme for the given conditions.
`,
});

const adaptiveColorThemeFlow = ai.defineFlow(
  {
    name: 'adaptiveColorThemeFlow',
    inputSchema: AdaptiveThemeInputSchema,
    outputSchema: AdaptiveThemeOutputSchema,
  },
  async input => {
    const {output} = await adaptiveColorThemePrompt(input);
    return output!;
  }
);
