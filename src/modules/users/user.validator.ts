import { z } from 'zod';
export const updateUserSchema = z.object({
  body: z.object({
    name: z.string().max(100).optional(),
    email: z.string().email().optional(),
    avatar: z.string().optional(),
  }),
});
