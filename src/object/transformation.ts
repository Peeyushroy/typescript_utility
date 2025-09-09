/**
 * Object transformation utilities
 */

/**
 * Converts an object to an array of key-value pairs
 * @param obj - Object to convert
 * @returns Array of [key, value] pairs
 * @example toPairs({a: 1, b: 2}) // returns [['a', 1], ['b', 2]]
 */
export function toPairs<T>(obj: Record<string, T>): [string, T][] {
  return Object.entries(obj);
}

/**
 * Converts an array of key-value pairs to an object
 * @param pairs - Array of [key, value] pairs
 * @returns Object created from pairs
 * @example fromPairs([['a', 1], ['b', 2]]) // returns {a: 1, b: 2}
 */
export function fromPairs<T>(pairs: [string, T][]): Record<string, T> {
  const result: Record<string, T> = {};
  for (const [key, value] of pairs) {
    result[key] = value;
  }
  return result;
}

/**
 * Flattens a nested object into a single level with dot notation keys
 * @param obj - Object to flatten
 * @param prefix - Prefix for keys
 * @returns Flattened object
 * @example flattenObject({a: {b: {c: 1}, d: 2}}) // returns {'a.b.c': 1, 'a.d': 2}
 */
export function flattenObject(obj: any, prefix: string = ''): Record<string, any> {
  const result: Record<string, any> = {};

  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      const newKey = prefix ? `${prefix}.${key}` : key;
      const value = obj[key];

      if (value !== null && typeof value === 'object' && !Array.isArray(value) && !(value instanceof Date)) {
        Object.assign(result, flattenObject(value, newKey));
      } else {
        result[newKey] = value;
      }
    }
  }

  return result;
}

/**
 * Unflattens a flattened object back to nested structure
 * @param obj - Flattened object to unflatten
 * @returns Nested object
 * @example unflatten({'a.b.c': 1, 'a.d': 2}) // returns {a: {b: {c: 1}, d: 2}}
 */
export function unflatten(obj: Record<string, any>): any {
  const result: any = {};

  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      const keys = key.split('.');
      let current = result;

      for (let i = 0; i < keys.length - 1; i++) {
        const k = keys[i];
        if (!(k in current)) {
          current[k] = {};
        }
        current = current[k];
      }

      current[keys[keys.length - 1]] = obj[key];
    }
  }

  return result;
}

/**
 * Transforms object keys using a transformer function
 * @param obj - Object to transform
 * @param transformer - Function to transform keys
 * @returns Object with transformed keys
 * @example transformKeys({firstName: 'John'}, key => key.toUpperCase()) // returns {FIRSTNAME: 'John'}
 */
export function transformKeys<T>(
  obj: Record<string, T>, 
  transformer: (key: string, value: T) => string
): Record<string, T> {
  const result: Record<string, T> = {};
  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      const newKey = transformer(key, obj[key]);
      result[newKey] = obj[key];
    }
  }
  return result;
}

/**
 * Transforms object values using a transformer function
 * @param obj - Object to transform
 * @param transformer - Function to transform values
 * @returns Object with transformed values
 * @example transformValues({a: 1, b: 2}, value => value * 2) // returns {a: 2, b: 4}
 */
export function transformValues<T, U>(
  obj: Record<string, T>, 
  transformer: (value: T, key: string) => U
): Record<string, U> {
  const result: Record<string, U> = {};
  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      result[key] = transformer(obj[key], key);
    }
  }
  return result;
}

/**
 * Sorts object keys and returns a new object
 * @param obj - Object to sort
 * @param compareFn - Optional comparison function for sorting
 * @returns Object with sorted keys
 * @example sortKeys({c: 3, a: 1, b: 2}) // returns {a: 1, b: 2, c: 3}
 */
export function sortKeys<T>(
  obj: Record<string, T>, 
  compareFn?: (a: string, b: string) => number
): Record<string, T> {
  const sortedKeys = Object.keys(obj).sort(compareFn);
  const result: Record<string, T> = {};
  
  for (const key of sortedKeys) {
    result[key] = obj[key];
  }
  
  return result;
}

/**
 * Groups object entries by a grouping function
 * @param obj - Object to group
 * @param groupFn - Function to determine grouping
 * @returns Object with grouped entries
 * @example groupEntries({a: 1, b: 2, c: 3}, ([k, v]) => v % 2 === 0 ? 'even' : 'odd') 
 * // returns {odd: {a: 1, c: 3}, even: {b: 2}}
 */
export function groupEntries<T>(
  obj: Record<string, T>, 
  groupFn: (entry: [string, T]) => string
): Record<string, Record<string, T>> {
  const result: Record<string, Record<string, T>> = {};
  
  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      const entry: [string, T] = [key, obj[key]];
      const group = groupFn(entry);
      
      if (!result[group]) {
        result[group] = {};
      }
      
      result[group][key] = obj[key];
    }
  }
  
  return result;
}

/**
 * Filters object entries based on a predicate
 * @param obj - Object to filter
 * @param predicate - Function to test each entry
 * @returns Filtered object
 * @example filterEntries({a: 1, b: 2, c: 3}, ([k, v]) => v > 1) // returns {b: 2, c: 3}
 */
export function filterEntries<T>(
  obj: Record<string, T>, 
  predicate: (entry: [string, T]) => boolean
): Record<string, T> {
  const result: Record<string, T> = {};
  
  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      const entry: [string, T] = [key, obj[key]];
      if (predicate(entry)) {
        result[key] = obj[key];
      }
    }
  }
  
  return result;
}

/**
 * Compacts an object by removing null and undefined values
 * @param obj - Object to compact
 * @returns Compacted object
 * @example compact({a: 1, b: null, c: undefined, d: 2}) // returns {a: 1, d: 2}
 */
export function compact<T>(obj: Record<string, T | null | undefined>): Record<string, T> {
  const result: Record<string, T> = {};
  
  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      const value = obj[key];
      if (value !== null && value !== undefined) {
        result[key] = value;
      }
    }
  }
  
  return result;
}

/**
 * Defaults an object with default values for missing properties
 * @param obj - Object to default
 * @param defaults - Default values
 * @returns Object with defaults applied
 * @example defaults({a: 1}, {a: 0, b: 2}) // returns {a: 1, b: 2}
 */
export function defaults<T>(obj: Partial<T>, defaults: T): T {
  const result = { ...defaults };
  
  for (const key in obj) {
    if (obj.hasOwnProperty(key) && obj[key] !== undefined) {
      result[key] = obj[key]!;
    }
  }
  
  return result;
}
