import axios, { type AxiosError, type InternalAxiosRequestConfig } from 'axios';
import { ApiError } from '@/lib/api-error';

export const TOKEN_STORAGE_KEY = 'disaster_auth_token';
const JSON_MIME = 'application/json';

const baseURL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export const httpClient = axios.create({
  baseURL,
  timeout: 15000,
  headers: {
    'Content-Type': JSON_MIME,
    Accept: JSON_MIME,
  },
});

export function getStoredToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(TOKEN_STORAGE_KEY);
}

export function setStoredToken(token: string | null): void {
  if (typeof window === 'undefined') return;
  if (token) localStorage.setItem(TOKEN_STORAGE_KEY, token);
  else localStorage.removeItem(TOKEN_STORAGE_KEY);
}

export function isUnauthorizedRedirectPath(pathname: string): boolean {
  if (pathname.startsWith('/login') || pathname.startsWith('/signup')) return true;
  if (pathname === '/') return true;
  return false;
}

function toApiError(err: unknown): ApiError {
  if (err instanceof ApiError) return err;
  if (axios.isAxiosError(err)) {
    const ax = err as AxiosError<{ message?: string; code?: string }>;
    const status = ax.response?.status ?? 500;
    const data = ax.response?.data;
    const message =
      (typeof data?.message === 'string' && data.message) ||
      ax.message ||
      'Request failed';
    const code = (typeof data?.code === 'string' && data.code) || 'REQUEST_ERROR';
    if (ax.code === 'ECONNABORTED') {
      return new ApiError('Request timed out', 408, 'TIMEOUT');
    }
    if (!ax.response) {
      return new ApiError('Network error. Check your connection.', 0, 'NETWORK_ERROR');
    }
    return new ApiError(message, status, code);
  }
  if (err instanceof Error) {
    return new ApiError(err.message, 500, 'UNKNOWN_ERROR');
  }
  return new ApiError('Unknown error occurred', 500, 'UNKNOWN_ERROR');
}

httpClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = getStoredToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(toApiError(error))
);

httpClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const apiError = toApiError(error);
    if (
      apiError.statusCode === 401 &&
      typeof window !== 'undefined' &&
      !isUnauthorizedRedirectPath(window.location.pathname)
    ) {
      setStoredToken(null);
      window.location.assign('/login');
    }
    return Promise.reject(apiError);
  }
);
