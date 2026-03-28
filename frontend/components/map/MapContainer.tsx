'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Map, MapPin, AlertTriangle, User } from 'lucide-react';
import type { UserLocation, DisasterAlert, AlertSeverity } from '@/types';

interface MapContainerProps {
  userLocation: UserLocation | null;
  disasters: DisasterAlert[];
  isLoading?: boolean;
}

const severityColors: Record<AlertSeverity, string> = {
  critical: 'bg-red-600',
  high: 'bg-red-500',
  medium: 'bg-yellow-500',
  low: 'bg-green-500',
};

export function MapContainer({ userLocation, disasters, isLoading }: MapContainerProps) {
  return (
    <Card className="h-full">
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2">
          <Map className="h-5 w-5" />
          Disaster Map
        </CardTitle>
      </CardHeader>
      <CardContent>
        {/* Map Placeholder - Ready for Google Maps/Leaflet integration */}
        <div 
          className="relative w-full h-[400px] bg-muted rounded-lg overflow-hidden"
          role="img"
          aria-label="Interactive disaster map showing your location and nearby alerts"
        >
          {/* Grid pattern background for visual interest */}
          <div 
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: `
                linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)
              `,
              backgroundSize: '40px 40px',
            }}
          />

          {/* Center crosshairs */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative w-full h-full">
              {/* Horizontal line */}
              <div className="absolute top-1/2 left-0 right-0 h-px bg-muted-foreground/20" />
              {/* Vertical line */}
              <div className="absolute left-1/2 top-0 bottom-0 w-px bg-muted-foreground/20" />
            </div>
          </div>

          {/* User Location Marker */}
          {userLocation && (
            <div 
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
              title={`Your location: ${userLocation.city}`}
            >
              <div className="relative">
                <div className="absolute -inset-4 rounded-full bg-blue-500/20 animate-ping" />
                <div className="relative flex h-8 w-8 items-center justify-center rounded-full bg-blue-500 shadow-lg">
                  <User className="h-4 w-4 text-white" />
                </div>
              </div>
            </div>
          )}

          {/* Disaster Markers */}
          {disasters.map((disaster, index) => {
            // Position markers around the map based on index
            const angle = (index * 72) * (Math.PI / 180);
            const radius = 25 + (index * 5);
            const left = 50 + Math.cos(angle) * radius;
            const top = 50 + Math.sin(angle) * radius;

            return (
              <div
                key={disaster.id}
                className="absolute z-10 transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
                style={{ left: `${left}%`, top: `${top}%` }}
                title={`${disaster.title} - ${disaster.location.city}`}
              >
                <div className={`flex h-8 w-8 items-center justify-center rounded-full ${severityColors[disaster.severity]} shadow-lg transition-transform group-hover:scale-110`}>
                  <AlertTriangle className="h-4 w-4 text-white" />
                </div>
                {/* Tooltip */}
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block">
                  <div className="bg-popover text-popover-foreground text-xs px-2 py-1 rounded shadow-lg whitespace-nowrap">
                    {disaster.title}
                  </div>
                </div>
              </div>
            );
          })}

          {/* Map Integration Notice */}
          <div className="absolute bottom-4 left-4 right-4">
            <div className="bg-background/80 backdrop-blur-sm rounded-lg p-3 text-center">
              <p className="text-sm text-muted-foreground">
                Map container ready for Google Maps or Leaflet integration
              </p>
            </div>
          </div>

          {/* Legend */}
          <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-sm rounded-lg p-3 space-y-2">
            <p className="text-xs font-medium text-foreground">Legend</p>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-blue-500" />
              <span className="text-xs text-muted-foreground">Your Location</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-red-500" />
              <span className="text-xs text-muted-foreground">High Alert</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-yellow-500" />
              <span className="text-xs text-muted-foreground">Medium Alert</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-green-500" />
              <span className="text-xs text-muted-foreground">Low Alert</span>
            </div>
          </div>
        </div>

        {/* Disaster List Below Map */}
        {disasters.length > 0 && (
          <div className="mt-4 space-y-2">
            <p className="text-sm font-medium text-foreground">Nearby Disasters</p>
            <div className="grid gap-2">
              {disasters.slice(0, 3).map((disaster) => (
                <div 
                  key={disaster.id}
                  className="flex items-center gap-3 p-2 rounded-lg bg-muted/50"
                >
                  <div className={`h-2 w-2 rounded-full ${severityColors[disaster.severity]}`} />
                  <span className="text-sm text-foreground flex-1 truncate">
                    {disaster.title}
                  </span>
                  <Badge variant="outline" className="text-xs">
                    {disaster.location.city}
                  </Badge>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
