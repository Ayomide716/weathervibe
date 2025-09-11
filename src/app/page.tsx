import { WeatherPage } from "@/components/weather/weather-page";
import { getWeatherDataByCity, defaultCity } from "@/lib/weather-data";

export default async function Home() {
  const initialWeatherData = await getWeatherDataByCity(defaultCity);

  if (!initialWeatherData) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background text-foreground p-4 text-center">
        Could not load initial weather data. Please ensure you have a valid 
        <code className="mx-2 px-1 rounded-md bg-muted">NEXT_PUBLIC_OPENWEATHER_API_KEY</code> 
        in your .env file and that your network connection is working.
      </div>
    );
  }

  return (
    <WeatherPage initialData={initialWeatherData} />
  );
}
