'use client';

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from 'react';
import { locationApi, ApiError } from '@/services/api';
import type { UserLocation } from '@/types';

const FALLBACK: UserLocation = {
  city: 'Los Angeles',
  country: 'United States',
  latitude: 34.0522,
  longitude: -118.2437,
};

export interface LocationContextValue {
  location: UserLocation | null;
  isLoading: boolean;
  error: string | null;
  errorCode: string | null;
  permissionDenied: boolean;
  refetch: () => Promise<void>;
}

const LocationContext = createContext<LocationContextValue | undefined>(undefined);

export function LocationProvider({ children }: { children: ReactNode }) {
  const [location, setLocation] = useState<UserLocation | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [errorCode, setErrorCode] = useState<string | null>(null);
  const [permissionDenied, setPermissionDenied] = useState(false);

  const fetchLocation = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    setErrorCode(null);

    try {
      const loc = await locationApi.getCurrentLocation();
      setLocation(loc);
      setPermissionDenied(false);
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
        setErrorCode(err.code);
        if (err.code === 'PERMISSION_DENIED') {
          setPermissionDenied(true);
        }
      } else {
        setError('Failed to get location');
        setErrorCode('UNKNOWN');
      }
      setLocation(FALLBACK);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchLocation();
  }, [fetchLocation]);

  const value: LocationContextValue = {
    location,
    isLoading,
    error,
    errorCode,
    permissionDenied,
    refetch: fetchLocation,
  };

  return <LocationContext.Provider value={value}>{children}</LocationContext.Provider>;
}

export function useLocationContext(): LocationContextValue {
  const ctx = useContext(LocationContext);
  if (!ctx) {
    throw new Error('useLocationContext must be used within LocationProvider');
  }
  return ctx;
}
