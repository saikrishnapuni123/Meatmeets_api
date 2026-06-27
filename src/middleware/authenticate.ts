import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../config/env';
export function authenticate(req: Request, res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer '))
    return res.status(401).json({ success: false, message: 'Token required' });
  try {
    req.user = jwt.verify(header.split(' ')[1], env.JWT_ACCESS_SECRET) as any;
    next();
  } catch {
    return res.status(401).json({ success: false, message: 'Invalid token' });
  }
}
