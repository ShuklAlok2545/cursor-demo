'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  AlertTriangle, 
  MapPin, 
  Clock, 
  Shield,
  CheckCircle2
} from 'lucide-react';
import type { DisasterAlert } from '@/types';
import { formatDistanceToNow } from '@/utils/formatters';

interface CriticalAlertModalProps {
  alert: DisasterAlert | null;
  isOpen: boolean;
  onClose: () => void;
}

export function CriticalAlertModal({ alert, isOpen, onClose }: CriticalAlertModalProps) {
  if (!alert) return null;

  const severityColor = alert.severity === 'critical' || alert.severity === 'high' 
    ? 'bg-red-600' 
    : alert.severity === 'medium' 
    ? 'bg-yellow-500' 
    : 'bg-green-500';

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-3 mb-2">
            <div className={`flex h-12 w-12 items-center justify-center rounded-full ${severityColor}`}>
              <AlertTriangle className="h-6 w-6 text-white" />
            </div>
            <div>
              <Badge 
                className={`${severityColor} text-white mb-1`}
              >
                {alert.severity.toUpperCase()} ALERT
              </Badge>
              <DialogTitle className="text-xl">{alert.title}</DialogTitle>
            </div>
          </div>
          <DialogDescription className="text-left">
            {alert.description}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 mt-4">
          {/* Location and Time */}
          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              <span>{alert.location.city}, {alert.location.country}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span>{formatDistanceToNow(alert.createdAt)}</span>
            </div>
          </div>

          {/* Safety Instructions */}
          <div className="bg-muted/50 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-3">
              <Shield className="h-5 w-5 text-blue-500" />
              <h4 className="font-semibold text-foreground">Safety Instructions</h4>
            </div>
            <ul className="space-y-2">
              {alert.safetyInstructions.map((instruction, index) => (
                <li key={index} className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-muted-foreground">{instruction}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-2">
            <Button 
              className="flex-1"
              onClick={onClose}
            >
              I Understand
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
