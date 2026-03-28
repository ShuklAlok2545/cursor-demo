/**
 * User domain schema (documentation + shape reference for logs and future DB migration).
 * Not a runtime validator — use ../validators for express-validator.
 *
 * @typedef {Object} UserSettings
 * @property {boolean} emailAlerts
 * @property {boolean} smsAlerts
 * @property {boolean} pushNotifications
 * @property {number} alertRadius  km, 5–500
 * @property {string} email        contact for alerts
 * @property {string} phone
 */

/**
 * Internal user record (includes secrets — never send to client).
 *
 * @typedef {Object} UserRecord
 * @property {string} id
 * @property {string} email
 * @property {string} passwordHash
 * @property {string} name
 * @property {string} phone
 * @property {string} createdAt       ISO date
 * @property {UserSettings} settings
 */

/**
 * Public user (API / JWT session).
 *
 * @typedef {Object} PublicUser
 * @property {string} id
 * @property {string} email
 * @property {string} name
 * @property {string} [phone]
 * @property {string} createdAt
 */

export function createDefaultSettings(email = '', phone = '') {
  return {
    emailAlerts: true,
    smsAlerts: false,
    pushNotifications: true,
    alertRadius: 50,
    email: email || '',
    phone: phone || '',
  };
}

export function toPublicUser(record) {
  return {
    id: record.id,
    email: record.email,
    name: record.name,
    phone: record.phone,
    createdAt: record.createdAt,
  };
}
