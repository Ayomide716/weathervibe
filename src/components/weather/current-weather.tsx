import type { WeatherData } from '@/lib/types';
import { WeatherIcon } from '../icons/weather-icon';

interface CurrentWeatherProps {
  data: WeatherData;
}

export function CurrentWeather({ data }: CurrentWeatherProps) {
  return (
    <div className="flex flex-col items-center text-center text-foreground animate-fade-in">
      <h1 className="text-4xl font-bold tracking-tight">{data.city}</h1>
      <p className="text-lg text-muted-foreground">{data.country}</p>
      
      <div className="my-8">
        <WeatherIcon condition={data.current.condition} className="w-32 h-32 drop-shadow-lg" />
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
    </div>
  );
}
