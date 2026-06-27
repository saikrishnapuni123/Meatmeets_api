import { Request, Response, NextFunction } from 'express';
import { AppError } from '../shared/errors/AppError';
export function errorHandler(err: any, req: Request, res: Response, next: NextFunction) {
  if (err instanceof AppError)
    return res
      .status(err.statusCode)
      .json({ success: false, error: { code: err.code, message: err.message } });
  console.error(err);
  return res
    .status(500)
    .json({
      success: false,
      error: { code: 'INTERNAL_ERROR', message: err.message || 'Server error' },
    });
}
