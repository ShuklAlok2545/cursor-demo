'use client';

import { useAppData } from '@/context/AppDataContext';
import type { UserLocation } from '@/types';

/** Optional `location` arg ignored; uses `LocationProvider` + `AppDataProvider`. */
export function useDisasterAlerts(_location?: UserLocation) {
  const d = useAppData();
  return {
    alerts: d.alerts,
    isLoading: d.isLoadingAlerts,
    isError: !!d.alertsError,
    error: d.alertsError,
    refetch: d.refetchAlerts,
  };
}

export function useCriticalAlerts(_location?: UserLocation) {
  const d = useAppData();
  return {
    criticalAlerts: d.criticalAlerts,
    isLoading: d.isLoadingAlerts,
    isError: !!d.alertsError,
    error: d.alertsError,
    refetch: d.refetchAlerts,
  };
}
