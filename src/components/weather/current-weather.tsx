import type { WeatherData } from '@/lib/types';
import { WeatherIcon } from '../icons/weather-icon';
import { Card, CardContent } from '../ui/card';
import { Wind, Droplets, Sun } from 'lucide-react';

interface CurrentWeatherProps {
  data: WeatherData;
}

export function CurrentWeather({ data }: CurrentWeatherProps) {
  return (
    <div className="flex flex-col items-center text-center text-foreground">
      <h1 className="text-4xl font-bold tracking-tight">{data.city}</h1>
      <p className="text-lg text-muted-foreground">{data.country}</p>
      
      <div className="my-8">
        <WeatherIcon condition={data.current.condition} className="w-32 h-32" />
      </div>

      <p className="text-7xl font-bold tracking-tighter -mt-4">
        {data.current.temp}°
      </p>
      <p className="text-xl font-medium">{data.current.condition}</p>
      
      <div className="flex gap-4 text-lg mt-2">
        <span>H: {data.current.high}°</span>
        <span>L: {data.current.low}°</span>
      </div>

      <p className="mt-6 text-base text-foreground/80 max-w-sm">
        {data.current.description}
      </p>

      <div className="grid grid-cols-3 gap-4 w-full max-w-sm mt-8 text-sm">
        <Card className="bg-card/70">
            <CardContent className="p-3 flex flex-col items-center gap-1">
                <Wind className="w-5 h-5 text-muted-foreground" />
                <span className="font-semibold">{data.current.windSpeed} km/h</span>
                <span className="text-xs text-muted-foreground">Wind</span>
            </CardContent>
        </Card>
        <Card className="bg-card/70">
            <CardContent className="p-3 flex flex-col items-center gap-1">
                <Droplets className="w-5 h-5 text-muted-foreground" />
                <span className="font-semibold">{data.current.humidity}%</span>
                <span className="text-xs text-muted-foreground">Humidity</span>
            </CardContent>
        </Card>
        <Card className="bg-card/70">
            <CardContent className="p-3 flex flex-col items-center gap-1">
                <Sun className="w-5 h-5 text-muted-foreground" />
                <span className="font-semibold">{data.current.uvIndex}</span>
                <span className="text-xs text-muted-foreground">UV Index</span>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
