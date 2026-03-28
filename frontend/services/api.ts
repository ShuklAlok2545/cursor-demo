import type {
  User,
  Weather,
  DisasterAlert,
  UserSettings,
  LoginCredentials,
  SignupCredentials,
  UserLocation,
  WeatherCondition,
  AlertSeverity,
  DisasterType,
} from '@/types';
import { ApiError } from '@/lib/api-error';
import { sanitizeEmail, sanitizeText } from '@/lib/sanitize';
import { httpClient, getStoredToken, setStoredToken } from '@/services/httpClient';

export { ApiError } from '@/lib/api-error';

const SEVERITIES: AlertSeverity[] = ['low', 'medium', 'high', 'critical'];
const DISASTER_TYPES: DisasterType[] = [
  'earthquake',
  'flood',
  'hurricane',
  'tornado',
  'wildfire',
  'tsunami',
  'volcano',
  'storm',
  'landslide',
];
const WEATHER_CONDITIONS: WeatherCondition[] = [
  'sunny',
  'cloudy',
  'rainy',
  'stormy',
  'snowy',
  'foggy',
  'windy',
];

function isRecord(x: unknown): x is Record<string, unknown> {
  return typeof x === 'object' && x !== null;
}

function pickString(r: Record<string, unknown>, key: string, max = 500): string {
  const v = r[key];
  if (typeof v !== 'string') return '';
  return sanitizeText(v, max);
}

function pickSeverity(v: unknown): AlertSeverity {
  if (typeof v === 'string' && SEVERITIES.includes(v as AlertSeverity)) {
    return v as AlertSeverity;
  }
  return 'medium';
}

function pickDisasterType(v: unknown): DisasterType {
  if (typeof v === 'string' && DISASTER_TYPES.includes(v as DisasterType)) {
    return v as DisasterType;
  }
  return 'storm';
}

function pickWeatherCondition(v: unknown): WeatherCondition {
  if (typeof v === 'string' && WEATHER_CONDITIONS.includes(v as WeatherCondition)) {
    return v as WeatherCondition;
  }
  return 'cloudy';
}

function parseUser(raw: unknown): User {
  if (!isRecord(raw)) throw new ApiError('Invalid user payload', 502, 'INVALID_RESPONSE');
  const id = pickString(raw, 'id', 64);
  const email = pickString(raw, 'email', 254);
  const name = pickString(raw, 'name', 120);
  if (!id || !email) throw new ApiError('Invalid user payload', 502, 'INVALID_RESPONSE');
  const phone = pickString(raw, 'phone', 32) || undefined;
  const createdAt = pickString(raw, 'createdAt', 40) || new Date().toISOString();
  return { id, email, name, phone, createdAt };
}

function parseSettings(raw: unknown): UserSettings {
  if (!isRecord(raw)) {
    throw new ApiError('Invalid settings payload', 502, 'INVALID_RESPONSE');
  }
  return {
    emailAlerts: Boolean(raw.emailAlerts),
    smsAlerts: Boolean(raw.smsAlerts),
    pushNotifications: Boolean(raw.pushNotifications),
    alertRadius:
      typeof raw.alertRadius === 'number' && Number.isFinite(raw.alertRadius)
        ? Math.min(500, Math.max(5, Math.round(raw.alertRadius)))
        : 50,
    email: pickString(raw, 'email', 254),
    phone: pickString(raw, 'phone', 32),
  };
}

function parseLocation(raw: unknown): DisasterAlert['location'] {
  if (!isRecord(raw)) {
    return { city: 'Unknown', country: '', latitude: 0, longitude: 0 };
  }
  const lat = typeof raw.latitude === 'number' ? raw.latitude : 0;
  const lng = typeof raw.longitude === 'number' ? raw.longitude : 0;
  return {
    city: pickString(raw, 'city', 120) || 'Unknown',
    country: pickString(raw, 'country', 120),
    latitude: lat,
    longitude: lng,
  };
}

function parseDisasterItem(raw: unknown): DisasterAlert | null {
  if (!isRecord(raw)) return null;
  const id = pickString(raw, 'id', 128);
  if (!id) return null;
  const safety = raw.safetyInstructions;
  const instructions = Array.isArray(safety)
    ? safety.filter((s): s is string => typeof s === 'string').map((s) => sanitizeText(s, 500))
    : [];
  return {
    id,
    type: pickDisasterType(raw.type),
    severity: pickSeverity(raw.severity),
    title: pickString(raw, 'title', 200) || 'Alert',
    description: pickString(raw, 'description', 2000),
    location: parseLocation(raw.location),
    safetyInstructions: instructions,
    createdAt: pickString(raw, 'createdAt', 40) || new Date().toISOString(),
    expiresAt: raw.expiresAt ? pickString(raw, 'expiresAt', 40) : undefined,
    isActive: raw.isActive !== false,
  };
}

function parseWeather(raw: unknown): Weather {
  if (!isRecord(raw)) throw new ApiError('Invalid weather payload', 502, 'INVALID_RESPONSE');
  const alertsRaw = raw.alerts;
  const alerts: Weather['alerts'] = [];
  if (Array.isArray(alertsRaw)) {
    for (const item of alertsRaw) {
      if (!isRecord(item)) continue;
      const aid = pickString(item, 'id', 64) || `wx-${alerts.length}`;
      alerts.push({
        id: aid,
        type: pickString(item, 'type', 120) || 'Weather',
        message: pickString(item, 'message', 500),
        severity: pickSeverity(item.severity),
      });
    }
  }
  const temp =
    typeof raw.temperature === 'number' && Number.isFinite(raw.temperature) ? raw.temperature : 0;
  const hum =
    typeof raw.humidity === 'number' && Number.isFinite(raw.humidity) ? raw.humidity : 0;
  const wind =
    typeof raw.windSpeed === 'number' && Number.isFinite(raw.windSpeed) ? raw.windSpeed : 0;
  return {
    temperature: Math.round(temp),
    condition: pickWeatherCondition(raw.condition),
    humidity: Math.round(hum),
    windSpeed: Math.round(wind),
    alerts,
    lastUpdated: pickString(raw, 'lastUpdated', 40) || new Date().toISOString(),
  };
}

interface ProfileResponse {
  user: unknown;
  settings: unknown;
}

interface AuthResponse {
  token?: string;
  user?: unknown;
}

// --- Auth ---
export const authApi = {
  async login(credentials: LoginCredentials): Promise<User> {
    const body = {
      email: sanitizeEmail(credentials.email),
      password: credentials.password,
    };
    const { data } = await httpClient.post<AuthResponse>('/auth/login', body);
    if (typeof data?.token !== 'string' || !data.token) {
      throw new ApiError('Invalid login response', 502, 'INVALID_RESPONSE');
    }
    const user = parseUser(data.user);
    setStoredToken(data.token);
    return user;
  },

  async signup(credentials: SignupCredentials): Promise<User> {
    const body = {
      name: sanitizeText(credentials.name, 120),
      email: sanitizeEmail(credentials.email),
      password: credentials.password,
    };
    const { data } = await httpClient.post<AuthResponse>('/auth/signup', body);
    if (typeof data?.token !== 'string' || !data.token) {
      throw new ApiError('Invalid signup response', 502, 'INVALID_RESPONSE');
    }
    const user = parseUser(data.user);
    setStoredToken(data.token);
    return user;
  },

  async logout(): Promise<void> {
    setStoredToken(null);
  },

  async getCurrentUser(): Promise<User | null> {
    if (!getStoredToken()) return null;
    try {
      const { data } = await httpClient.get<ProfileResponse>('/user/profile', {
        skipAuthRedirect: true,
      });
      return parseUser(data.user);
    } catch (e) {
      if (e instanceof ApiError && (e.statusCode === 401 || e.code === 'INVALID_TOKEN')) {
        setStoredToken(null);
        return null;
      }
      throw e;
    }
  },
};

export async function fetchUserProfile(): Promise<{ user: User; settings: UserSettings }> {
  const { data } = await httpClient.get<ProfileResponse>('/user/profile', {
    skipAuthRedirect: true,
  });
  return {
    user: parseUser(data.user),
    settings: parseSettings(data.settings),
  };
}

// --- Weather ---
export const weatherApi = {
  async getWeather(location: UserLocation): Promise<Weather> {
    const { data } = await httpClient.get<unknown>('/weather', {
      params: {
        lat: location.latitude,
        lon: location.longitude,
      },
    });
    return parseWeather(data);
  },
};

// --- Disasters ---
export const disasterApi = {
  async getAlerts(location: UserLocation): Promise<DisasterAlert[]> {
    const { data } = await httpClient.get<unknown>('/disasters', {
      params: {
        lat: location.latitude,
        lon: location.longitude,
      },
    });
    if (!Array.isArray(data)) {
      throw new ApiError('Invalid disasters response', 502, 'INVALID_RESPONSE');
    }
    const out: DisasterAlert[] = [];
    for (const item of data) {
      const parsed = parseDisasterItem(item);
      if (parsed) out.push(parsed);
    }
    return out;
  },

  async getActiveAlerts(location: UserLocation): Promise<DisasterAlert[]> {
    const all = await this.getAlerts(location);
    return all.filter((a) => a.isActive);
  },

  async getCriticalAlerts(location: UserLocation): Promise<DisasterAlert[]> {
    const all = await this.getAlerts(location);
    return all.filter(
      (a) => a.isActive && (a.severity === 'high' || a.severity === 'critical')
    );
  },
};

// --- Settings ---
export const settingsApi = {
  async getSettings(): Promise<UserSettings> {
    const { settings } = await fetchUserProfile();
    return settings;
  },

  async updateSettings(settings: Partial<UserSettings>): Promise<UserSettings> {
    const payload: Record<string, unknown> = {};
    if (settings.emailAlerts !== undefined) payload.emailAlerts = settings.emailAlerts;
    if (settings.smsAlerts !== undefined) payload.smsAlerts = settings.smsAlerts;
    if (settings.pushNotifications !== undefined) {
      payload.pushNotifications = settings.pushNotifications;
    }
    if (settings.alertRadius !== undefined) payload.alertRadius = settings.alertRadius;
    if (settings.email !== undefined) payload.email = sanitizeEmail(settings.email);
    if (settings.phone !== undefined) payload.phone = sanitizeText(settings.phone, 32);
    const { data } = await httpClient.put<{ settings: unknown }>('/user/settings', payload);
    if (!isRecord(data) || data.settings === undefined) {
      throw new ApiError('Invalid settings response', 502, 'INVALID_RESPONSE');
    }
    return parseSettings(data.settings);
  },

  async updateContactInfo(email: string, phone: string): Promise<UserSettings> {
    return settingsApi.updateSettings({
      email: sanitizeEmail(email),
      phone: sanitizeText(phone, 32),
    });
  },
};

// --- Alert delivery ---
export const alertsApi = {
  async sendEmail(alertId: string, title?: string): Promise<void> {
    await httpClient.post('/alerts/send-email', {
      alertId: sanitizeText(alertId, 128),
      title: title ? sanitizeText(title, 200) : undefined,
    });
  },

  async sendSms(alertId: string, title?: string): Promise<void> {
    await httpClient.post('/alerts/send-sms', {
      alertId: sanitizeText(alertId, 128),
      title: title ? sanitizeText(title, 200) : undefined,
    });
  },
};

// --- Browser geolocation (no HTTP) ---
export const locationApi = {
  async getCurrentLocation(): Promise<UserLocation> {
    return new Promise((resolve, reject) => {
      if (typeof navigator === 'undefined' || !navigator.geolocation) {
        reject(new ApiError('Geolocation is not supported', 400, 'GEOLOCATION_NOT_SUPPORTED'));
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve({
            city: 'Your area',
            country: '',
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          });
        },
        (error) => {
          let message = 'Failed to get location';
          let code = 'LOCATION_ERROR';

          switch (error.code) {
            case error.PERMISSION_DENIED:
              message = 'Location permission denied';
              code = 'PERMISSION_DENIED';
              break;
            case error.POSITION_UNAVAILABLE:
              message = 'Location information unavailable';
              code = 'POSITION_UNAVAILABLE';
              break;
            case error.TIMEOUT:
              message = 'Location request timed out';
              code = 'TIMEOUT';
              break;
            default:
              break;
          }

          reject(new ApiError(message, 400, code));
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 300000,
        }
      );
    });
  },

  async getLocationByCoords(lat: number, lng: number): Promise<UserLocation> {
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
      throw new ApiError('Invalid coordinates', 400, 'INVALID_COORDS');
    }
    return {
      city: 'Your area',
      country: '',
      latitude: lat,
      longitude: lng,
    };
  },
};
