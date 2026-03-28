/**
 * Placeholder integrations — replace with SendGrid, Twilio, etc.
 */
export async function queueEmailAlert(alertId, title) {
  return { success: true, channel: 'email', alertId, title };
}

export async function queueSmsAlert(alertId, title) {
  return { success: true, channel: 'sms', alertId, title };
}
