import Queue from 'bull';
import { env } from '../config/env';
export const notificationQueue = new Queue('notifications', env.REDIS_URL);
