import type { WeatherData } from './types';

const mockWeatherData: WeatherData[] = [
  {
    city: 'New York',
    country: 'USA',
    current: {
      temp: 22,
      condition: 'Sunny',
      high: 25,
      low: 18,
      description: "It's a beautiful sunny day in the city! Expect clear skies and plenty of sunshine.",
      windSpeed: 10,
      humidity: 55,
      uvIndex: 8,
    },
    hourly: [
      { time: '12:00', temp: 22, condition: 'Sunny' },
      { time: '13:00', temp: 24, condition: 'Sunny' },
      { time: '14:00', temp: 25, condition: 'Partly Cloudy' },
      { time: '15:00', temp: 24, condition: 'Partly Cloudy' },
      { time: '16:00', temp: 23, condition: 'Sunny' },
      { time: '17:00', temp: 22, condition: 'Sunny' },
    ],
    daily: [
      { day: 'Mon', high: 25, low: 18, condition: 'Sunny' },
      { day: 'Tue', high: 26, low: 19, condition: 'Partly Cloudy' },
      { day: 'Wed', high: 23, low: 17, condition: 'Rainy' },
      { day: 'Thu', high: 27, low: 20, condition: 'Sunny' },
      { day: 'Fri', high: 28, low: 21, condition: 'Sunny' },
    ],
  },
  {
    city: 'London',
    country: 'UK',
    current: {
      temp: 15,
      condition: 'Cloudy',
      high: 18,
      low: 12,
      description: 'Classic overcast London skies today. A chance of light drizzle later in the afternoon.',
      windSpeed: 15,
      humidity: 75,
      uvIndex: 2,
    },
    hourly: [
      { time: '12:00', temp: 15, condition: 'Cloudy' },
      { time: '13:00', temp: 16, condition: 'Cloudy' },
      { time: '14:00', temp: 17, condition: 'Rainy' },
      { time: '15:00', temp: 16, condition: 'Rainy' },
      { time: '16:00', temp: 15, condition: 'Cloudy' },
      { time: '17:00', temp: 14, condition: 'Cloudy' },
    ],
    daily: [
      { day: 'Mon', high: 18, low: 12, condition: 'Cloudy' },
      { day: 'Tue', high: 17, low: 11, condition: 'Rainy' },
      { day: 'Wed', high: 19, low: 13, condition: 'Partly Cloudy' },
      { day: 'Thu', high: 20, low: 14, condition: 'Partly Cloudy' },
      { day: 'Fri', high: 16, low: 10, condition: 'Rainy' },
    ],
  },
  {
    city: 'Tokyo',
    country: 'Japan',
    current: {
      temp: 19,
      condition: 'Rainy',
      high: 21,
      low: 16,
      description: 'A light drizzle is falling over Tokyo. The rain might get heavier towards the evening.',
      windSpeed: 8,
      humidity: 85,
      uvIndex: 1,
    },
    hourly: [
      { time: '12:00', temp: 19, condition: 'Rainy' },
      { time: '13:00', temp: 19, condition: 'Rainy' },
      { time: '14:00', temp: 20, condition: 'Rainy' },
      { time: '15:00', temp: 19, condition: 'Stormy' },
      { time: '16:00', temp: 18, condition: 'Rainy' },
      { time: '17:00', temp: 18, condition: 'Cloudy' },
    ],
    daily: [
      { day: 'Mon', high: 21, low: 16, condition: 'Rainy' },
      { day: 'Tue', high: 22, low: 17, condition: 'Stormy' },
      { day: 'Wed', high: 23, low: 18, condition: 'Cloudy' },
      { day: 'Thu', high: 24, low: 19, condition: 'Partly Cloudy' },
      { day: 'Fri', high: 25, low: 20, condition: 'Sunny' },
    ],
  },
  {
    city: 'Sydney',
    country: 'Australia',
    current: {
      temp: 24,
      condition: 'Partly Cloudy',
      high: 26,
      low: 19,
      description: 'A pleasant day in Sydney with a mix of sun and clouds. Perfect for a walk by the harbour.',
      windSpeed: 20,
      humidity: 65,
      uvIndex: 6,
    },
    hourly: [
        { time: '12:00', temp: 24, condition: 'Partly Cloudy' },
        { time: '13:00', temp: 25, condition: 'Partly Cloudy' },
        { time: '14:00', temp: 26, condition: 'Sunny' },
        { time: '15:00', temp: 25, condition: 'Sunny' },
        { time: '16:00', temp: 24, condition: 'Partly Cloudy' },
        { time: '17:00', temp: 23, condition: 'Partly Cloudy' },
    ],
    daily: [
        { day: 'Mon', high: 26, low: 19, condition: 'Partly Cloudy' },
        { day: 'Tue', high: 27, low: 20, condition: 'Sunny' },
        { day: 'Wed', high: 28, low: 21, condition: 'Sunny' },
        { day: 'Thu', high: 25, low: 18, condition: 'Rainy' },
        { day: 'Fri', high: 26, low: 19, condition: 'Partly Cloudy' },
    ],
  }
];

export const allCities = mockWeatherData.map(data => data.city);

export const defaultCity = 'New York';

// This function simulates fetching data from an API.
export async function getWeatherDataByCity(city: string): Promise<WeatherData | undefined> {
  console.log(`Fetching weather data for ${city}...`);
  const data = mockWeatherData.find(data => data.city.toLowerCase() === city.toLowerCase());
  // Simulate network delay for client-side fetches
  if (typeof window !== 'undefined') {
    await new Promise(resolve => setTimeout(resolve, 500));
  }
  console.log(`Data for ${city}:`, data);
  return data;
}
