/**
 * Object manipulation utilities
 */

/**
 * Creates a deep clone of an object
 * @param obj - Object to clone
 * @returns Deep cloned object
 * @example deepClone({a: 1, b: {c: 2}}) // returns new object with same structure
 */
export function deepClone<T>(obj: T): T {
  if (obj === null || typeof obj !== 'object') {
    return obj;
  }

  if (obj instanceof Date) {
    return new Date(obj.getTime()) as unknown as T;
  }

  if (obj instanceof Array) {
    return obj.map(item => deepClone(item)) as unknown as T;
  }

  if (typeof obj === 'object') {
    const cloned = {} as T;
    for (const key in obj) {
      if (obj.hasOwnProperty(key)) {
        cloned[key] = deepClone(obj[key]);
      }
    }
    return cloned;
  }

  return obj;
}

/**
 * Creates a shallow clone of an object
 * @param obj - Object to clone
 * @returns Shallow cloned object
 * @example shallowClone({a: 1, b: 2}) // returns new object with same properties
 */
export function shallowClone<T extends object>(obj: T): T {
  return { ...obj };
}

/**
 * Merges multiple objects together
 * @param target - Target object
 * @param sources - Source objects to merge
 * @returns Merged object
 * @example merge({a: 1}, {b: 2}, {c: 3}) // returns {a: 1, b: 2, c: 3}
 */
export function merge<T extends object>(target: T, ...sources: Partial<T>[]): T {
  return Object.assign({}, target, ...sources);
}

/**
 * Deeply merges multiple objects together
 * @param target - Target object
 * @param sources - Source objects to merge
 * @returns Deeply merged object
 * @example deepMerge({a: {x: 1}}, {a: {y: 2}}) // returns {a: {x: 1, y: 2}}
 */
export function deepMerge<T extends object>(target: T, ...sources: any[]): T {
  if (!sources.length) return target;
  const source = sources.shift();

  if (isObject(target) && isObject(source)) {
    for (const key in source) {
      if (isObject(source[key])) {
        if (!(target as any)[key]) Object.assign(target, { [key]: {} });
        deepMerge((target as any)[key], source[key]);
      } else {
        Object.assign(target, { [key]: source[key] });
      }
    }
  }

  return deepMerge(target, ...sources);
}

/**
 * Picks specified properties from an object
 * @param obj - Source object
 * @param keys - Keys to pick
 * @returns Object with only picked properties
 * @example pick({a: 1, b: 2, c: 3}, ['a', 'c']) // returns {a: 1, c: 3}
 */
export function pick<T extends object, K extends keyof T>(obj: T, keys: K[]): Pick<T, K> {
  const result = {} as Pick<T, K>;
  for (const key of keys) {
    if (key in obj) {
      result[key] = obj[key];
    }
  }
  return result;
}

/**
 * Omits specified properties from an object
 * @param obj - Source object
 * @param keys - Keys to omit
 * @returns Object without omitted properties
 * @example omit({a: 1, b: 2, c: 3}, ['b']) // returns {a: 1, c: 3}
 */
export function omit<T extends object, K extends keyof T>(obj: T, keys: K[]): Omit<T, K> {
  const result = { ...obj };
  for (const key of keys) {
    delete result[key];
  }
  return result;
}

/**
 * Gets a nested property from an object using a path
 * @param obj - Source object
 * @param path - Property path (e.g., 'a.b.c' or ['a', 'b', 'c'])
 * @param defaultValue - Default value if path not found
 * @returns Value at path or default value
 * @example getNestedProperty({a: {b: {c: 1}}}, 'a.b.c') // returns 1
 * @example getNestedProperty({a: {b: {c: 1}}}, 'a.b.x', 'default') // returns 'default'
 */
export function getNestedProperty(obj: any, path: string | string[], defaultValue?: any): any {
  const keys = Array.isArray(path) ? path : path.split('.');
  let result = obj;

  for (const key of keys) {
    if (result === null || result === undefined || !(key in result)) {
      return defaultValue;
    }
    result = result[key];
  }

  return result;
}

/**
 * Sets a nested property in an object using a path
 * @param obj - Target object
 * @param path - Property path (e.g., 'a.b.c' or ['a', 'b', 'c'])
 * @param value - Value to set
 * @returns Modified object
 * @example setNestedProperty({}, 'a.b.c', 1) // returns {a: {b: {c: 1}}}
 */
export function setNestedProperty<T extends object>(obj: T, path: string | string[], value: any): T {
  const keys = Array.isArray(path) ? path : path.split('.');
  let current = obj as any;

  for (let i = 0; i < keys.length - 1; i++) {
    const key = keys[i];
    if (!(key in current) || !isObject(current[key])) {
      current[key] = {};
    }
    current = current[key];
  }

  current[keys[keys.length - 1]] = value;
  return obj;
}

/**
 * Inverts the keys and values of an object
 * @param obj - Object to invert
 * @returns Inverted object
 * @example invert({a: 1, b: 2}) // returns {1: 'a', 2: 'b'}
 */
export function invert(obj: Record<string, string | number>): Record<string, string> {
  const result: Record<string, string> = {};
  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      result[String(obj[key])] = key;
    }
  }
  return result;
}

/**
 * Maps over object keys
 * @param obj - Object to map
 * @param mapper - Function to transform keys
 * @returns Object with transformed keys
 * @example mapKeys({a: 1, b: 2}, key => key.toUpperCase()) // returns {A: 1, B: 2}
 */
export function mapKeys<T>(obj: Record<string, T>, mapper: (key: string) => string): Record<string, T> {
  const result: Record<string, T> = {};
  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      result[mapper(key)] = obj[key];
    }
  }
  return result;
}

/**
 * Maps over object values
 * @param obj - Object to map
 * @param mapper - Function to transform values
 * @returns Object with transformed values
 * @example mapValues({a: 1, b: 2}, value => value * 2) // returns {a: 2, b: 4}
 */
export function mapValues<T, U>(obj: Record<string, T>, mapper: (value: T, key: string) => U): Record<string, U> {
  const result: Record<string, U> = {};
  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      result[key] = mapper(obj[key], key);
    }
  }
  return result;
}

// Helper function
function isObject(item: any): boolean {
  return item && typeof item === 'object' && !Array.isArray(item);
}
