import { describe, it, expect } from 'vitest';
import { orderTrackingSchema } from './order-tracking';

describe('orderTrackingSchema', () => {
  it('should validate correct order number and session token', () => {
    const validData = {
      orderNumber: 'POJ-12345',
      sessionToken: 'a'.repeat(64),
    };
    const result = orderTrackingSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('should reject invalid order number format', () => {
    const invalidData = {
      orderNumber: 'INVALID-12345',
      sessionToken: 'a'.repeat(64),
    };
    const result = orderTrackingSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  it('should reject short session token', () => {
    const invalidData = {
      orderNumber: 'POJ-12345',
      sessionToken: 'short',
    };
    const result = orderTrackingSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
});
