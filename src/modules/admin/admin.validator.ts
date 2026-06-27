import { z } from 'zod';
export const bodySchema = z.object({ body: z.object({}).passthrough() });
