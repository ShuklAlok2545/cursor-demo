'use client';

import { useAppData } from '@/context/AppDataContext';
import type { UserLocation } from '@/types';

/** Optional `location` arg ignored; data uses `LocationProvider` coordinates. */
export function useWeather(_location?: UserLocation) {
  const d = useAppData();
  return {
    weather: d.weather,
    isLoading: d.isLoadingWeather,
    isError: !!d.weatherError,
    error: d.weatherError,
    refetch: d.refetchWeather,
  };
}
