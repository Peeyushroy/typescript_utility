/**
 * Range and boundary validation utilities
 */

/**
 * Checks if a number is within a specified range (inclusive)
 * @param value - Number to check
 * @param min - Minimum value (inclusive)
 * @param max - Maximum value (inclusive)
 * @returns True if value is in range, false otherwise
 * @example isInRange(5, 1, 10) // returns true
 * @example isInRange(15, 1, 10) // returns false
 * @example isInRange(1, 1, 10) // returns true
 */
export function isInRange(value: number, min: number, max: number): boolean {
  return value >= min && value <= max;
}

/**
 * Checks if a number is within a specified range (exclusive)
 * @param value - Number to check
 * @param min - Minimum value (exclusive)
 * @param max - Maximum value (exclusive)
 * @returns True if value is in range, false otherwise
 * @example isInRangeExclusive(5, 1, 10) // returns true
 * @example isInRangeExclusive(1, 1, 10) // returns false
 * @example isInRangeExclusive(10, 1, 10) // returns false
 */
export function isInRangeExclusive(value: number, min: number, max: number): boolean {
  return value > min && value < max;
}

/**
 * Checks if a number is positive (greater than zero)
 * @param value - Number to check
 * @returns True if positive, false otherwise
 * @example isPositiveNumber(5) // returns true
 * @example isPositiveNumber(-5) // returns false
 * @example isPositiveNumber(0) // returns false
 */
export function isPositiveNumber(value: number): boolean {
  return value > 0;
}

/**
 * Checks if a number is non-negative (greater than or equal to zero)
 * @param value - Number to check
 * @returns True if non-negative, false otherwise
 * @example isNonNegative(5) // returns true
 * @example isNonNegative(0) // returns true
 * @example isNonNegative(-5) // returns false
 */
export function isNonNegative(value: number): boolean {
  return value >= 0;
}

/**
 * Checks if a number is negative (less than zero)
 * @param value - Number to check
 * @returns True if negative, false otherwise
 * @example isNegativeNumber(-5) // returns true
 * @example isNegativeNumber(5) // returns false
 * @example isNegativeNumber(0) // returns false
 */
export function isNegativeNumber(value: number): boolean {
  return value < 0;
}

/**
 * Checks if a number is non-positive (less than or equal to zero)
 * @param value - Number to check
 * @returns True if non-positive, false otherwise
 * @example isNonPositive(-5) // returns true
 * @example isNonPositive(0) // returns true
 * @example isNonPositive(5) // returns false
 */
export function isNonPositive(value: number): boolean {
  return value <= 0;
}

/**
 * Checks if a number is even
 * @param value - Number to check
 * @returns True if even, false otherwise
 * @example isEvenNumber(4) // returns true
 * @example isEvenNumber(5) // returns false
 * @example isEvenNumber(0) // returns true
 */
export function isEvenNumber(value: number): boolean {
  return Number.isInteger(value) && value % 2 === 0;
}

/**
 * Checks if a number is odd
 * @param value - Number to check
 * @returns True if odd, false otherwise
 * @example isOddNumber(5) // returns true
 * @example isOddNumber(4) // returns false
 * @example isOddNumber(1) // returns true
 */
export function isOddNumber(value: number): boolean {
  return Number.isInteger(value) && value % 2 === 1;
}

/**
 * Checks if a number is a multiple of another number
 * @param value - Number to check
 * @param divisor - Divisor to check against
 * @returns True if value is multiple of divisor, false otherwise
 * @example isMultipleOf(10, 5) // returns true
 * @example isMultipleOf(7, 3) // returns false
 * @example isMultipleOf(0, 5) // returns true
 */
export function isMultipleOf(value: number, divisor: number): boolean {
  if (divisor === 0) return value === 0;
  return Number.isInteger(value) && Number.isInteger(divisor) && value % divisor === 0;
}

/**
 * Checks if a string length is within specified bounds
 * @param str - String to check
 * @param minLength - Minimum length (inclusive)
 * @param maxLength - Maximum length (inclusive)
 * @returns True if length is in bounds, false otherwise
 * @example isLengthInRange("hello", 3, 10) // returns true
 * @example isLengthInRange("hi", 3, 10) // returns false
 */
export function isLengthInRange(str: string, minLength: number, maxLength: number): boolean {
  return str.length >= minLength && str.length <= maxLength;
}

/**
 * Checks if an array length is within specified bounds
 * @param arr - Array to check
 * @param minLength - Minimum length (inclusive)
 * @param maxLength - Maximum length (inclusive)
 * @returns True if length is in bounds, false otherwise
 * @example isArrayLengthInRange([1, 2, 3], 2, 5) // returns true
 * @example isArrayLengthInRange([1], 2, 5) // returns false
 */
export function isArrayLengthInRange<T>(arr: T[], minLength: number, maxLength: number): boolean {
  return arr.length >= minLength && arr.length <= maxLength;
}

/**
 * Checks if a date is within a specified date range
 * @param date - Date to check
 * @param startDate - Start date (inclusive)
 * @param endDate - End date (inclusive)
 * @returns True if date is in range, false otherwise
 * @example isDateInRange(new Date('2023-06-15'), new Date('2023-01-01'), new Date('2023-12-31')) // returns true
 */
export function isDateInRange(date: Date, startDate: Date, endDate: Date): boolean {
  return date >= startDate && date <= endDate;
}

/**
 * Checks if a date is in the past
 * @param date - Date to check
 * @returns True if date is in the past, false otherwise
 * @example isPastDate(new Date('2020-01-01')) // returns true
 * @example isPastDate(new Date('2030-01-01')) // returns false
 */
export function isPastDate(date: Date): boolean {
  return date < new Date();
}

/**
 * Checks if a date is in the future
 * @param date - Date to check
 * @returns True if date is in the future, false otherwise
 * @example isFutureDate(new Date('2030-01-01')) // returns true
 * @example isFutureDate(new Date('2020-01-01')) // returns false
 */
export function isFutureDate(date: Date): boolean {
  return date > new Date();
}

/**
 * Checks if a date is today
 * @param date - Date to check
 * @returns True if date is today, false otherwise
 * @example isToday(new Date()) // returns true
 */
export function isToday(date: Date): boolean {
  const today = new Date();
  return date.toDateString() === today.toDateString();
}

/**
 * Checks if a number is within acceptable floating point precision
 * @param value - Number to check
 * @param target - Target value
 * @param epsilon - Acceptable difference (default: Number.EPSILON)
 * @returns True if values are approximately equal, false otherwise
 * @example isApproximatelyEqual(0.1 + 0.2, 0.3) // returns true
 * @example isApproximatelyEqual(1.0, 1.1, 0.01) // returns false
 */
export function isApproximatelyEqual(value: number, target: number, epsilon: number = Number.EPSILON): boolean {
  return Math.abs(value - target) < epsilon;
}

/**
 * Checks if a number is a safe integer (within Number.MAX_SAFE_INTEGER)
 * @param value - Number to check
 * @returns True if safe integer, false otherwise
 * @example isSafeInteger(9007199254740991) // returns true
 * @example isSafeInteger(9007199254740992) // returns false
 */
export function isSafeInteger(value: number): boolean {
  return Number.isSafeInteger(value);
}

/**
 * Checks if a number is between two values with custom comparison
 * @param value - Number to check
 * @param bound1 - First boundary value
 * @param bound2 - Second boundary value
 * @param inclusive - Whether boundaries are inclusive (default: true)
 * @returns True if value is between bounds, false otherwise
 * @example isBetween(5, 3, 7) // returns true
 * @example isBetween(5, 7, 3) // returns true (handles reversed bounds)
 * @example isBetween(3, 3, 7, false) // returns false (exclusive)
 */
export function isBetween(value: number, bound1: number, bound2: number, inclusive: boolean = true): boolean {
  const min = Math.min(bound1, bound2);
  const max = Math.max(bound1, bound2);
  
  if (inclusive) {
    return value >= min && value <= max;
  } else {
    return value > min && value < max;
  }
}

/**
 * Validates that a number has a specific number of decimal places
 * @param value - Number to check
 * @param decimalPlaces - Expected number of decimal places
 * @returns True if number has exact decimal places, false otherwise
 * @example hasDecimalPlaces(3.14, 2) // returns true
 * @example hasDecimalPlaces(3.1, 2) // returns false
 * @example hasDecimalPlaces(3, 0) // returns true
 */
export function hasDecimalPlaces(value: number, decimalPlaces: number): boolean {
  const str = value.toString();
  const decimalIndex = str.indexOf('.');
  
  if (decimalPlaces === 0) {
    return decimalIndex === -1;
  }
  
  if (decimalIndex === -1) {
    return false;
  }
  
  return str.length - decimalIndex - 1 === decimalPlaces;
}
