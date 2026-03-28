// User types
export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  location?: UserLocation;
  createdAt: string;
}

export interface UserLocation {
  city: string;
  country: string;
  latitude: number;
  longitude: number;
}

// Weather types
export interface Weather {
  temperature: number;
  condition: WeatherCondition;
  humidity: number;
  windSpeed: number;
  alerts: WeatherAlert[];
  lastUpdated: string;
}

export type WeatherCondition = 
  | 'sunny' 
  | 'cloudy' 
  | 'rainy' 
  | 'stormy' 
  | 'snowy' 
  | 'foggy'
  | 'windy';

export interface WeatherAlert {
  id: string;
  type: string;
  message: string;
  severity: AlertSeverity;
}

// Disaster types
export interface DisasterAlert {
  id: string;
  type: DisasterType;
  severity: AlertSeverity;
  title: string;
  description: string;
  location: {
    city: string;
    country: string;
    latitude: number;
    longitude: number;
  };
  safetyInstructions: string[];
  createdAt: string;
  expiresAt?: string;
  isActive: boolean;
}

export type DisasterType = 
  | 'earthquake' 
  | 'flood' 
  | 'hurricane' 
  | 'tornado' 
  | 'wildfire' 
  | 'tsunami'
  | 'volcano'
  | 'storm'
  | 'landslide';

export type AlertSeverity = 'low' | 'medium' | 'high' | 'critical';

// Settings types
export interface UserSettings {
  emailAlerts: boolean;
  smsAlerts: boolean;
  pushNotifications: boolean;
  alertRadius: number;
  email: string;
  phone: string;
}

// Auth types
export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface SignupCredentials {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

// API types
export interface ApiResponse<T> {
  data: T | null;
  error: string | null;
  isLoading: boolean;
}

// Map marker types
export interface MapMarker {
  id: string;
  type: 'user' | 'disaster';
  latitude: number;
  longitude: number;
  label: string;
  severity?: AlertSeverity;
}
