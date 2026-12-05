/**
 * Export centralisé de toutes les configurations
 */

import { apiKeysConfig } from './api-keys.config';
import { envConfig } from './env.config';
import { ROUTES } from './routes.config';
import { APP_CONFIG } from './app.config';

export { apiKeysConfig, envConfig, ROUTES, APP_CONFIG };
export { getPropertyDetailRoute, getContractDetailRoute, getScheduleVisitRoute, getCreateContractRoute, getApplicationFormRoute } from './routes.config';

export default {
  apiKeys: apiKeysConfig,
  env: envConfig,
  routes: ROUTES,
  app: APP_CONFIG,
};
