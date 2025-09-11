'use server';

import { generateAdaptiveTheme, type AdaptiveThemeInput, type AdaptiveThemeOutput } from '@/ai/flows/adaptive-color-theme';

export async function getAdaptiveTheme(input: AdaptiveThemeInput): Promise<AdaptiveThemeOutput> {
  try {
    const theme = await generateAdaptiveTheme(input);
    return theme;
  } catch (error) {
    console.error("Error generating adaptive theme:", error);
    // Return a default theme in case of an error
    return {
      primaryColor: '#7EC0EE',
      backgroundColor: '#EBF4FA',
      accentColor: '#B39DDB',
    };
  }
}
