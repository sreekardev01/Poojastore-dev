import { describe, it, expect } from 'vitest';
import { validatePincode } from './pincode';

describe('pincode validation utility', () => {
  describe('validatePincode', () => {
    it('should validate Hyderabad pincodes as serviceable', () => {
      expect(validatePincode('500001').serviceable).toBe(true);
      expect(validatePincode('500002').serviceable).toBe(true);
      expect(validatePincode('500025').serviceable).toBe(true);
      expect(validatePincode('500099').serviceable).toBe(true);
    });

    it('should return area name for valid pincodes', () => {
      expect(validatePincode('500001').areaName).toBe('Secunderabad');
      expect(validatePincode('500025').areaName).toBe('Kukatpally');
    });

    it('should return not serviceable for invalid format', () => {
      expect(validatePincode('123').serviceable).toBe(false);
      expect(validatePincode('abcdef').serviceable).toBe(false);
      expect(validatePincode('50000').serviceable).toBe(false);
    });

    it('should return delivery fee as zero for serviceable pincodes', () => {
      expect(validatePincode('500001').deliveryFeePaise).toBe(0);
    });
  });
});
