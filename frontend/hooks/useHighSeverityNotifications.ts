'use client';

import { useEffect } from 'react';
import { toast } from 'sonner';
import { alertsApi } from '@/services/api';
import type { DisasterAlert, UserSettings } from '@/types';

const STORAGE_KEY = 'disaster_alert_channels_sent_v1';

function loadSent(): Set<string> {
  if (typeof sessionStorage === 'undefined') return new Set();
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return new Set();
    const arr = JSON.parse(raw) as unknown;
    if (!Array.isArray(arr)) return new Set();
    return new Set(arr.filter((x): x is string => typeof x === 'string'));
  } catch {
    return new Set();
  }
}

function persistSent(ids: Set<string>) {
  if (typeof sessionStorage === 'undefined') return;
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify([...ids]));
}

/**
 * Triggers email/SMS API once per alert id per session for high/critical severity.
 */
export function useHighSeverityNotifications(
  alerts: DisasterAlert[],
  settings: UserSettings | undefined
): void {
  useEffect(() => {
    if (!settings || (!settings.emailAlerts && !settings.smsAlerts)) return;

    const sent = loadSent();

    for (const alert of alerts) {
      if (alert.severity !== 'high' && alert.severity !== 'critical') continue;
      if (sent.has(alert.id)) continue;

      sent.add(alert.id);
      persistSent(sent);

      void (async () => {
        try {
          const ops: Promise<unknown>[] = [];
          if (settings.emailAlerts) {
            ops.push(alertsApi.sendEmail(alert.id, alert.title));
          }
          if (settings.smsAlerts) {
            ops.push(alertsApi.sendSms(alert.id, alert.title));
          }
          if (ops.length === 0) return;
          await Promise.all(ops);
          toast.success('Alert notifications sent', {
            description: alert.title,
          });
        } catch {
          toast.error('Alert delivery failed');
        }
      })();
    }
  }, [alerts, settings]);
}
