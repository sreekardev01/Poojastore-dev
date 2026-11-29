import { describe, it, expect } from 'vitest';
import { formatPrice, parsePrice } from './currency';

describe('currency utilities', () => {
  describe('formatPrice', () => {
    it('should format rupees without paise', () => {
      expect(formatPrice(50000)).toBe('₹500');
    });

    it('should format price with paise', () => {
      expect(formatPrice(50050)).toBe('₹500.50');
    });

    it('should format small amounts', () => {
      expect(formatPrice(99)).toBe('₹0.99');
    });

    it('should format zero', () => {
      expect(formatPrice(0)).toBe('₹0');
    });
  });

  describe('parsePrice', () => {
    it('should parse rupees only', () => {
      expect(parsePrice(500)).toBe(50000);
    });

    it('should parse rupees and paise', () => {
      expect(parsePrice(500, 50)).toBe(50050);
    });

    it('should parse zero', () => {
      expect(parsePrice(0)).toBe(0);
    });
  });
});
