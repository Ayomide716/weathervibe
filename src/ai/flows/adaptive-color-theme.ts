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
    .describe('The primary color for the theme in hex format (e.g., #7EC0EE).'),
  backgroundColor: z
    .string()
    .describe('The background color for the theme in hex format (e.g., #EBF4FA).'),
  accentColor: z
    .string()
    .describe('The accent color for the theme in hex format (e.g., #B39DDB).'),
});

export type AdaptiveThemeOutput = z.infer<typeof AdaptiveThemeOutputSchema>;

export async function generateAdaptiveTheme(input: AdaptiveThemeInput): Promise<AdaptiveThemeOutput> {
  return adaptiveColorThemeFlow(input);
}

const adaptiveColorThemePrompt = ai.definePrompt({
  name: 'adaptiveColorThemePrompt',
  input: {schema: AdaptiveThemeInputSchema},
  output: {schema: AdaptiveThemeOutputSchema},
  prompt: `Based on the current weather condition "{{{weatherCondition}}}" and temperature {{{temperature}}}°C, suggest an adaptive color theme for a mobile weather app.

The color theme should include:
- A primary color that evokes the current weather.
- A background color that maintains a light and airy feel.
- An accent color that adds a subtle, cool contrast.

Output the colors in hex format.

Example:
If the weather condition is sunny and the temperature is 25°C, the colors could be:
- Primary color: #7EC0EE (sky blue)
- Background color: #EBF4FA (very light blue)
- Accent color: #B39DDB (light purple)

If the weather condition is cloudy and the temperature is 15°C, the colors could be:
- Primary color: #90A4AE (grey-blue)
- Background color: #ECEFF1 (light grey)
- Accent color: #CFD8DC (pale grey)

If the weather condition is rainy and the temperature is 10°C, the colors could be:
- Primary color: #546E7A (dark grey-blue)
- Background color: #607D8B (grey-blue)
- Accent color: #78909C (steel blue)

Ensure that the colors are visually appealing and suitable for a mobile app interface.

Here is the color theme:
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
