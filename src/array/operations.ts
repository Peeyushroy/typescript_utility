/**
 * Array operation utilities
 */

/**
 * Calculates the sum of all numbers in an array
 * @param numbers - Array of numbers
 * @returns Sum of all numbers
 * @example sum([1, 2, 3, 4]) // returns 10
 * @example sum([]) // returns 0
 * @example sum([-1, 1]) // returns 0
 */
export function sum(numbers: number[]): number {
  return numbers.reduce((acc, curr) => acc + curr, 0);
}

/**
 * Calculates the average of all numbers in an array
 * @param numbers - Array of numbers
 * @returns Average of all numbers
 * @throws Error for empty array
 * @example average([1, 2, 3, 4]) // returns 2.5
 * @example average([10]) // returns 10
 * @example average([]) // throws Error
 */
export function average(numbers: number[]): number {
  if (numbers.length === 0) {
    throw new Error('Cannot calculate average of empty array');
  }
  return sum(numbers) / numbers.length;
}

/**
 * Finds the maximum value in an array
 * @param numbers - Array of numbers
 * @returns Maximum value
 * @throws Error for empty array
 * @example max([1, 5, 3, 9, 2]) // returns 9
 * @example max([-1, -5, -2]) // returns -1
 */
export function max(numbers: number[]): number {
  if (numbers.length === 0) {
    throw new Error('Cannot find max of empty array');
  }
  return Math.max(...numbers);
}

/**
 * Finds the minimum value in an array
 * @param numbers - Array of numbers
 * @returns Minimum value
 * @throws Error for empty array
 * @example min([1, 5, 3, 9, 2]) // returns 1
 * @example min([-1, -5, -2]) // returns -5
 */
export function min(numbers: number[]): number {
  if (numbers.length === 0) {
    throw new Error('Cannot find min of empty array');
  }
  return Math.min(...numbers);
}

/**
 * Returns unique elements from an array
 * @param array - Array to get unique elements from
 * @returns Array with unique elements
 * @example unique([1, 2, 2, 3, 3, 3]) // returns [1, 2, 3]
 * @example unique(['a', 'b', 'a']) // returns ['a', 'b']
 */
export function unique<T>(array: T[]): T[] {
  return [...new Set(array)];
}

/**
 * Flattens a nested array by one level
 * @param array - Array to flatten
 * @returns Flattened array
 * @example flatten([[1, 2], [3, 4], [5]]) // returns [1, 2, 3, 4, 5]
 * @example flatten([1, [2, 3], 4]) // returns [1, 2, 3, 4]
 */
export function flatten<T>(array: (T | T[])[]): T[] {
  return array.flat() as T[];
}

/**
 * Deeply flattens a nested array
 * @param array - Array to deeply flatten
 * @returns Deeply flattened array
 * @example deepFlatten([1, [2, [3, 4]], 5]) // returns [1, 2, 3, 4, 5]
 */
export function deepFlatten(array: any[]): any[] {
  return array.flat(Infinity);
}

/**
 * Splits array into chunks of specified size
 * @param array - Array to chunk
 * @param size - Size of each chunk
 * @returns Array of chunks
 * @throws Error for invalid size
 * @example chunk([1, 2, 3, 4, 5], 2) // returns [[1, 2], [3, 4], [5]]
 * @example chunk(['a', 'b', 'c'], 1) // returns [['a'], ['b'], ['c']]
 */
export function chunk<T>(array: T[], size: number): T[][] {
  if (size <= 0) {
    throw new Error('Chunk size must be greater than 0');
  }
  
  const chunks: T[][] = [];
  for (let i = 0; i < array.length; i += size) {
    chunks.push(array.slice(i, i + size));
  }
  return chunks;
}

/**
 * Shuffles array elements randomly
 * @param array - Array to shuffle
 * @returns New shuffled array
 * @example shuffle([1, 2, 3, 4]) // returns randomly shuffled array like [3, 1, 4, 2]
 */
export function shuffle<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

/**
 * Returns intersection of two arrays
 * @param array1 - First array
 * @param array2 - Second array
 * @returns Array of common elements
 * @example intersection([1, 2, 3], [2, 3, 4]) // returns [2, 3]
 * @example intersection(['a', 'b'], ['b', 'c']) // returns ['b']
 */
export function intersection<T>(array1: T[], array2: T[]): T[] {
  const set2 = new Set(array2);
  return array1.filter(item => set2.has(item));
}

/**
 * Returns difference between two arrays (elements in first but not in second)
 * @param array1 - First array
 * @param array2 - Second array
 * @returns Array of different elements
 * @example difference([1, 2, 3], [2, 3, 4]) // returns [1]
 * @example difference(['a', 'b', 'c'], ['b']) // returns ['a', 'c']
 */
export function difference<T>(array1: T[], array2: T[]): T[] {
  const set2 = new Set(array2);
  return array1.filter(item => !set2.has(item));
}
