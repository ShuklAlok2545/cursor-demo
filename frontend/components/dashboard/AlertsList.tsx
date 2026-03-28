'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { AlertTriangle, ShieldCheck } from 'lucide-react';
import { DisasterAlertCard } from './DisasterAlertCard';
import type { DisasterAlert } from '@/types';

interface AlertsListProps {
  alerts: DisasterAlert[];
  isLoading: boolean;
  error: string | null;
  onViewDetails: (alert: DisasterAlert) => void;
  onRetry?: () => void;
}

export function AlertsList({ alerts, isLoading, error, onViewDetails, onRetry }: AlertsListProps) {
  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-foreground">Active Alerts</h2>
          <Skeleton className="h-6 w-16" />
        </div>
        {[1, 2, 3].map((i) => (
          <Card key={i}>
            <CardHeader>
              <div className="flex items-center gap-3">
                <Skeleton className="h-10 w-10 rounded-lg" />
                <div className="space-y-2">
                  <Skeleton className="h-5 w-32" />
                  <Skeleton className="h-4 w-24" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Skeleton className="h-4 w-full mb-2" />
              <Skeleton className="h-4 w-3/4" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <Card className="border-destructive/50 bg-destructive/10">
        <CardContent className="flex flex-col gap-3 py-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <AlertTriangle className="h-6 w-6 text-destructive shrink-0" />
            <div>
              <p className="font-medium text-foreground">Failed to load alerts</p>
              <p className="text-sm text-muted-foreground">{error}</p>
            </div>
          </div>
          {onRetry && (
            <Button type="button" variant="outline" size="sm" onClick={onRetry} className="shrink-0">
              Retry
            </Button>
          )}
        </CardContent>
      </Card>
    );
  }

  if (alerts.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-12 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-500/10 mb-4">
            <ShieldCheck className="h-8 w-8 text-green-500" />
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-2">All Clear</h3>
          <p className="text-sm text-muted-foreground max-w-sm">
            No active disaster alerts in your area. Stay prepared and check back regularly.
          </p>
        </CardContent>
      </Card>
    );
  }

  // Sort alerts by severity (critical/high first)
  const sortedAlerts = [...alerts].sort((a, b) => {
    const severityOrder = { critical: 0, high: 1, medium: 2, low: 3 };
    return severityOrder[a.severity] - severityOrder[b.severity];
  });

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-foreground">Active Alerts</h2>
        <span className="text-sm text-muted-foreground">{alerts.length} alerts</span>
      </div>
      <div className="grid gap-4">
        {sortedAlerts.map((alert) => (
          <DisasterAlertCard 
            key={alert.id} 
            alert={alert} 
            onViewDetails={onViewDetails}
          />
        ))}
      </div>
    </div>
  );
}
