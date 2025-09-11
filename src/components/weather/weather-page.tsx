'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useLocations } from '@/hooks/use-locations';
import type { WeatherData } from '@/lib/types';
import { getWeatherDataByCity } from '@/lib/weather-data';
import { useToast } from '@/hooks/use-toast';

import { Form, FormControl, FormField, FormItem } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';
import { WeatherBackground } from './weather-background';
import { ThemeAdapter } from './theme-adapter';
import { LocationManager } from './location-manager';
import { CurrentWeather } from './current-weather';
import { HourlyForecast } from './hourly-forecast';
import { DailyForecast } from './daily-forecast';
import { Separator } from '../ui/separator';
import { ClothingSuggestions } from './clothing-suggestions';
import { WeatherMap } from './weather-map';

interface WeatherPageProps {
  initialData: WeatherData;
}

const formSchema = z.object({
  city: z.string().min(2, {
    message: 'City name must be at least 2 characters.',
  }),
});

export function WeatherPage({ initialData }: WeatherPageProps) {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(initialData);
  const [isLoading, setIsLoading] = useState(false);
  const { locations, isLoaded } = useLocations();
  const { toast } = useToast();
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { city: '' },
  });
  
  const handleLocationSelect = async (city: string) => {
    setIsLoading(true);
    setWeatherData(null);
    try {
      const newData = await getWeatherDataByCity(city);
      if (newData) {
        setWeatherData(newData);
      } else {
        toast({
          variant: 'destructive',
          title: 'Location not found',
          description: `We don't have weather data for "${city}".`,
        });
        // Restore previous data if new one isn't found, or initial if it was the first load
        const lastValidCity = weatherData?.city || initialData.city;
        const previousData = await getWeatherDataByCity(lastValidCity);
        setWeatherData(previousData || initialData);
      }
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to fetch weather data.',
      });
      setWeatherData(initialData);
    } finally {
      setIsLoading(false);
      form.reset({ city: '' });
    }
  };

  useEffect(() => {
    if (isLoaded && locations.length > 0 && locations[0].city !== weatherData?.city) {
      handleLocationSelect(locations[0].city);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoaded]);


  async function onSubmit(values: z.infer<typeof formSchema>) {
    await handleLocationSelect(values.city);
  }

  return (
    <div className="relative min-h-screen w-full bg-background transition-colors duration-1000">
      {weatherData && <WeatherBackground condition={weatherData.current.condition} />}
      {weatherData && <ThemeAdapter
        condition={weatherData.current.condition}
        temperature={weatherData.current.temp}
      />}
      <main className="relative z-10 mx-auto max-w-md p-4 sm:p-6" key={weatherData?.city}>
        <header className="flex items-center justify-between mb-6">
          <h1 className="text-xl font-bold text-foreground">WeatherVibe</h1>
          {weatherData && <LocationManager
            currentCity={weatherData.city}
            onLocationSelect={handleLocationSelect}
          />}
        </header>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="flex items-center gap-2 mb-8">
            <FormField
              control={form.control}
              name="city"
              render={({ field }) => (
                <FormItem className="flex-grow">
                  <FormControl>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input 
                        placeholder="Search for a city..." 
                        {...field} 
                        className="pl-9 bg-background/50"
                        disabled={isLoading}
                      />
                    </div>
                  </FormControl>
                </FormItem>
              )}
            />
            <Button type="submit" size="icon" className="flex-shrink-0" disabled={isLoading}>
              <Search className="h-4 w-4" />
            </Button>
          </form>
        </Form>
        
        <div className="flex flex-col gap-10">
            <CurrentWeather data={weatherData} />
            {weatherData && (
              <>
                <Separator />
                <ClothingSuggestions condition={weatherData.current.condition} temperature={weatherData.current.temp} />
                <Separator />
                <HourlyForecast data={weatherData.hourly} />
                <Separator />
                <DailyForecast data={weatherData.daily} />
                <Separator />
                <WeatherMap city={weatherData.city} />
              </>
            )}
        </div>
      </main>
    </div>
  );
}
