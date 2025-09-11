
import type { WeatherData, WeatherCondition, HourlyForecast, DailyForecast, CurrentWeather } from './types';

const API_KEY = process.env.NEXT_PUBLIC_OPENWEATHER_API_KEY;
const API_BASE_URL = 'https://api.openweathermap.org/data/2.5';


function mapCondition(code: number): WeatherCondition {
    if (code >= 200 && code < 300) return 'Stormy';
    if (code >= 300 && code < 600) return 'Rainy';
    if (code >= 600 && code < 700) return 'Cloudy'; // Snow, but we'll map to cloudy
    if (code >= 700 && code < 800) return 'Cloudy'; // Atmosphere
    if (code === 800) return 'Sunny';
    if (code === 801) return 'Partly Cloudy';
    if (code > 801) return 'Cloudy';
    return 'Sunny';
}

export const allCities = [
    'New York', 'London', 'Tokyo', 'Sydney', 'Paris', 'Dubai', 
    'Los Angeles', 'Chicago', 'Toronto', 'Berlin', 'Moscow', 'Beijing',
    'Singapore', 'Hong Kong', 'Seoul', 'Mumbai', 'Sao Paulo', 'Mexico City'
];
export const defaultCity = 'New York';


export async function getWeatherDataByCity(city: string): Promise<WeatherData | undefined> {
    if (!API_KEY) {
        console.error("OpenWeatherMap API key is missing.");
        return undefined;
    }

    try {
        // Fetch current weather and forecast in parallel
        const [currentWeatherResponse, forecastResponse] = await Promise.all([
            fetch(`${API_BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=metric`),
            fetch(`${API_BASE_URL}/forecast?q=${city}&appid=${API_KEY}&units=metric`)
        ]);

        if (!currentWeatherResponse.ok) {
            console.error(`Failed to fetch current weather for ${city}:`, await currentWeatherResponse.text());
            return undefined;
        }
        if (!forecastResponse.ok) {
            console.error(`Failed to fetch forecast for ${city}:`, await forecastResponse.text());
            return undefined;
        }

        const currentData = await currentWeatherResponse.json();
        const forecastData = await forecastResponse.json();

        // Process current weather
        const current: CurrentWeather = {
            temp: Math.round(currentData.main.temp),
            condition: mapCondition(currentData.weather[0].id),
            high: Math.round(currentData.main.temp_max),
            low: Math.round(currentData.main.temp_min),
            description: currentData.weather[0].description.charAt(0).toUpperCase() + currentData.weather[0].description.slice(1),
            windSpeed: Math.round(currentData.wind.speed * 3.6), // m/s to km/h
            humidity: currentData.main.humidity,
            uvIndex: 0, // UV index is not available in this endpoint, requires OneCall API
        };

        // Process hourly forecast (taking the next 6 available 3-hour slots)
        const hourly: HourlyForecast[] = forecastData.list.slice(0, 6).map((item: any) => ({
            time: new Date(item.dt * 1000).toLocaleTimeString('en-US', { hour: 'numeric', hour12: true }),
            temp: Math.round(item.main.temp),
            condition: mapCondition(item.weather[0].id),
        }));

        // Process daily forecast
        const dailyForecasts: { [key: string]: { temps: number[], lows: number[], conditions: number[] } } = {};
        forecastData.list.forEach((item: any) => {
            const day = new Date(item.dt * 1000).toLocaleDateString('en-US', { weekday: 'short' });
            if (!dailyForecasts[day]) {
                dailyForecasts[day] = { temps: [], lows: [], conditions: [] };
            }
            dailyForecasts[day].temps.push(item.main.temp_max);
            dailyForecasts[day].lows.push(item.main.temp_min);
            dailyForecasts[day].conditions.push(item.weather[0].id);
        });
        
        // Find the most frequent condition for the day
        const getMostFrequentCondition = (conditions: number[]) => {
            const frequencyMap = conditions.reduce((acc, cond) => {
                acc[cond] = (acc[cond] || 0) + 1;
                return acc;
            }, {} as Record<number, number>);
        
            const mostFrequent = Object.keys(frequencyMap).reduce((a, b) => 
                frequencyMap[Number(a)] > frequencyMap[Number(b)] ? a : b
            );
        
            return mapCondition(Number(mostFrequent));
        };

        const daily: DailyForecast[] = Object.keys(dailyForecasts).slice(0, 5).map(day => {
            const dayData = dailyForecasts[day];
            return {
                day: day,
                high: Math.round(Math.max(...dayData.temps)),
                low: Math.round(Math.min(...dayData.lows)),
                condition: getMostFrequentCondition(dayData.conditions),
            };
        });

        // Set daily high and low from forecast if available
        if (daily.length > 0) {
            current.high = daily[0].high;
            current.low = daily[0].low;
        }


        const weatherData: WeatherData = {
            city: currentData.name,
            country: currentData.sys.country,
            current,
            hourly,
            daily,
        };
        
        console.log(`Successfully fetched and processed data for ${city}`);
        return weatherData;

    } catch (error) {
        console.error(`An error occurred while fetching weather data for ${city}:`, error);
        return undefined;
    }
}
