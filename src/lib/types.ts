export type WeatherCondition = 'Sunny' | 'Cloudy' | 'Rainy' | 'Partly Cloudy' | 'Stormy';

export type Location = {
  id: string;
  city: string;
};

export type HourlyForecast = {
  time: string;
  temp: number;
  condition: WeatherCondition;
};

export type DailyForecast = {
  day: string;
  high: number;
  low: number;
  condition: WeatherCondition;
};

export type CurrentWeather = {
  temp: number;
  condition: WeatherCondition;
  high: number;
  low: number;
  description: string;
  windSpeed: number;
  humidity: number;
  uvIndex: number;
};

export type WeatherData = {
  city: string;
  country: string;
  current: CurrentWeather;
  hourly: HourlyForecast[];
  daily: DailyForecast[];
};
