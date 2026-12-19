import { z } from 'zod';

export const orderTrackingSchema = z.object({
  orderNumber: z
    .string()
    .min(1, 'Order number is required')
    .regex(/^POJ-\d+$/, 'Order number must be in format POJ-XXXXX'),
  sessionToken: z.string().min(64, 'Invalid session token'),
});

export type OrderTrackingForm = z.infer<typeof orderTrackingSchema>;
