'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { 
  Sun, 
  Cloud, 
  CloudRain, 
  CloudLightning, 
  Snowflake, 
  CloudFog,
  Wind,
  Droplets,
  AlertTriangle
} from 'lucide-react';
import type { Weather, WeatherCondition } from '@/types';

interface WeatherCardProps {
  weather: Weather | undefined;
  isLoading: boolean;
  error: string | null;
  onRetry?: () => void;
}

const weatherIcons: Record<WeatherCondition, typeof Sun> = {
  sunny: Sun,
  cloudy: Cloud,
  rainy: CloudRain,
  stormy: CloudLightning,
  snowy: Snowflake,
  foggy: CloudFog,
  windy: Wind,
};

const conditionLabels: Record<WeatherCondition, string> = {
  sunny: 'Sunny',
  cloudy: 'Cloudy',
  rainy: 'Rainy',
  stormy: 'Stormy',
  snowy: 'Snowy',
  foggy: 'Foggy',
  windy: 'Windy',
};

function getSeverityColor(severity: string) {
  switch (severity) {
    case 'high':
    case 'critical':
      return 'bg-red-600 hover:bg-red-600 text-white';
    case 'medium':
      return 'bg-yellow-500 hover:bg-yellow-500 text-black';
    case 'low':
      return 'bg-green-500 hover:bg-green-500 text-white';
    default:
      return 'bg-muted text-muted-foreground';
  }
}

export function WeatherCard({ weather, isLoading, error, onRetry }: WeatherCardProps) {
  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Skeleton className="h-6 w-6 rounded-full" />
            <Skeleton className="h-6 w-24" />
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Skeleton className="h-16 w-24" />
          <div className="flex gap-4">
            <Skeleton className="h-10 w-20" />
            <Skeleton className="h-10 w-20" />
          </div>
          <Skeleton className="h-8 w-full" />
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-destructive">
            <AlertTriangle className="h-5 w-5" />
            Weather Unavailable
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm text-muted-foreground">{error}</p>
          {onRetry && (
            <Button type="button" variant="outline" size="sm" onClick={onRetry}>
              Retry
            </Button>
          )}
        </CardContent>
      </Card>
    );
  }

  if (!weather) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Weather</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">No weather data available</p>
        </CardContent>
      </Card>
    );
  }

  const WeatherIcon = weatherIcons[weather.condition] || Sun;

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2">
          <WeatherIcon className="h-5 w-5 text-yellow-500" />
          Current Weather
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Temperature */}
        <div className="flex items-baseline gap-2">
          <span className="text-5xl font-bold text-foreground">{weather.temperature}</span>
          <span className="text-2xl text-muted-foreground">°F</span>
        </div>

        {/* Condition */}
        <p className="text-lg text-muted-foreground">{conditionLabels[weather.condition]}</p>

        {/* Stats */}
        <div className="flex gap-6">
          <div className="flex items-center gap-2">
            <Droplets className="h-4 w-4 text-blue-400" />
            <span className="text-sm text-muted-foreground">{weather.humidity}% Humidity</span>
          </div>
          <div className="flex items-center gap-2">
            <Wind className="h-4 w-4 text-slate-400" />
            <span className="text-sm text-muted-foreground">{weather.windSpeed} mph</span>
          </div>
        </div>

        {/* Weather Alerts */}
        {weather.alerts.length > 0 && (
          <div className="space-y-2 pt-2 border-t border-border">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
              Weather Alerts
            </p>
            {weather.alerts.map((alert) => (
              <div key={alert.id} className="flex items-start gap-2">
                <Badge className={getSeverityColor(alert.severity)}>
                  {alert.type}
                </Badge>
                <span className="text-sm text-muted-foreground">{alert.message}</span>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
