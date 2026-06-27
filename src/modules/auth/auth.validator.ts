import { z } from 'zod';
export const sendOtpSchema = z.object({ body: z.object({ phone: z.string().min(10) }) });
export const verifyOtpSchema = z.object({
  body: z.object({ phone: z.string().min(10), otp: z.string().length(6) }),
});
export const googleLoginSchema = z.object({
  body: z.object({
    idToken: z.string().optional(),
    email: z.string().email().optional(),
    googleId: z.string().optional(),
    name: z.string().optional(),
    avatar: z.string().optional(),
  }),
});
