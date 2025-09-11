'use client';

import { useState } from 'react';
import { Shirt } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getClothingSuggestion } from '@/app/actions';
import type { WeatherCondition } from '@/lib/types';
import { Skeleton } from '../ui/skeleton';

interface ClothingSuggestionsProps {
  condition: WeatherCondition;
  temperature: number;
}

export function ClothingSuggestions({ condition, temperature }: ClothingSuggestionsProps) {
  const [suggestion, setSuggestion] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleGetSuggestion = async () => {
    setIsLoading(true);
    setSuggestion(null);
    try {
      const result = await getClothingSuggestion({ weatherCondition: condition, temperature });
      setSuggestion(result.suggestion);
    } catch (error) {
      console.error('Failed to get clothing suggestion:', error);
      setSuggestion('Sorry, I couldn\'t come up with a suggestion right now.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="bg-card/30 border-border/50">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-lg font-semibold">What to Wear</CardTitle>
        <Shirt className="h-5 w-5 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        {suggestion && !isLoading && (
            <p className="text-sm text-foreground/80 pt-2">{suggestion}</p>
        )}
        {isLoading && <Skeleton className="h-10 w-full" />}
        {!suggestion && !isLoading && (
            <p className="text-sm text-muted-foreground pt-2">Get an AI-powered clothing recommendation.</p>
        )}
        <Button onClick={handleGetSuggestion} disabled={isLoading} size="sm" className="mt-4 w-full sm:w-auto">
          {isLoading ? 'Thinking...' : 'Get Suggestion'}
        </Button>
      </CardContent>
    </Card>
  );
}
