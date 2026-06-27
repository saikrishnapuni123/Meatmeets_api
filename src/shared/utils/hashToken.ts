import crypto from 'crypto';
export const hashToken = (t: string) => crypto.createHash('sha256').update(t).digest('hex');
