import { Request, Response, NextFunction } from 'express';
import { authService } from './auth.service';
export const authController = {
  sendOtp: async (req: Request, res: Response, next: NextFunction) => {
    try {
      res.json({
        success: true,
        data: await authService.sendOtp(req.body.phone),
        message: 'OTP sent successfully',
      });
    } catch (e) {
      next(e);
    }
  },
  verifyOtp: async (req: Request, res: Response, next: NextFunction) => {
    try {
      res.json({ success: true, data: await authService.verifyOtp(req.body.phone, req.body.otp) });
    } catch (e) {
      next(e);
    }
  },
  google: async (req: Request, res: Response, next: NextFunction) => {
    try {
      res.json({ success: true, data: await authService.googleLogin(req.body) });
    } catch (e) {
      next(e);
    }
  },
  refresh: async (req: Request, res: Response, next: NextFunction) => {
    try {
      res.json({ success: true, data: await authService.refresh(req.body.refreshToken) });
    } catch (e) {
      next(e);
    }
  },
  logout: async (req: Request, res: Response, next: NextFunction) => {
    try {
      await authService.logout(req.body.refreshToken);
      res.json({ success: true, message: 'Logged out' });
    } catch (e) {
      next(e);
    }
  },
};
