'use client';

import { MapPin, Bell, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import type { UserLocation, DisasterAlert } from '@/types';

interface TopbarProps {
  location: UserLocation | null;
  isLocationLoading: boolean;
  locationError: string | null;
  alerts: DisasterAlert[];
  onRefresh: () => void;
  isRefreshing?: boolean;
}

export function Topbar({ 
  location, 
  isLocationLoading, 
  locationError,
  alerts,
  onRefresh,
  isRefreshing = false
}: TopbarProps) {
  const criticalCount = alerts.filter(
    a => a.severity === 'high' || a.severity === 'critical'
  ).length;

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-card px-4 md:px-6">
      {/* Left - Location */}
      <div className="flex items-center gap-2 md:ml-0 ml-12">
        <MapPin className="h-5 w-5 text-red-500" />
        {isLocationLoading ? (
          <Skeleton className="h-5 w-32" />
        ) : locationError ? (
          <span className="text-sm text-muted-foreground">Location unavailable</span>
        ) : location ? (
          <span className="text-sm font-medium text-foreground">
            {location.city}, {location.country}
          </span>
        ) : (
          <span className="text-sm text-muted-foreground">Unknown location</span>
        )}
      </div>

      {/* Right - Actions */}
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="icon"
          onClick={onRefresh}
          disabled={isRefreshing}
          aria-label="Refresh data"
        >
          <RefreshCw className={`h-5 w-5 ${isRefreshing ? 'animate-spin' : ''}`} />
        </Button>

        <Button
          variant="ghost"
          size="icon"
          className="relative"
          aria-label={`${criticalCount} critical alerts`}
        >
          <Bell className="h-5 w-5" />
          {criticalCount > 0 && (
            <Badge 
              variant="destructive" 
              className="absolute -right-1 -top-1 h-5 w-5 rounded-full p-0 text-xs flex items-center justify-center"
            >
              {criticalCount}
            </Badge>
          )}
        </Button>
      </div>
    </header>
  );
}
