'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Sidebar } from '@/components/dashboard/Sidebar';
import { Topbar } from '@/components/dashboard/Topbar';
import { NotificationBanner } from '@/components/alerts/NotificationBanner';
import { CriticalAlertModal } from '@/components/alerts/CriticalAlertModal';
import { useAuth } from '@/context/AuthContext';
import { LocationProvider } from '@/context/LocationContext';
import { AppDataProvider, useAppData } from '@/context/AppDataContext';
import { SettingsProvider } from '@/context/SettingsContext';
import { useLocation } from '@/hooks/useLocation';
import { useSettings } from '@/hooks/useSettings';
import { useAlertContext } from '@/context/AlertContext';
import { useHighSeverityNotifications } from '@/hooks/useHighSeverityNotifications';
import { Loader2 } from 'lucide-react';
import type { DisasterAlert } from '@/types';

function RedirectToLogin() {
  const router = useRouter();
  useEffect(() => {
    router.push('/login');
  }, [router]);
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
    </div>
  );
}

function DashboardShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const { location, isLoading: locationLoading, error: locationError } = useLocation();
  const { alerts, criticalAlerts, refetchAll } = useAppData();
  const { settings } = useSettings();
  const {
    criticalAlert,
    showCriticalModal,
    setCriticalAlert,
    dismissCriticalAlert,
    dismissAlert,
    isAlertDismissed,
  } = useAlertContext();

  useHighSeverityNotifications(alerts, settings);

  const [isRefreshing, setIsRefreshing] = useState(false);
  const [bannerAlert, setBannerAlert] = useState<DisasterAlert | null>(null);

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [authLoading, isAuthenticated, router]);

  useEffect(() => {
    if (criticalAlerts.length > 0) {
      const firstUnDismissed = criticalAlerts.find((alert) => !isAlertDismissed(alert.id));
      if (firstUnDismissed) {
        setCriticalAlert(firstUnDismissed);
        setBannerAlert(firstUnDismissed);
      }
    }
  }, [criticalAlerts, setCriticalAlert, isAlertDismissed]);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await refetchAll();
    setIsRefreshing(false);
  };

  const handleDismissBanner = () => {
    if (bannerAlert) {
      dismissAlert(bannerAlert.id);
      setBannerAlert(null);
    }
  };

  const handleViewBannerDetails = () => {
    if (bannerAlert) {
      setCriticalAlert(bannerAlert);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      {bannerAlert && !isAlertDismissed(bannerAlert.id) && (
        <NotificationBanner
          alert={bannerAlert}
          onDismiss={handleDismissBanner}
          onViewDetails={handleViewBannerDetails}
        />
      )}

      <CriticalAlertModal
        alert={criticalAlert}
        isOpen={showCriticalModal}
        onClose={dismissCriticalAlert}
      />

      <Sidebar />

      <div className="md:pl-64 flex flex-col min-h-screen">
        <Topbar
          location={location}
          isLocationLoading={locationLoading}
          locationError={locationError}
          alerts={alerts}
          onRefresh={handleRefresh}
          isRefreshing={isRefreshing}
        />

        <main className="flex-1 p-4 md:p-6">{children}</main>
      </div>
    </div>
  );
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading: authLoading } = useAuth();

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <RedirectToLogin />;
  }

  return (
    <LocationProvider>
      <AppDataProvider>
        <SettingsProvider>
          <DashboardShell>{children}</DashboardShell>
        </SettingsProvider>
      </AppDataProvider>
    </LocationProvider>
  );
}
