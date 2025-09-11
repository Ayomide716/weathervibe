import type { DailyForecast as DailyForecastType } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { WeatherIcon } from '../icons/weather-icon';

interface DailyForecastProps {
  data: DailyForecastType[];
}

export function DailyForecast({ data }: DailyForecastProps) {
  return (
    <div className="w-full animate-fade-in" style={{ animationDelay: '0.4s' }}>
      <h2 className="text-lg font-semibold mb-3 px-1">5-Day Forecast</h2>
      <div className="space-y-2">
        {data.map((day, index) => (
          <Card key={index} className="bg-card/70 backdrop-blur-sm border-white/20">
            <CardContent className="flex items-center justify-between p-3">
              <p className="font-medium w-12">{day.day}</p>
              <WeatherIcon condition={day.condition} className="w-8 h-8 mx-auto" />
              <div className="flex items-center gap-4 w-24 justify-end">
                <p className="font-semibold">H: {day.high}°</p>
                <p className="text-muted-foreground">L: {day.low}°</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
