'use client';

import { useEffect } from 'react';
import { getAdaptiveTheme } from '@/app/actions';
import { hexToHsl } from '@/lib/utils';
import type { WeatherCondition } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

interface ThemeAdapterProps {
  condition: WeatherCondition;
  temperature: number;
}

export function ThemeAdapter({ condition, temperature }: ThemeAdapterProps) {
  const { toast } = useToast();

  useEffect(() => {
    async function updateTheme() {
      try {
        const theme = await getAdaptiveTheme({ weatherCondition: condition, temperature });
        
        const root = document.documentElement;

        const primaryHsl = hexToHsl(theme.primaryColor);
        if (primaryHsl) {
          root.style.setProperty('--primary', `${primaryHsl[0]} ${primaryHsl[1]}% ${primaryHsl[2]}%`);
        }

        const backgroundHsl = hexToHsl(theme.backgroundColor);
        if (backgroundHsl) {
          root.style.setProperty('--background', `${backgroundHsl[0]} ${backgroundHsl[1]}% ${backgroundHsl[2]}%`);
        }

        const accentHsl = hexToHsl(theme.accentColor);
        if (accentHsl) {
          root.style.setProperty('--accent', `${accentHsl[0]} ${accentHsl[1]}% ${accentHsl[2]}%`);
        }
      } catch (error) {
        console.error("Failed to update theme:", error);
        toast({
          variant: "destructive",
          title: "Theme Error",
          description: "Could not dynamically update the theme.",
        });
      }
    }

    updateTheme();
  }, [condition, temperature, toast]);

  return null;
}
