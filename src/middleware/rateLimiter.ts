import rateLimit from 'express-rate-limit';
export const otpLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 3 });
export const apiLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 300 });
