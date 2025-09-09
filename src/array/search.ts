/**
 * Array search and filtering utilities
 */

/**
 * Finds the first element that matches the predicate
 * @param array - Array to search
 * @param predicate - Function to test each element
 * @returns First matching element or undefined
 * @example findFirst([1, 2, 3, 4], x => x > 2) // returns 3
 * @example findFirst(['a', 'b', 'c'], x => x === 'z') // returns undefined
 */
export function findFirst<T>(array: T[], predicate: (item: T) => boolean): T | undefined {
  return array.find(predicate);
}

/**
 * Finds the last element that matches the predicate
 * @param array - Array to search
 * @param predicate - Function to test each element
 * @returns Last matching element or undefined
 * @example findLast([1, 2, 3, 4], x => x > 2) // returns 4
 * @example findLast(['a', 'b', 'c'], x => x === 'z') // returns undefined
 */
export function findLast<T>(array: T[], predicate: (item: T) => boolean): T | undefined {
  for (let i = array.length - 1; i >= 0; i--) {
    if (predicate(array[i])) {
      return array[i];
    }
  }
  return undefined;
}

/**
 * Finds the index of the first element that matches the predicate
 * @param array - Array to search
 * @param predicate - Function to test each element
 * @returns Index of first matching element or -1
 * @example findIndex([1, 2, 3, 4], x => x > 2) // returns 2
 * @example findIndex(['a', 'b', 'c'], x => x === 'z') // returns -1
 */
export function findIndex<T>(array: T[], predicate: (item: T) => boolean): number {
  return array.findIndex(predicate);
}

/**
 * Finds the index of the last element that matches the predicate
 * @param array - Array to search
 * @param predicate - Function to test each element
 * @returns Index of last matching element or -1
 * @example findLastIndex([1, 2, 3, 4], x => x > 2) // returns 3
 */
export function findLastIndex<T>(array: T[], predicate: (item: T) => boolean): number {
  for (let i = array.length - 1; i >= 0; i--) {
    if (predicate(array[i])) {
      return i;
    }
  }
  return -1;
}

/**
 * Counts elements that match the predicate
 * @param array - Array to search
 * @param predicate - Function to test each element
 * @returns Count of matching elements
 * @example count([1, 2, 3, 4], x => x > 2) // returns 2
 * @example count(['a', 'b', 'c'], x => x === 'a') // returns 1
 */
export function count<T>(array: T[], predicate: (item: T) => boolean): number {
  return array.filter(predicate).length;
}

/**
 * Checks if all elements match the predicate
 * @param array - Array to test
 * @param predicate - Function to test each element
 * @returns True if all elements match, false otherwise
 * @example every([2, 4, 6], x => x % 2 === 0) // returns true
 * @example every([1, 2, 3], x => x > 0) // returns true
 * @example every([1, 2, 3], x => x > 2) // returns false
 */
export function every<T>(array: T[], predicate: (item: T) => boolean): boolean {
  return array.every(predicate);
}

/**
 * Checks if any element matches the predicate
 * @param array - Array to test
 * @param predicate - Function to test each element
 * @returns True if any element matches, false otherwise
 * @example some([1, 2, 3], x => x > 2) // returns true
 * @example some([1, 2, 3], x => x > 5) // returns false
 */
export function some<T>(array: T[], predicate: (item: T) => boolean): boolean {
  return array.some(predicate);
}

/**
 * Partitions array into two arrays based on predicate
 * @param array - Array to partition
 * @param predicate - Function to test each element
 * @returns Tuple of [matching, non-matching] arrays
 * @example partition([1, 2, 3, 4], x => x % 2 === 0) // returns [[2, 4], [1, 3]]
 */
export function partition<T>(array: T[], predicate: (item: T) => boolean): [T[], T[]] {
  const matching: T[] = [];
  const nonMatching: T[] = [];
  
  for (const item of array) {
    if (predicate(item)) {
      matching.push(item);
    } else {
      nonMatching.push(item);
    }
  }
  
  return [matching, nonMatching];
}

/**
 * Groups array elements by a key function
 * @param array - Array to group
 * @param keyFn - Function to generate grouping key
 * @returns Object with grouped elements
 * @example groupBy(['apple', 'banana', 'apricot'], word => word[0]) // returns { a: ['apple', 'apricot'], b: ['banana'] }
 */
export function groupBy<T, K extends string | number | symbol>(
  array: T[], 
  keyFn: (item: T) => K
): Record<K, T[]> {
  const groups = {} as Record<K, T[]>;
  
  for (const item of array) {
    const key = keyFn(item);
    if (!groups[key]) {
      groups[key] = [];
    }
    groups[key].push(item);
  }
  
  return groups;
}

/**
 * Performs binary search on a sorted array
 * @param array - Sorted array to search
 * @param target - Value to search for
 * @param compareFn - Optional comparison function
 * @returns Index of target or -1 if not found
 * @example binarySearch([1, 3, 5, 7, 9], 5) // returns 2
 * @example binarySearch([1, 3, 5, 7, 9], 4) // returns -1
 */
export function binarySearch<T>(
  array: T[], 
  target: T, 
  compareFn: (a: T, b: T) => number = (a, b) => a < b ? -1 : a > b ? 1 : 0
): number {
  let left = 0;
  let right = array.length - 1;
  
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    const comparison = compareFn(array[mid], target);
    
    if (comparison === 0) {
      return mid;
    } else if (comparison < 0) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }
  
  return -1;
}
