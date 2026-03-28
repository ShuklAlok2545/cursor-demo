'use client';

import { useState, useCallback } from 'react';
import { useSettingsContext } from '@/context/SettingsContext';
import { ApiError } from '@/services/api';
import type { UserSettings } from '@/types';

export function useSettings() {
  const { settings, isLoading, error, refetch, updateSettings: persistSettings } =
    useSettingsContext();
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const updateSettings = useCallback(
    async (newSettings: Partial<UserSettings>) => {
      setIsSaving(true);
      setSaveError(null);
      try {
        await persistSettings(newSettings);
        return true;
      } catch (err) {
        const message = err instanceof ApiError ? err.message : 'Failed to save settings';
        setSaveError(message);
        return false;
      } finally {
        setIsSaving(false);
      }
    },
    [persistSettings]
  );

  const updateContactInfo = useCallback(
    async (email: string, phone: string) => {
      return updateSettings({ email, phone });
    },
    [updateSettings]
  );

  return {
    settings,
    isLoading,
    isError: !!error,
    error,
    isSaving,
    saveError,
    updateSettings,
    updateContactInfo,
    refetch,
  };
}
