/**
 * Validate an email address.
 * @param {string} email
 * @returns {string|null} Error message or null if valid
 */
export function validateEmail(email) {
  if (!email || !email.trim()) return 'Email is required';
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!re.test(email)) return 'Please enter a valid email address';
  return null;
}

/**
 * Validate a password.
 * @param {string} password
 * @returns {string|null} Error message or null if valid
 */
export function validatePassword(password) {
  if (!password) return 'Password is required';
  if (password.length < 6) return 'Password must be at least 6 characters';
  return null;
}

/**
 * Validate that a field is not empty.
 * @param {string} value
 * @param {string} fieldName
 * @returns {string|null}
 */
export function validateRequired(value, fieldName = 'This field') {
  if (!value || !String(value).trim()) return `${fieldName} is required`;
  return null;
}

/**
 * Validate booking dates.
 * @param {string} pickupDate
 * @param {string} returnDate
 * @returns {string|null}
 */
export function validateDates(pickupDate, returnDate) {
  if (!pickupDate) return 'Pick-up date is required';
  if (!returnDate) return 'Return date is required';

  const pickup = new Date(pickupDate);
  const returnD = new Date(returnDate);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (pickup < today) return 'Pick-up date cannot be in the past';
  if (returnD <= pickup) return 'Return date must be after pick-up date';
  return null;
}

/**
 * Validate password confirmation matches.
 * @param {string} password
 * @param {string} confirmPassword
 * @returns {string|null}
 */
export function validatePasswordMatch(password, confirmPassword) {
  if (!confirmPassword) return 'Please confirm your password';
  if (password !== confirmPassword) return 'Passwords do not match';
  return null;
}

/**
 * Validate phone number.
 * @param {string} phone
 * @returns {string|null}
 */
export function validatePhone(phone) {
  if (!phone || !phone.trim()) return 'Phone number is required';
  const re = /^[+]?[\d\s-]{8,15}$/;
  if (!re.test(phone)) return 'Please enter a valid phone number';
  return null;
}
