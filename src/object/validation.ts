/**
 * Object validation utilities
 */

/**
 * Checks if an object is empty (has no own properties)
 * @param obj - Object to check
 * @returns True if object is empty, false otherwise
 * @example isEmptyObject({}) // returns true
 * @example isEmptyObject({a: 1}) // returns false
 * @example isEmptyObject(null) // returns true
 */
export function isEmptyObject(obj: any): boolean {
  if (obj == null) return true;
  if (Array.isArray(obj)) return obj.length === 0;
  if (typeof obj === 'object') return Object.keys(obj).length === 0;
  return false;
}

/**
 * Checks if an object has a specific property
 * @param obj - Object to check
 * @param property - Property name to look for
 * @returns True if property exists, false otherwise
 * @example hasProperty({a: 1, b: 2}, 'a') // returns true
 * @example hasProperty({a: 1, b: 2}, 'c') // returns false
 */
export function hasProperty(obj: any, property: string): boolean {
  return obj != null && Object.prototype.hasOwnProperty.call(obj, property);
}

/**
 * Checks if an object has a nested property using a path
 * @param obj - Object to check
 * @param path - Property path (e.g., 'a.b.c' or ['a', 'b', 'c'])
 * @returns True if nested property exists, false otherwise
 * @example hasNestedProperty({a: {b: {c: 1}}}, 'a.b.c') // returns true
 * @example hasNestedProperty({a: {b: {c: 1}}}, 'a.b.x') // returns false
 */
export function hasNestedProperty(obj: any, path: string | string[]): boolean {
  const keys = Array.isArray(path) ? path : path.split('.');
  let current = obj;

  for (const key of keys) {
    if (current == null || !hasProperty(current, key)) {
      return false;
    }
    current = current[key];
  }

  return true;
}

/**
 * Performs deep equality comparison between two values
 * @param a - First value
 * @param b - Second value
 * @returns True if values are deeply equal, false otherwise
 * @example isEqual({a: 1, b: 2}, {a: 1, b: 2}) // returns true
 * @example isEqual({a: 1, b: 2}, {a: 1, b: 3}) // returns false
 * @example isEqual([1, 2, 3], [1, 2, 3]) // returns true
 */
export function isEqual(a: any, b: any): boolean {
  if (a === b) return true;

  if (a == null || b == null) return a === b;

  if (typeof a !== typeof b) return false;

  if (a instanceof Date && b instanceof Date) {
    return a.getTime() === b.getTime();
  }

  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) {
      if (!isEqual(a[i], b[i])) return false;
    }
    return true;
  }

  if (typeof a === 'object' && typeof b === 'object') {
    const keysA = Object.keys(a);
    const keysB = Object.keys(b);

    if (keysA.length !== keysB.length) return false;

    for (const key of keysA) {
      if (!hasProperty(b, key)) return false;
      if (!isEqual(a[key], b[key])) return false;
    }

    return true;
  }

  return false;
}

/**
 * Checks if a value is a plain object (not an array, date, etc.)
 * @param value - Value to check
 * @returns True if value is a plain object, false otherwise
 * @example isPlainObject({}) // returns true
 * @example isPlainObject([]) // returns false
 * @example isPlainObject(new Date()) // returns false
 */
export function isPlainObject(value: any): boolean {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  if (Object.getPrototypeOf(value) === null) {
    return true;
  }

  let proto = value;
  while (Object.getPrototypeOf(proto) !== null) {
    proto = Object.getPrototypeOf(proto);
  }

  return Object.getPrototypeOf(value) === proto;
}

/**
 * Validates an object against a schema
 * @param obj - Object to validate
 * @param schema - Schema definition
 * @returns Validation result with errors if any
 * @example validateSchema({name: 'John', age: 25}, {name: 'string', age: 'number'}) // returns {isValid: true, errors: []}
 */
export function validateSchema(
  obj: any, 
  schema: Record<string, string | { type: string; required?: boolean; validator?: (value: any) => boolean }>
): { isValid: boolean; errors: string[] } {
  const errors: string[] = [];

  for (const [key, schemaValue] of Object.entries(schema)) {
    const hasKey = hasProperty(obj, key);
    const value = obj[key];

    if (typeof schemaValue === 'string') {
      // Simple type validation
      if (!hasKey) {
        errors.push(`Missing required property: ${key}`);
        continue;
      }

      if (!validateType(value, schemaValue)) {
        errors.push(`Property ${key} must be of type ${schemaValue}, got ${typeof value}`);
      }
    } else {
      // Complex validation
      const { type, required = true, validator } = schemaValue;

      if (required && !hasKey) {
        errors.push(`Missing required property: ${key}`);
        continue;
      }

      if (hasKey) {
        if (!validateType(value, type)) {
          errors.push(`Property ${key} must be of type ${type}, got ${typeof value}`);
        } else if (validator && !validator(value)) {
          errors.push(`Property ${key} failed custom validation`);
        }
      }
    }
  }

  return {
    isValid: errors.length === 0,
    errors
  };
}

/**
 * Checks if an object matches a pattern (partial matching)
 * @param obj - Object to check
 * @param pattern - Pattern to match against
 * @returns True if object matches pattern, false otherwise
 * @example matches({a: 1, b: 2, c: 3}, {a: 1, c: 3}) // returns true
 * @example matches({a: 1, b: 2}, {a: 1, c: 3}) // returns false
 */
export function matches(obj: any, pattern: any): boolean {
  for (const key in pattern) {
    if (pattern.hasOwnProperty(key)) {
      if (!hasProperty(obj, key) || !isEqual(obj[key], pattern[key])) {
        return false;
      }
    }
  }
  return true;
}

/**
 * Gets the size of an object (number of own properties)
 * @param obj - Object to get size of
 * @returns Number of own properties
 * @example size({a: 1, b: 2, c: 3}) // returns 3
 * @example size({}) // returns 0
 * @example size([1, 2, 3]) // returns 3
 */
export function size(obj: any): number {
  if (obj == null) return 0;
  if (Array.isArray(obj) || typeof obj === 'string') return obj.length;
  if (typeof obj === 'object') return Object.keys(obj).length;
  return 0;
}

// Helper function for type validation
function validateType(value: any, type: string): boolean {
  switch (type) {
    case 'string':
      return typeof value === 'string';
    case 'number':
      return typeof value === 'number' && !isNaN(value);
    case 'boolean':
      return typeof value === 'boolean';
    case 'object':
      return typeof value === 'object' && value !== null && !Array.isArray(value);
    case 'array':
      return Array.isArray(value);
    case 'function':
      return typeof value === 'function';
    case 'date':
      return value instanceof Date;
    default:
      return true;
  }
}
