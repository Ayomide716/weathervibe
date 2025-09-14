import type { WeatherData, WeatherCondition, HourlyForecast, DailyForecast, CurrentWeather } from './types';

// Mock data structure
const mockWeatherData: { [key: string]: WeatherData } = {
    'new york': {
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
        ]
    },
    'london': {
        city: 'London',
        country: 'UK',
        current: {
            temp: 15,
            condition: 'Rainy',
            high: 18,
            low: 12,
            description: "A classic London day with light rain and grey skies. Don't forget your umbrella!",
            windSpeed: 15,
            humidity: 80,
            uvIndex: 2,
        },
        hourly: [
            { time: '12:00', temp: 15, condition: 'Rainy' },
            { time: '13:00', temp: 16, condition: 'Rainy' },
            { time: '14:00', temp: 16, condition: 'Cloudy' },
            { time: '15:00', temp: 15, condition: 'Rainy' },
            { time: '16:00', temp: 14, condition: 'Rainy' },
            { time: '17:00', temp: 14, condition: 'Cloudy' },
        ],
        daily: [
            { day: 'Mon', high: 18, low: 12, condition: 'Rainy' },
            { day: 'Tue', high: 19, low: 13, condition: 'Partly Cloudy' },
            { day: 'Wed', high: 17, low: 11, condition: 'Rainy' },
            { day: 'Thu', high: 20, low: 14, condition: 'Partly Cloudy' },
            { day: 'Fri', high: 21, low: 15, condition: 'Sunny' },
        ]
    },
    'tokyo': {
        city: 'Tokyo',
        country: 'Japan',
        current: {
            temp: 28,
            condition: 'Partly Cloudy',
            high: 30,
            low: 24,
            description: 'Warm and humid with a mix of sun and clouds. A great day to explore the city.',
            windSpeed: 8,
            humidity: 70,
            uvIndex: 9,
        },
        hourly: [
            { time: '12:00', temp: 28, condition: 'Partly Cloudy' },
            { time: '13:00', temp: 29, condition: 'Sunny' },
            { time: '14:00', temp: 30, condition: 'Sunny' },
            { time: '15:00', temp: 29, condition: 'Partly Cloudy' },
            { time: '16:00', temp: 28, condition: 'Cloudy' },
            { time: '17:00', temp: 27, condition: 'Cloudy' },
        ],
        daily: [
            { day: 'Mon', high: 30, low: 24, condition: 'Partly Cloudy' },
            { day: 'Tue', high: 31, low: 25, condition: 'Sunny' },
            { day: 'Wed', high: 29, low: 23, condition: 'Rainy' },
            { day: 'Thu', high: 32, low: 26, condition: 'Sunny' },
            { day: 'Fri', high: 31, low: 25, condition: 'Partly Cloudy' },
        ]
    }
};

export const allCities = [
    'New York', 'London', 'Tokyo', 'Sydney', 'Paris', 'Dubai', 
    'Los Angeles', 'Chicago', 'Toronto', 'Berlin', 'Moscow', 'Beijing',
    'Singapore', 'Hong Kong', 'Seoul', 'Mumbai', 'Sao Paulo', 'Mexico City'
];
export const defaultCity = 'New York';

// Function to get weather data by city name
export async function getWeatherDataByCity(city: string): Promise<WeatherData | undefined> {
    console.log(`Fetching weather data for ${city}...`);
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));

    const normalizedCity = city.toLowerCase();
    
    // Check if we have mock data for this city
    if (mockWeatherData[normalizedCity]) {
        console.log(`Data for ${city}:`, mockWeatherData[normalizedCity]);
        return mockWeatherData[normalizedCity];
    }
    
    // Check if the city is in our list of supported cities to provide a more targeted message
    const cityIsInList = allCities.some(c => c.toLowerCase() === normalizedCity);
    if (!cityIsInList) {
        console.warn(`No mock data available for "${city}". It is not in the allCities list.`);
        return undefined;
    }

    // If it's in the list but we don't have specific mock data, create some generic data
    console.log(`No specific mock data for "${city}". Generating generic data.`);
    const genericData: WeatherData = {
        city: city.charAt(0).toUpperCase() + city.slice(1),
        country: 'NA',
        current: {
            temp: 20,
            condition: 'Cloudy',
            high: 22,
            low: 18,
            description: 'Generic weather data for this location.',
            windSpeed: 5,
            humidity: 60,
            uvIndex: 3,
        },
        hourly: [
            { time: '12:00', temp: 20, condition: 'Cloudy' },
            { time: '13:00', temp: 21, condition: 'Cloudy' },
            { time: '14:00', temp: 22, condition: 'Partly Cloudy' },
            { time: '15:00', temp: 21, condition: 'Partly Cloudy' },
            { time: '16:00', temp: 20, condition: 'Cloudy' },
            { time: '17:00', temp: 19, condition: 'Cloudy' },
        ],
        daily: [
            { day: 'Mon', high: 22, low: 18, condition: 'Cloudy' },
            { day: 'Tue', high: 23, low: 19, condition: 'Partly Cloudy' },
            { day: 'Wed', high: 21, low: 17, condition: 'Rainy' },
            { day: 'Thu', high: 24, low: 20, condition: 'Cloudy' },
            { day: 'Fri', high: 25, low: 21, condition: 'Sunny' },
        ]
    };
    return genericData;
}
