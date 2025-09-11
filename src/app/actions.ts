'use server';

import { generateAdaptiveTheme, type AdaptiveThemeInput, type AdaptiveThemeOutput } from '@/ai/flows/adaptive-color-theme';
import { generateClothingSuggestion, type ClothingSuggestionInput, type ClothingSuggestionOutput } from '@/ai/flows/clothing-suggestions';

export async function getAdaptiveTheme(input: AdaptiveThemeInput): Promise<AdaptiveThemeOutput> {
  try {
    const theme = await generateAdaptiveTheme(input);
    return theme;
  } catch (error) {
    console.error("Error generating adaptive theme:", error);
    // Return a default theme in case of an error
    return {
      primaryColor: '#FFFFFF',
      backgroundColor: '#0F172A',
      accentColor: '#3B82F6',
    };
  }
}

export async function getClothingSuggestion(input: ClothingSuggestionInput): Promise<ClothingSuggestionOutput> {
    const suggestion = await generateClothingSuggestion(input);
    return suggestion;
}
