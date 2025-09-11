'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Map } from 'lucide-react';

interface WeatherMapProps {
  city: string;
}

export function WeatherMap({ city }: WeatherMapProps) {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  const mapUrl = `https://www.google.com/maps/embed/v1/place?key=${apiKey}&q=${encodeURIComponent(city)}`;

  return (
    <Card className="bg-card/70">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-lg font-semibold">Weather Map</CardTitle>
        <Map className="h-5 w-5 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="aspect-video w-full bg-muted rounded-md mt-2 flex items-center justify-center overflow-hidden">
          {apiKey ? (
            <iframe
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              src={mapUrl}
            ></iframe>
          ) : (
            <p className="text-sm text-muted-foreground p-4 text-center">
              Please add your Google Maps API key to the .env file to display the map.
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
