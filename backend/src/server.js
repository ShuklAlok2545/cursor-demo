import 'dotenv/config';
import { createServer } from 'node:http';
import { createApp } from './app.js';
import { config } from './config/env.js';
import { logger } from './utils/logger.js';

const app = createApp();
const server = createServer(app);

server.on('error', (err) => {
  const nodeErr = /** @type {NodeJS.ErrnoException} */ (err);
  if (nodeErr.code === 'EADDRINUSE') {
    const p = config.port;
    logger.error(`Port ${p} is already in use — another server instance (or app) is bound to it.`);
    logger.info('Fix: stop the existing process, then start again. Examples:');
    logger.info(`  lsof -i :${p}`);
    logger.info('  kill <PID>     # use the PID from the list');
    logger.info('Or use a different port (update frontend NEXT_PUBLIC_API_URL to match):');
    logger.info(`  PORT=${p + 1} npm start`);
    process.exit(1);
  }
  logger.error(nodeErr?.message || nodeErr);
  process.exit(1);
});

server.listen(config.port, () => {
  logger.info(`Listening on http://localhost:${config.port}/api`);
});
