import { describe, it, expect } from 'vitest';
import { getAvailableSlots } from './slots';

describe('delivery slots utility', () => {
  describe('getAvailableSlots', () => {
    it('should return all slots for future dates', () => {
      const futureDate = new Date();
      futureDate.setDate(futureDate.getDate() + 2);
      const slots = getAvailableSlots(futureDate);
      expect(slots).toHaveLength(3);
      expect(slots.map(s => s.name)).toEqual(['Morning', 'Afternoon', 'Evening']);
    });

    it('should return morning slots if current time is before morning cutoff', () => {
      const now = new Date();
      now.setHours(8, 0, 0, 0);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const slots = getAvailableSlots(today, now);
      expect(slots.length).toBeGreaterThan(0);
    });

    it('should return empty array if past 2 PM cutoff for same day', () => {
      const now = new Date();
      now.setHours(16, 0, 0, 0);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const slots = getAvailableSlots(today, now);
      expect(slots).toEqual([]);
    });

    it('should return empty array for dates more than 7 days in future', () => {
      const futureDate = new Date();
      futureDate.setDate(futureDate.getDate() + 10);
      const slots = getAvailableSlots(futureDate);
      expect(slots).toEqual([]);
    });
  });
});
