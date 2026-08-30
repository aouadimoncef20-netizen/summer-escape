import { useState, useCallback } from 'react';

/**
 * useFormValidation — shared form validation hook.
 * Supports required, email, phone, minLength, custom validators.
 *
 * @param {Object} initialValues
 * @param {Object} rules — { fieldName: [ { type, ...config } ] }
 *   Types: 'required', 'email', 'phone', 'minLength', 'pattern', 'custom'
 * @returns { form, setField, errors, touched, validate, isValid, reset }
 */
export default function useFormValidation(initialValues = {}, rules = {}) {
  const [form, setForm] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const validators = {
    required: (value) => {
      if (typeof value === 'string' && !value.trim()) return 'This field is required.';
      if (typeof value === 'boolean' && !value) return 'This field is required.';
      if (value === undefined || value === null || value === '') return 'This field is required.';
      return null;
    },
    email: (value) => {
      if (!value) return null;
      // RFC 5322 simplified
      const re = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*\.[a-zA-Z]{2,}$/;
      if (!re.test(value)) return 'Please enter a valid email address.';
      return null;
    },
    phone: (value) => {
      if (!value) return null;
      // International phone: optional +, 7-15 digits, may have spaces/dashes
      const re = /^\+?[\d\s\-()]{7,20}$/;
      if (!re.test(value)) return 'Please enter a valid phone number.';
      return null;
    },
    minLength: (value, config) => {
      if (!value) return null;
      if (value.length < (config.min || 2)) return `Must be at least ${config.min || 2} characters.`;
      return null;
    },
    pattern: (value, config) => {
      if (!value) return null;
      if (!config.regex.test(value)) return config.message || 'Invalid format.';
      return null;
    },
    custom: (value, config) => {
      if (config.validate) return config.validate(value, form);
      return null;
    },
  };

  const validateField = useCallback((name, value) => {
    const fieldRules = rules[name];
    if (!fieldRules) return null;

    for (const rule of fieldRules) {
      const validator = validators[rule.type];
      if (validator) {
        const error = validator(value, rule);
        if (error) return error;
      }
    }
    return null;
  }, [rules, form]);

  const validate = useCallback(() => {
    const newErrors = {};
    let valid = true;
    Object.keys(rules).forEach((name) => {
      const error = validateField(name, form[name]);
      if (error) {
        newErrors[name] = error;
        valid = false;
      }
    });
    setErrors(newErrors);
    // Mark all as touched
    const allTouched = {};
    Object.keys(rules).forEach((k) => { allTouched[k] = true; });
    setTouched(allTouched);
    return valid;
  }, [rules, form, validateField]);

  const setField = useCallback((name, value) => {
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear error on change if field was touched
    if (touched[name]) {
      const error = validateField(name, value);
      setErrors((prev) => ({ ...prev, [name]: error }));
    }
  }, [touched, validateField]);

  const onBlur = useCallback((name) => {
    setTouched((prev) => ({ ...prev, [name]: true }));
    const error = validateField(name, form[name]);
    setErrors((prev) => ({ ...prev, [name]: error }));
  }, [form, validateField]);

  const reset = useCallback(() => {
    setForm(initialValues);
    setErrors({});
    setTouched({});
  }, [initialValues]);

  const isValid = Object.keys(errors).length === 0 || Object.values(errors).every((e) => !e);

  return { form, setField, onBlur, errors, touched, validate, isValid, reset };
}
