/**
 * Format a number as Rwandan Francs.
 * e.g. 45000 → "RWF 45,000"
 */
export function formatRWF(amount) {
  return 'RWF ' + Math.round(amount).toLocaleString('en-RW')
}

/**
 * Threshold above which a product is considered "premium".
 */
export const EXPENSIVE_THRESHOLD = 50000
