'use client';

import {
  createContext,
  useContext,
  useMemo,
  type ReactNode,
} from 'react';
import useSWR from 'swr';
import { weatherApi, disasterApi } from '@/services/api';
import { useLocationContext } from '@/context/LocationContext';
import type { DisasterAlert, Weather } from '@/types';

export interface AppDataContextValue {
  alerts: DisasterAlert[];
  criticalAlerts: DisasterAlert[];
  weather: Weather | undefined;
  isLoadingAlerts: boolean;
  isLoadingWeather: boolean;
  alertsError: string | null;
  weatherError: string | null;
  refetchAlerts: () => Promise<unknown>;
  refetchWeather: () => Promise<unknown>;
  refetchAll: () => Promise<void>;
}

const AppDataContext = createContext<AppDataContextValue | undefined>(undefined);

function useCoordsKey(location: { latitude: number; longitude: number } | null) {
  return useMemo(() => {
    if (!location) return null;
    return `${location.latitude.toFixed(4)},${location.longitude.toFixed(4)}`;
  }, [location?.latitude, location?.longitude]);
}

export function AppDataProvider({ children }: { children: ReactNode }) {
  const { location, isLoading: locationLoading } = useLocationContext();
  const coordsKey = useCoordsKey(location);

  const weatherSwr = useSWR(
    coordsKey && location ? ['weather', coordsKey] : null,
    () => weatherApi.getWeather(location!),
    {
      refreshInterval: 300_000,
      dedupingInterval: 60_000,
      revalidateOnFocus: false,
      errorRetryCount: 3,
      errorRetryInterval: 2000,
    }
  );

  const disastersSwr = useSWR(
    coordsKey && location ? ['disasters', coordsKey] : null,
    () => disasterApi.getAlerts(location!),
    {
      refreshInterval: 120_000,
      dedupingInterval: 45_000,
      revalidateOnFocus: true,
      errorRetryCount: 3,
      errorRetryInterval: 2000,
    }
  );

  const alerts = disastersSwr.data ?? [];

  const criticalAlerts = useMemo(
    () =>
      alerts.filter(
        (a) => a.isActive && (a.severity === 'high' || a.severity === 'critical')
      ),
    [alerts]
  );

  const value = useMemo((): AppDataContextValue => {
    const errAlerts = disastersSwr.error;
    const errWeather = weatherSwr.error;
    return {
      alerts,
      criticalAlerts,
      weather: weatherSwr.data,
      isLoadingAlerts: locationLoading || (!!coordsKey && disastersSwr.isLoading),
      isLoadingWeather: locationLoading || (!!coordsKey && weatherSwr.isLoading),
      alertsError: errAlerts
        ? errAlerts instanceof Error
          ? errAlerts.message
          : 'Failed to load alerts'
        : null,
      weatherError: errWeather
        ? errWeather instanceof Error
          ? errWeather.message
          : 'Failed to load weather'
        : null,
      refetchAlerts: () => disastersSwr.mutate(),
      refetchWeather: () => weatherSwr.mutate(),
      refetchAll: async () => {
        await Promise.all([disastersSwr.mutate(), weatherSwr.mutate()]);
      },
    };
  }, [
    alerts,
    criticalAlerts,
    weatherSwr.data,
    weatherSwr.error,
    weatherSwr.isLoading,
    weatherSwr.mutate,
    disastersSwr.error,
    disastersSwr.isLoading,
    disastersSwr.mutate,
    locationLoading,
    coordsKey,
  ]);

  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>;
}

export function useAppData(): AppDataContextValue {
  const ctx = useContext(AppDataContext);
  if (!ctx) {
    throw new Error('useAppData must be used within AppDataProvider');
  }
  return ctx;
}
