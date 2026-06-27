import { z } from 'zod';
export const addressSchema = z.object({
  body: z
    .object({
      recipientName: z.string(),
      phone: z.string(),
      line1: z.string(),
      city: z.string(),
      state: z.string(),
      pincode: z.string().length(6),
      label: z.string().optional(),
    })
    .passthrough(),
});
