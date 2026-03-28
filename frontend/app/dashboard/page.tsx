'use client';

import { useState } from 'react';
import { WeatherCard } from '@/components/dashboard/WeatherCard';
import { AlertsList } from '@/components/dashboard/AlertsList';
import { MapContainer } from '@/components/map/MapContainer';
import { CriticalAlertModal } from '@/components/alerts/CriticalAlertModal';
import { useLocation } from '@/hooks/useLocation';
import { useWeather } from '@/hooks/useWeather';
import { useDisasterAlerts } from '@/hooks/useDisasterAlerts';
import type { DisasterAlert } from '@/types';

export default function DashboardPage() {
  const { location, isLoading: locationLoading } = useLocation();
  const {
    weather,
    isLoading: weatherLoading,
    error: weatherError,
    refetch: refetchWeather,
  } = useWeather();
  const {
    alerts,
    isLoading: alertsLoading,
    error: alertsError,
    refetch: refetchAlerts,
  } = useDisasterAlerts();

  const [selectedAlert, setSelectedAlert] = useState<DisasterAlert | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);

  const handleViewDetails = (alert: DisasterAlert) => {
    setSelectedAlert(alert);
    setShowDetailModal(true);
  };

  const handleCloseModal = () => {
    setShowDetailModal(false);
    setSelectedAlert(null);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground">
          Monitor weather conditions and disaster alerts in your area
        </p>
      </div>

      {/* Main Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left Column - Weather & Alerts */}
        <div className="lg:col-span-2 space-y-6">
          {/* Weather Card */}
          <WeatherCard
            weather={weather}
            isLoading={weatherLoading || locationLoading}
            error={weatherError}
            onRetry={() => void refetchWeather()}
          />

          {/* Alerts List */}
          <AlertsList
            alerts={alerts}
            isLoading={alertsLoading || locationLoading}
            error={alertsError}
            onViewDetails={handleViewDetails}
            onRetry={() => void refetchAlerts()}
          />
        </div>

        {/* Right Column - Map */}
        <div className="lg:col-span-1">
          <MapContainer
            userLocation={location}
            disasters={alerts}
            isLoading={locationLoading}
          />
        </div>
      </div>

      {/* Alert Details Modal */}
      <CriticalAlertModal
        alert={selectedAlert}
        isOpen={showDetailModal}
        onClose={handleCloseModal}
      />
    </div>
  );
}
