import { WeatherPage } from "@/components/weather/weather-page";
import { getWeatherDataByCity, defaultCity } from "@/lib/weather-data";
import { MobileStatusBar } from "@/components/general/mobile-status-bar";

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
    <div className="w-[390px] h-[844px] bg-white dark:bg-black rounded-[40px] shadow-2xl overflow-hidden border-4 border-black dark:border-gray-700">
      <div className="h-full w-full relative">
        <MobileStatusBar />
        <div className="h-full pt-10">
            <WeatherPage initialData={initialWeatherData} />
        </div>
      </div>
    </div>
  );
}
