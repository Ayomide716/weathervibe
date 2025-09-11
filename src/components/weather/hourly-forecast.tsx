import type { HourlyForecast as HourlyForecastType } from '@/lib/types';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { Card, CardContent } from '@/components/ui/card';
import { WeatherIcon } from '../icons/weather-icon';

interface HourlyForecastProps {
  data: HourlyForecastType[];
}

export function HourlyForecast({ data }: HourlyForecastProps) {
  return (
    <div className="w-full animate-fade-in" style={{ animationDelay: '0.2s' }}>
      <h2 className="text-lg font-semibold mb-3 px-1">Hourly Forecast</h2>
      <ScrollArea className="w-full whitespace-nowrap">
        <div className="flex w-max space-x-4 pb-4">
          {data.map((hour, index) => (
            <Card key={index} className="flex-shrink-0 w-28 text-center bg-card/70 backdrop-blur-sm border-white/20">
              <CardContent className="flex flex-col items-center justify-center p-4 gap-2">
                <p className="font-medium text-sm">{hour.time}</p>
                <WeatherIcon condition={hour.condition} className="w-10 h-10" />
                <p className="font-bold text-lg">{hour.temp}°</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </div>
  );
}
