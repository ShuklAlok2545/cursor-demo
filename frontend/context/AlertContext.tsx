'use client';

import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { DisasterAlert } from '@/types';

interface AlertContextType {
  criticalAlert: DisasterAlert | null;
  showCriticalModal: boolean;
  dismissedAlerts: Set<string>;
  setCriticalAlert: (alert: DisasterAlert | null) => void;
  dismissCriticalAlert: () => void;
  dismissAlert: (alertId: string) => void;
  isAlertDismissed: (alertId: string) => boolean;
}

const AlertContext = createContext<AlertContextType | undefined>(undefined);

export function AlertProvider({ children }: { children: ReactNode }) {
  const [criticalAlert, setCriticalAlertState] = useState<DisasterAlert | null>(null);
  const [showCriticalModal, setShowCriticalModal] = useState(false);
  const [dismissedAlerts, setDismissedAlerts] = useState<Set<string>>(new Set());

  const setCriticalAlert = useCallback((alert: DisasterAlert | null) => {
    if (alert && !dismissedAlerts.has(alert.id)) {
      setCriticalAlertState(alert);
      setShowCriticalModal(true);
    }
  }, [dismissedAlerts]);

  const dismissCriticalAlert = useCallback(() => {
    if (criticalAlert) {
      setDismissedAlerts(prev => new Set(prev).add(criticalAlert.id));
    }
    setShowCriticalModal(false);
    setCriticalAlertState(null);
  }, [criticalAlert]);

  const dismissAlert = useCallback((alertId: string) => {
    setDismissedAlerts(prev => new Set(prev).add(alertId));
    if (criticalAlert?.id === alertId) {
      setShowCriticalModal(false);
      setCriticalAlertState(null);
    }
  }, [criticalAlert]);

  const isAlertDismissed = useCallback((alertId: string) => {
    return dismissedAlerts.has(alertId);
  }, [dismissedAlerts]);

  return (
    <AlertContext.Provider
      value={{
        criticalAlert,
        showCriticalModal,
        dismissedAlerts,
        setCriticalAlert,
        dismissCriticalAlert,
        dismissAlert,
        isAlertDismissed,
      }}
    >
      {children}
    </AlertContext.Provider>
  );
}

export function useAlertContext() {
  const context = useContext(AlertContext);
  if (context === undefined) {
    throw new Error('useAlertContext must be used within an AlertProvider');
  }
  return context;
}
