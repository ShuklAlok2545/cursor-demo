'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  AlertTriangle,
  Flame,
  Waves,
  Wind,
  Mountain,
  CloudLightning,
  CircleAlert,
  MapPin,
  Clock,
  ChevronRight
} from 'lucide-react';
import type { DisasterAlert, DisasterType, AlertSeverity } from '@/types';
import { formatDistanceToNow } from '@/utils/formatters';

interface DisasterAlertCardProps {
  alert: DisasterAlert;
  onViewDetails: (alert: DisasterAlert) => void;
}

const disasterIcons: Record<DisasterType, typeof AlertTriangle> = {
  earthquake: Mountain,
  flood: Waves,
  hurricane: Wind,
  tornado: Wind,
  wildfire: Flame,
  tsunami: Waves,
  volcano: Mountain,
  storm: CloudLightning,
  landslide: Mountain,
};

const severityConfig: Record<AlertSeverity, { 
  bg: string; 
  border: string; 
  badge: string;
  label: string;
}> = {
  critical: {
    bg: 'bg-red-950/50',
    border: 'border-red-600',
    badge: 'bg-red-600 hover:bg-red-600 text-white',
    label: 'Critical',
  },
  high: {
    bg: 'bg-red-950/30',
    border: 'border-red-500',
    badge: 'bg-red-500 hover:bg-red-500 text-white',
    label: 'High',
  },
  medium: {
    bg: 'bg-yellow-950/30',
    border: 'border-yellow-500',
    badge: 'bg-yellow-500 hover:bg-yellow-500 text-black',
    label: 'Medium',
  },
  low: {
    bg: 'bg-green-950/30',
    border: 'border-green-500',
    badge: 'bg-green-500 hover:bg-green-500 text-white',
    label: 'Low',
  },
};

export function DisasterAlertCard({ alert, onViewDetails }: DisasterAlertCardProps) {
  const Icon = disasterIcons[alert.type] || CircleAlert;
  const config = severityConfig[alert.severity];

  return (
    <Card className={`${config.bg} border-l-4 ${config.border} transition-all hover:shadow-lg`}>
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${config.badge}`}>
              <Icon className="h-5 w-5" />
            </div>
            <div>
              <CardTitle className="text-base font-semibold text-foreground">
                {alert.title}
              </CardTitle>
              <div className="flex items-center gap-2 mt-1">
                <Badge className={config.badge}>{config.label}</Badge>
                <span className="text-xs text-muted-foreground capitalize">{alert.type}</span>
              </div>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-sm text-muted-foreground line-clamp-2">
          {alert.description}
        </p>

        <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <MapPin className="h-3 w-3" />
            <span>{alert.location.city}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            <span>{formatDistanceToNow(alert.createdAt)}</span>
          </div>
        </div>

        <Button 
          variant="ghost" 
          size="sm" 
          className="w-full justify-between mt-2"
          onClick={() => onViewDetails(alert)}
        >
          View Details & Safety Instructions
          <ChevronRight className="h-4 w-4" />
        </Button>
      </CardContent>
    </Card>
  );
}
