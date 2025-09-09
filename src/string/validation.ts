/**
 * String validation utilities
 */

/**
 * Checks if a string is a valid email address
 * @param email - String to validate
 * @returns True if valid email, false otherwise
 * @example isEmail("test@example.com") // returns true
 * @example isEmail("invalid-email") // returns false
 */
export function isEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Checks if a string is a valid URL
 * @param url - String to validate
 * @returns True if valid URL, false otherwise
 * @example isUrl("https://example.com") // returns true
 * @example isUrl("not-a-url") // returns false
 */
export function isUrl(url: string): boolean {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

/**
 * Checks if a string is empty or contains only whitespace
 * @param str - String to check
 * @returns True if empty or whitespace only, false otherwise
 * @example isEmpty("") // returns true
 * @example isEmpty("   ") // returns true
 * @example isEmpty("hello") // returns false
 */
export function isEmpty(str: string): boolean {
  return str.trim().length === 0;
}

/**
 * Checks if a string contains only alphabetic characters
 * @param str - String to check
 * @returns True if contains only letters, false otherwise
 * @example isAlpha("hello") // returns true
 * @example isAlpha("hello123") // returns false
 */
export function isAlpha(str: string): boolean {
  return /^[a-zA-Z]+$/.test(str);
}

/**
 * Checks if a string contains only numeric characters
 * @param str - String to check
 * @returns True if contains only numbers, false otherwise
 * @example isNumeric("123") // returns true
 * @example isNumeric("12.3") // returns false
 * @example isNumeric("abc") // returns false
 */
export function isNumeric(str: string): boolean {
  return /^[0-9]+$/.test(str);
}

/**
 * Checks if a string contains only alphanumeric characters
 * @param str - String to check
 * @returns True if contains only letters and numbers, false otherwise
 * @example isAlphanumeric("hello123") // returns true
 * @example isAlphanumeric("hello-123") // returns false
 */
export function isAlphanumeric(str: string): boolean {
  return /^[a-zA-Z0-9]+$/.test(str);
}

/**
 * Checks if a string is a valid hex color
 * @param color - String to validate
 * @returns True if valid hex color, false otherwise
 * @example isHexColor("#FF0000") // returns true
 * @example isHexColor("#f00") // returns true
 * @example isHexColor("red") // returns false
 */
export function isHexColor(color: string): boolean {
  return /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(color);
}

/**
 * Checks if a string is a valid phone number (basic format)
 * @param phone - String to validate
 * @returns True if valid phone format, false otherwise
 * @example isPhoneNumber("+1-234-567-8900") // returns true
 * @example isPhoneNumber("(123) 456-7890") // returns true
 * @example isPhoneNumber("invalid") // returns false
 */
export function isPhoneNumber(phone: string): boolean {
  const phoneRegex = /^[\+]?[1-9][\d]{0,15}$|^[\+]?[(]?[\d\s\-\.\(\)]{10,}$/;
  return phoneRegex.test(phone.replace(/[\s\-\.\(\)]/g, ''));
}

/**
 * Validates password strength
 * @param password - Password to validate
 * @param minLength - Minimum length requirement
 * @param requireUppercase - Require uppercase letter
 * @param requireLowercase - Require lowercase letter
 * @param requireNumbers - Require numbers
 * @param requireSpecialChars - Require special characters
 * @returns Object with validation result and details
 * @example validatePassword("MyPass123!") // returns { isValid: true, errors: [] }
 */
export function validatePassword(
  password: string,
  minLength: number = 8,
  requireUppercase: boolean = true,
  requireLowercase: boolean = true,
  requireNumbers: boolean = true,
  requireSpecialChars: boolean = true
): { isValid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (password.length < minLength) {
    errors.push(`Password must be at least ${minLength} characters long`);
  }

  if (requireUppercase && !/[A-Z]/.test(password)) {
    errors.push('Password must contain at least one uppercase letter');
  }

  if (requireLowercase && !/[a-z]/.test(password)) {
    errors.push('Password must contain at least one lowercase letter');
  }

  if (requireNumbers && !/\d/.test(password)) {
    errors.push('Password must contain at least one number');
  }

  if (requireSpecialChars && !/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
    errors.push('Password must contain at least one special character');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
}
