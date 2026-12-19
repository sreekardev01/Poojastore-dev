export function formatPrice(paise: number): string {
  const rupees = Math.floor(paise / 100);
  const paiseRemaining = paise % 100;
  if (paiseRemaining === 0) {
    return `₹${rupees}`;
  }
  return `₹${rupees}.${paiseRemaining.toString().padStart(2, '0')}`;
}

export function parsePrice(rupees: number, paise: number = 0): number {
  return rupees * 100 + paise;
}

/**
 * Formats an integer rupee amount using Indian digit grouping
 * (₹1,23,456). For display only — amounts in the data layer are whole
 * rupees.
 */
export function formatINR(rupees: number): string {
  return `₹${rupees.toLocaleString('en-IN')}`;
}
