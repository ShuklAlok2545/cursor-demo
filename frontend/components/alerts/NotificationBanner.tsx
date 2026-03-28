'use client';

import { useState } from 'react';
import { X, AlertTriangle, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { DisasterAlert, AlertSeverity } from '@/types';

interface NotificationBannerProps {
  alert: DisasterAlert;
  onDismiss: () => void;
  onViewDetails: () => void;
}

const severityStyles: Record<AlertSeverity, string> = {
  critical: 'bg-red-600 text-white',
  high: 'bg-red-500 text-white',
  medium: 'bg-yellow-500 text-black',
  low: 'bg-green-500 text-white',
};

export function NotificationBanner({ alert, onDismiss, onViewDetails }: NotificationBannerProps) {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  const handleDismiss = () => {
    setIsVisible(false);
    onDismiss();
  };

  return (
    <div 
      className={`${severityStyles[alert.severity]} px-4 py-3 transition-all animate-in slide-in-from-top duration-300`}
      role="alert"
      aria-live="assertive"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <AlertTriangle className="h-5 w-5 flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="font-medium truncate">{alert.title}</p>
            <p className="text-sm opacity-90 truncate hidden sm:block">
              {alert.description}
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-2 flex-shrink-0">
          <Button
            variant="ghost"
            size="sm"
            className="text-current hover:bg-white/20"
            onClick={onViewDetails}
          >
            View Details
            <ChevronRight className="h-4 w-4 ml-1" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="text-current hover:bg-white/20"
            onClick={handleDismiss}
            aria-label="Dismiss notification"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
