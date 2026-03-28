'use client';

import { MapContainer } from '@/components/map/MapContainer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useLocation } from '@/hooks/useLocation';
import { useDisasterAlerts } from '@/hooks/useDisasterAlerts';
import { AlertTriangle, MapPin, Clock } from 'lucide-react';
import { formatDistanceToNow } from '@/utils/formatters';
import type { AlertSeverity } from '@/types';

const severityColors: Record<AlertSeverity, string> = {
  critical: 'bg-red-600 text-white',
  high: 'bg-red-500 text-white',
  medium: 'bg-yellow-500 text-black',
  low: 'bg-green-500 text-white',
};

export default function MapPage() {
  const { location, isLoading: locationLoading } = useLocation();
  const { alerts, isLoading: alertsLoading } = useDisasterAlerts();

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Map View</h1>
        <p className="text-muted-foreground">
          Visualize disaster alerts and your location on the map
        </p>
      </div>

      {/* Map and Sidebar */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Map - Takes 2 columns */}
        <div className="lg:col-span-2">
          <div className="h-[600px]">
            <MapContainer
              userLocation={location}
              disasters={alerts}
              isLoading={locationLoading || alertsLoading}
            />
          </div>
        </div>

        {/* Alert List Sidebar */}
        <div className="lg:col-span-1 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-red-500" />
                Active Alerts
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 max-h-[500px] overflow-y-auto">
              {alertsLoading ? (
                <div className="space-y-3">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="animate-pulse">
                      <div className="h-20 bg-muted rounded-lg" />
                    </div>
                  ))}
                </div>
              ) : alerts.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-4">
                  No active alerts in your area
                </p>
              ) : (
                alerts.map((alert) => (
                  <div
                    key={alert.id}
                    className="p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors cursor-pointer"
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h4 className="font-medium text-sm text-foreground line-clamp-1">
                        {alert.title}
                      </h4>
                      <Badge className={`${severityColors[alert.severity]} text-xs`}>
                        {alert.severity}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground line-clamp-2 mb-2">
                      {alert.description}
                    </p>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        <span>{alert.location.city}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        <span>{formatDistanceToNow(alert.createdAt)}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>

          {/* Location Info */}
          {location && (
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-blue-500" />
                  Your Location
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-foreground">
                  {location.city}, {location.country}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Lat: {location.latitude.toFixed(4)}, Lng: {location.longitude.toFixed(4)}
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
