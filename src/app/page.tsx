import { WeatherPage } from "@/components/weather/weather-page";
import { getWeatherDataByCity, defaultCity } from "@/lib/weather-data";

export default function Home() {
  const initialWeatherData = getWeatherDataByCity(defaultCity);

  if (!initialWeatherData) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background text-foreground">
        Could not load initial weather data.
      </div>
    );
  }

  return (
    <WeatherPage initialData={initialWeatherData} />
  );
}
