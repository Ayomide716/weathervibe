'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Map } from 'lucide-react';

interface WeatherMapProps {
  city: string;
}

// NOTE: This is a placeholder for a real map component.
// In a real app, you would use a library like react-leaflet or an iframe
// to an external map service.
export function WeatherMap({ city }: WeatherMapProps) {
  const mapUrl = `https://www.google.com/maps/embed/v1/place?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}&q=${encodeURIComponent(city)}`;
  
  return (
    <Card className="bg-card/70">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-lg font-semibold">Weather Map</CardTitle>
        <Map className="h-5 w-5 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="aspect-video w-full bg-muted rounded-md mt-2 flex items-center justify-center overflow-hidden">
          <p className="text-sm text-muted-foreground p-4 text-center">
            Weather map for {city} would be displayed here.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
