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
      description: "It's a beautiful sunny day in the city!",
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
      description: 'Classic overcast London skies today.',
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
      description: 'A light drizzle is falling over Tokyo.',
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
];

export const allCities = mockWeatherData.map(data => data.city);

export const defaultCity = 'New York';

export function getWeatherDataByCity(city: string): WeatherData | undefined {
  return mockWeatherData.find(data => data.city.toLowerCase() === city.toLowerCase());
}
