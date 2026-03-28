import 'axios';

declare module 'axios' {
  export interface AxiosRequestConfig {
    /** When true, 401 responses do not clear token or redirect (used for session probe). */
    skipAuthRedirect?: boolean;
  }
}
