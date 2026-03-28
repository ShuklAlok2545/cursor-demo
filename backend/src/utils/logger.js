import { config } from '../config/env.js';

const prefix = '[disaster-api]';

export const logger = {
  /** Request / debug — suppressed in production by default */
  debug(...args) {
    if (config.nodeEnv === 'production') return;
    console.log(prefix, ...args);
  },
  info(...args) {
    console.log(prefix, ...args);
  },
  warn(...args) {
    console.warn(prefix, ...args);
  },
  error(...args) {
    console.error(prefix, ...args);
  },
};
