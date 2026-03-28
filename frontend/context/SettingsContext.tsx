'use client';

import {
  createContext,
  useContext,
  useCallback,
  type ReactNode,
} from 'react';
import useSWR from 'swr';
import { useAuth } from '@/context/AuthContext';
import { fetchUserProfile, settingsApi, ApiError } from '@/services/api';
import type { UserSettings } from '@/types';

interface SettingsContextValue {
  settings: UserSettings | undefined;
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<UserSettings | undefined>;
  updateSettings: (partial: Partial<UserSettings>) => Promise<UserSettings>;
}

const SettingsContext = createContext<SettingsContextValue | undefined>(undefined);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAuth();

  const { data, error, isLoading, mutate } = useSWR(
    isAuthenticated ? 'user-settings' : null,
    async () => {
      const { settings } = await fetchUserProfile();
      return settings;
    },
    {
      revalidateOnFocus: false,
      dedupingInterval: 30_000,
    }
  );

  const refetch = useCallback(async () => {
    const next = await mutate();
    return next;
  }, [mutate]);

  const updateSettings = useCallback(
    async (partial: Partial<UserSettings>) => {
      const updated = await settingsApi.updateSettings(partial);
      await mutate(updated, { revalidate: false });
      return updated;
    },
    [mutate]
  );

  const errMsg =
    error instanceof ApiError
      ? error.message
      : error instanceof Error
        ? error.message
        : error
          ? 'Failed to load settings'
          : null;

  const value: SettingsContextValue = {
    settings: data,
    isLoading,
    error: errMsg,
    refetch,
    updateSettings,
  };

  return (
    <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>
  );
}

export function useSettingsContext(): SettingsContextValue {
  const ctx = useContext(SettingsContext);
  if (!ctx) {
    throw new Error('useSettingsContext must be used within SettingsProvider');
  }
  return ctx;
}
