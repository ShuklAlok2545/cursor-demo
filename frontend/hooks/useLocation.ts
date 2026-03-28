'use client';

import { useLocationContext } from '@/context/LocationContext';

/** Requires `LocationProvider` (dashboard layout). */
export function useLocation() {
  return useLocationContext();
}
