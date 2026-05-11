/**
 * Format a price amount with currency.
 * @param {number} amount
 * @param {string} currency - default "DH"
 * @returns {string} e.g. "450 DH"
 */
export function formatPrice(amount, currency = 'DH') {
  if (amount == null || isNaN(amount)) return '';
  return `${Number(amount).toLocaleString('fr-FR')} ${currency}`;
}

/**
 * Calculate total rental cost.
 * @param {number} pricePerDay
 * @param {number} days
 * @returns {number}
 */
export function calculateTotal(pricePerDay, days) {
  if (!pricePerDay || !days || days <= 0) return 0;
  return pricePerDay * days;
}
