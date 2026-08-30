/**
 * Shared validation utilities.
 */

/** Email validation — RFC 5322 simplified */
export function isValidEmail(email) {
  if (!email || typeof email !== 'string') return false;
  return /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*\.[a-zA-Z]{2,}$/.test(email);
}

/** Phone validation — international format */
export function isValidPhone(phone) {
  if (!phone || typeof phone !== 'string') return false;
  return /^\+?[\d\s\-()]{7,20}$/.test(phone);
}

/** Required field check */
export function isRequired(value) {
  if (typeof value === 'string') return value.trim().length > 0;
  if (typeof value === 'boolean') return value;
  return value != null && value !== '';
}

/** Min length check */
export function minLength(value, min) {
  if (!value || typeof value !== 'string') return false;
  return value.length >= min;
}

/** URL validation */
export function isValidUrl(url) {
  if (!url || typeof url !== 'string') return false;
  try { new URL(url); return true; } catch { return false; }
}

/**
 * Validate a form against a rules object.
 * Returns { valid: boolean, errors: { field: message } }
 */
export function validateForm(values, rules) {
  const errors = {};
  let valid = true;

  Object.entries(rules).forEach(([field, fieldRules]) => {
    for (const rule of fieldRules) {
      const value = values[field];
      let error = null;

      switch (rule.type) {
        case 'required':
          if (!isRequired(value)) error = rule.message || 'This field is required.';
          break;
        case 'email':
          if (value && !isValidEmail(value)) error = rule.message || 'Please enter a valid email.';
          break;
        case 'phone':
          if (value && !isValidPhone(value)) error = rule.message || 'Please enter a valid phone number.';
          break;
        case 'minLength':
          if (value && !minLength(value, rule.min || 2)) error = rule.message || `Must be at least ${rule.min} characters.`;
          break;
        case 'custom':
          if (rule.validate) error = rule.validate(value, values);
          break;
        default:
          break;
      }

      if (error) {
        errors[field] = error;
        valid = false;
        break;
      }
    }
  });

  return { valid, errors };
}
