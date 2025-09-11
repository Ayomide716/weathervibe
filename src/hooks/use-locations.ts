'use client';

import { useState, useEffect, useCallback } from 'react';
import type { Location } from '@/lib/types';
import { allCities } from '@/lib/weather-data';

const LOCATION_STORAGE_KEY = 'weather-vibe-locations';

export function useLocations() {
  const [locations, setLocations] = useState<Location[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const storedLocations = localStorage.getItem(LOCATION_STORAGE_KEY);
      if (storedLocations) {
        setLocations(JSON.parse(storedLocations));
      } else {
        // Set a default location if none are stored
        setLocations([{ id: 'new-york', city: 'New York' }]);
      }
    } catch (error) {
      console.error('Failed to load locations from localStorage', error);
      setLocations([{ id: 'new-york', city: 'New York' }]);
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem(LOCATION_STORAGE_KEY, JSON.stringify(locations));
      } catch (error) {
        console.error('Failed to save locations to localStorage', error);
      }
    }
  }, [locations, isLoaded]);

  const addLocation = useCallback((city: string) => {
    const cityExists = allCities.some(c => c.toLowerCase() === city.toLowerCase());
    if (!cityExists) {
        return { success: false, message: `Sorry, we don't have weather data for "${city}".`};
    }

    const alreadyAdded = locations.some(loc => loc.city.toLowerCase() === city.toLowerCase());
    if (alreadyAdded) {
      return { success: false, message: `"${city}" is already in your list.` };
    }

    const newLocation: Location = {
      id: city.toLowerCase().replace(/ /g, '-'),
      city,
    };
    setLocations(prevLocations => [...prevLocations, newLocation]);
    return { success: true, message: `Added "${city}" to your locations.`};
  }, [locations]);

  const removeLocation = useCallback((id: string) => {
    setLocations(prevLocations => prevLocations.filter(loc => loc.id !== id));
  }, []);

  return { locations, addLocation, removeLocation, isLoaded };
}
