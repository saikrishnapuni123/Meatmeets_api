import { z } from 'zod';
export const addCartItemSchema = z.object({
  body: z.object({ productId: z.string(), variantSku: z.string(), quantity: z.number().min(1) }),
});
