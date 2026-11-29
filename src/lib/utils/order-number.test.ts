import { describe, it, expect } from 'vitest';
import { generateOrderNumber } from './order-number';

describe('order number utility', () => {
  it('should generate order number with POJ prefix', () => {
    const orderNumber = generateOrderNumber();
    expect(orderNumber.startsWith('POJ')).toBe(true);
  });

  it('should generate order number with correct length', () => {
    const orderNumber = generateOrderNumber();
    expect(orderNumber).toMatch(/^POJ\d{6}[A-Z0-9]{6}$/);
  });

  it('should generate unique order numbers', () => {
    const numbers = new Set();
    for (let i = 0; i < 100; i++) {
      numbers.add(generateOrderNumber());
    }
    expect(numbers.size).toBe(100);
  });
});
