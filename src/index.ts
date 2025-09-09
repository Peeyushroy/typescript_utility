/**
 * TypeScript Utility Functions Library
 * 
 * A comprehensive collection of utility functions organized by category.
 * Perfect for testing AI agents and general development use.
 */

// Math utilities
export * from './math';

// String utilities  
export * from './string';

// Array utilities
export * from './array';

// Object utilities (with renamed exports to avoid conflicts)
export * from './object/manipulation';
export { isEmptyObject, hasProperty, hasNestedProperty, isEqual, isPlainObject, validateSchema, matches, size } from './object/validation';
export { toPairs, fromPairs, flattenObject, unflatten, transformKeys, transformValues, sortKeys, groupEntries, filterEntries, compact, defaults } from './object/transformation';

// Date utilities (only include implemented files)
export * from './date/formatting';

// Validation utilities (with explicit exports to avoid conflicts)
export * from './validation/types';
export { 
  isEmail as isValidEmail, 
  isUrl as isValidUrl, 
  isIPv4, 
  isIPv6, 
  isMACAddress, 
  isUUID, 
  isCreditCard, 
  isPhoneNumber as isValidPhoneNumber, 
  isPostalCode, 
  isHexColor as isValidHexColor, 
  isISBN, 
  isJSON, 
  isBase64 
} from './validation/formats';
export { 
  isPositiveNumber,
  isNegativeNumber,
  isEvenNumber,
  isOddNumber,
  isInRange,
  isInRangeExclusive,
  isNonNegative,
  isNonPositive,
  isMultipleOf,
  isLengthInRange,
  isArrayLengthInRange,
  isDateInRange,
  isPastDate,
  isFutureDate,
  isToday,
  isApproximatelyEqual,
  isSafeInteger,
  isBetween,
  hasDecimalPlaces
} from './validation/ranges';

// Conversion utilities (only include implemented files)
export * from './conversion/units';

// Async utilities (already handles conflicts internally)
export * from './async';

// Random utilities (only include implemented files)
export * from './random/generators';

// Algorithm utilities (only include implemented files)
export * from './algorithms/sorting';
