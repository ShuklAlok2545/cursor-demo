'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CriticalAlertModal } from '@/components/alerts/CriticalAlertModal';
import { useLocation } from '@/hooks/useLocation';
import { useDisasterAlerts } from '@/hooks/useDisasterAlerts';
import { 
  AlertTriangle, 
  Bell, 
  MapPin, 
  Clock, 
  Shield,
  Filter,
  RefreshCw
} from 'lucide-react';
import { formatDistanceToNow } from '@/utils/formatters';
import type { DisasterAlert, AlertSeverity, DisasterType } from '@/types';

const severityColors: Record<AlertSeverity, string> = {
  critical: 'bg-red-600 text-white',
  high: 'bg-red-500 text-white',
  medium: 'bg-yellow-500 text-black',
  low: 'bg-green-500 text-white',
};

const severityBorders: Record<AlertSeverity, string> = {
  critical: 'border-l-red-600',
  high: 'border-l-red-500',
  medium: 'border-l-yellow-500',
  low: 'border-l-green-500',
};

export default function AlertsPage() {
  const { location, isLoading: locationLoading } = useLocation();
  const { alerts, isLoading: alertsLoading, refetch } = useDisasterAlerts();
  
  const [selectedAlert, setSelectedAlert] = useState<DisasterAlert | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [activeTab, setActiveTab] = useState('all');
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await refetch();
    setIsRefreshing(false);
  };

  const handleViewAlert = (alert: DisasterAlert) => {
    setSelectedAlert(alert);
    setShowModal(true);
  };

  // Filter alerts based on active tab
  const filteredAlerts = alerts.filter((alert) => {
    if (activeTab === 'all') return true;
    if (activeTab === 'critical') return alert.severity === 'critical' || alert.severity === 'high';
    if (activeTab === 'medium') return alert.severity === 'medium';
    if (activeTab === 'low') return alert.severity === 'low';
    return true;
  });

  // Count by severity
  const criticalCount = alerts.filter(a => a.severity === 'critical' || a.severity === 'high').length;
  const mediumCount = alerts.filter(a => a.severity === 'medium').length;
  const lowCount = alerts.filter(a => a.severity === 'low').length;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Alerts</h1>
          <p className="text-muted-foreground">
            View and manage all disaster alerts in your area
          </p>
        </div>
        <Button 
          variant="outline" 
          onClick={handleRefresh}
          disabled={isRefreshing}
        >
          <RefreshCw className={`h-4 w-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
          Refresh
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="flex items-center gap-4 py-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-500/10">
              <AlertTriangle className="h-6 w-6 text-red-500" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{criticalCount}</p>
              <p className="text-sm text-muted-foreground">Critical/High</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 py-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-yellow-500/10">
              <Bell className="h-6 w-6 text-yellow-500" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{mediumCount}</p>
              <p className="text-sm text-muted-foreground">Medium</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 py-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-500/10">
              <Shield className="h-6 w-6 text-green-500" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{lowCount}</p>
              <p className="text-sm text-muted-foreground">Low</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Alerts List with Tabs */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Filter className="h-5 w-5" />
              Filter Alerts
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="mb-4">
              <TabsTrigger value="all">
                All ({alerts.length})
              </TabsTrigger>
              <TabsTrigger value="critical">
                Critical ({criticalCount})
              </TabsTrigger>
              <TabsTrigger value="medium">
                Medium ({mediumCount})
              </TabsTrigger>
              <TabsTrigger value="low">
                Low ({lowCount})
              </TabsTrigger>
            </TabsList>

            <TabsContent value={activeTab} className="mt-0">
              {alertsLoading || locationLoading ? (
                <div className="space-y-3">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="animate-pulse">
                      <div className="h-24 bg-muted rounded-lg" />
                    </div>
                  ))}
                </div>
              ) : filteredAlerts.length === 0 ? (
                <div className="text-center py-12">
                  <Shield className="h-12 w-12 text-green-500 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    No Alerts Found
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {activeTab === 'all' 
                      ? 'There are no active alerts in your area.' 
                      : `No ${activeTab} severity alerts at this time.`}
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredAlerts.map((alert) => (
                    <div
                      key={alert.id}
                      className={`p-4 rounded-lg border-l-4 ${severityBorders[alert.severity]} bg-muted/30 hover:bg-muted/50 transition-colors cursor-pointer`}
                      onClick={() => handleViewAlert(alert)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          handleViewAlert(alert);
                        }
                      }}
                      aria-label={`View details for ${alert.title}`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-semibold text-foreground">
                              {alert.title}
                            </h4>
                            <Badge className={severityColors[alert.severity]}>
                              {alert.severity}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
                            {alert.description}
                          </p>
                          <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              <span>{alert.location.city}, {alert.location.country}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              <span>{formatDistanceToNow(alert.createdAt)}</span>
                            </div>
                            <Badge variant="outline" className="text-xs capitalize">
                              {alert.type}
                            </Badge>
                          </div>
                        </div>
                        <Button variant="ghost" size="sm" className="shrink-0">
                          View Details
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Alert Details Modal */}
      <CriticalAlertModal
        alert={selectedAlert}
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          setSelectedAlert(null);
        }}
      />
    </div>
  );
}
