/**
 * Sorting algorithm implementations
 */

/**
 * Bubble sort implementation
 * @param arr - Array to sort
 * @param compareFn - Optional comparison function
 * @returns Sorted array
 * @example bubbleSort([3, 1, 4, 1, 5]) // returns [1, 1, 3, 4, 5]
 */
export function bubbleSort<T>(
  arr: T[],
  compareFn: (a: T, b: T) => number = (a, b) => a < b ? -1 : a > b ? 1 : 0
): T[] {
  const result = [...arr];
  const n = result.length;

  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (compareFn(result[j], result[j + 1]) > 0) {
        [result[j], result[j + 1]] = [result[j + 1], result[j]];
      }
    }
  }

  return result;
}

/**
 * Selection sort implementation
 * @param arr - Array to sort
 * @param compareFn - Optional comparison function
 * @returns Sorted array
 * @example selectionSort([3, 1, 4, 1, 5]) // returns [1, 1, 3, 4, 5]
 */
export function selectionSort<T>(
  arr: T[],
  compareFn: (a: T, b: T) => number = (a, b) => a < b ? -1 : a > b ? 1 : 0
): T[] {
  const result = [...arr];
  const n = result.length;

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      if (compareFn(result[j], result[minIdx]) < 0) {
        minIdx = j;
      }
    }
    [result[i], result[minIdx]] = [result[minIdx], result[i]];
  }

  return result;
}

/**
 * Insertion sort implementation
 * @param arr - Array to sort
 * @param compareFn - Optional comparison function
 * @returns Sorted array
 * @example insertionSort([3, 1, 4, 1, 5]) // returns [1, 1, 3, 4, 5]
 */
export function insertionSort<T>(
  arr: T[],
  compareFn: (a: T, b: T) => number = (a, b) => a < b ? -1 : a > b ? 1 : 0
): T[] {
  const result = [...arr];

  for (let i = 1; i < result.length; i++) {
    const key = result[i];
    let j = i - 1;

    while (j >= 0 && compareFn(result[j], key) > 0) {
      result[j + 1] = result[j];
      j--;
    }
    result[j + 1] = key;
  }

  return result;
}

/**
 * Quick sort implementation
 * @param arr - Array to sort
 * @param compareFn - Optional comparison function
 * @returns Sorted array
 * @example quickSort([3, 1, 4, 1, 5]) // returns [1, 1, 3, 4, 5]
 */
export function quickSort<T>(
  arr: T[],
  compareFn: (a: T, b: T) => number = (a, b) => a < b ? -1 : a > b ? 1 : 0
): T[] {
  const result = [...arr];
  
  function quickSortHelper(low: number, high: number): void {
    if (low < high) {
      const pi = partition(low, high);
      quickSortHelper(low, pi - 1);
      quickSortHelper(pi + 1, high);
    }
  }

  function partition(low: number, high: number): number {
    const pivot = result[high];
    let i = low - 1;

    for (let j = low; j < high; j++) {
      if (compareFn(result[j], pivot) <= 0) {
        i++;
        [result[i], result[j]] = [result[j], result[i]];
      }
    }
    [result[i + 1], result[high]] = [result[high], result[i + 1]];
    return i + 1;
  }

  quickSortHelper(0, result.length - 1);
  return result;
}

/**
 * Merge sort implementation
 * @param arr - Array to sort
 * @param compareFn - Optional comparison function
 * @returns Sorted array
 * @example mergeSort([3, 1, 4, 1, 5]) // returns [1, 1, 3, 4, 5]
 */
export function mergeSort<T>(
  arr: T[],
  compareFn: (a: T, b: T) => number = (a, b) => a < b ? -1 : a > b ? 1 : 0
): T[] {
  if (arr.length <= 1) {
    return [...arr];
  }

  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid), compareFn);
  const right = mergeSort(arr.slice(mid), compareFn);

  return merge(left, right, compareFn);
}

/**
 * Merge two sorted arrays
 * @param left - First sorted array
 * @param right - Second sorted array
 * @param compareFn - Comparison function
 * @returns Merged sorted array
 */
function merge<T>(
  left: T[],
  right: T[],
  compareFn: (a: T, b: T) => number
): T[] {
  const result: T[] = [];
  let i = 0, j = 0;

  while (i < left.length && j < right.length) {
    if (compareFn(left[i], right[j]) <= 0) {
      result.push(left[i]);
      i++;
    } else {
      result.push(right[j]);
      j++;
    }
  }

  return result.concat(left.slice(i)).concat(right.slice(j));
}

/**
 * Heap sort implementation
 * @param arr - Array to sort
 * @param compareFn - Optional comparison function
 * @returns Sorted array
 * @example heapSort([3, 1, 4, 1, 5]) // returns [1, 1, 3, 4, 5]
 */
export function heapSort<T>(
  arr: T[],
  compareFn: (a: T, b: T) => number = (a, b) => a < b ? -1 : a > b ? 1 : 0
): T[] {
  const result = [...arr];
  const n = result.length;

  // Build max heap
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    heapify(result, n, i, compareFn);
  }

  // Extract elements from heap one by one
  for (let i = n - 1; i > 0; i--) {
    [result[0], result[i]] = [result[i], result[0]];
    heapify(result, i, 0, compareFn);
  }

  return result;
}

/**
 * Heapify a subtree rooted with node i
 */
function heapify<T>(
  arr: T[],
  n: number,
  i: number,
  compareFn: (a: T, b: T) => number
): void {
  let largest = i;
  const left = 2 * i + 1;
  const right = 2 * i + 2;

  if (left < n && compareFn(arr[left], arr[largest]) > 0) {
    largest = left;
  }

  if (right < n && compareFn(arr[right], arr[largest]) > 0) {
    largest = right;
  }

  if (largest !== i) {
    [arr[i], arr[largest]] = [arr[largest], arr[i]];
    heapify(arr, n, largest, compareFn);
  }
}

/**
 * Counting sort implementation (for integers)
 * @param arr - Array of integers to sort
 * @param maxValue - Maximum value in array (optional, will be calculated if not provided)
 * @returns Sorted array
 * @example countingSort([4, 2, 2, 8, 3, 3, 1]) // returns [1, 2, 2, 3, 3, 4, 8]
 */
export function countingSort(arr: number[], maxValue?: number): number[] {
  if (arr.length === 0) return [];

  const max = maxValue ?? Math.max(...arr);
  const min = Math.min(...arr);
  const range = max - min + 1;
  const count = new Array(range).fill(0);
  const result = new Array(arr.length);

  // Count occurrences
  for (const num of arr) {
    count[num - min]++;
  }

  // Calculate cumulative counts
  for (let i = 1; i < count.length; i++) {
    count[i] += count[i - 1];
  }

  // Build result array
  for (let i = arr.length - 1; i >= 0; i--) {
    result[count[arr[i] - min] - 1] = arr[i];
    count[arr[i] - min]--;
  }

  return result;
}

/**
 * Radix sort implementation (for non-negative integers)
 * @param arr - Array of non-negative integers to sort
 * @returns Sorted array
 * @example radixSort([170, 45, 75, 90, 2, 802, 24, 66]) // returns [2, 24, 45, 66, 75, 90, 170, 802]
 */
export function radixSort(arr: number[]): number[] {
  if (arr.length === 0) return [];

  const max = Math.max(...arr);
  const result = [...arr];

  for (let exp = 1; Math.floor(max / exp) > 0; exp *= 10) {
    countingSortByDigit(result, exp);
  }

  return result;
}

/**
 * Counting sort by a specific digit (helper for radix sort)
 */
function countingSortByDigit(arr: number[], exp: number): void {
  const n = arr.length;
  const result = new Array(n);
  const count = new Array(10).fill(0);

  // Count occurrences of each digit
  for (let i = 0; i < n; i++) {
    count[Math.floor(arr[i] / exp) % 10]++;
  }

  // Calculate cumulative counts
  for (let i = 1; i < 10; i++) {
    count[i] += count[i - 1];
  }

  // Build result array
  for (let i = n - 1; i >= 0; i--) {
    const digit = Math.floor(arr[i] / exp) % 10;
    result[count[digit] - 1] = arr[i];
    count[digit]--;
  }

  // Copy result back to original array
  for (let i = 0; i < n; i++) {
    arr[i] = result[i];
  }
}

/**
 * Checks if an array is sorted
 * @param arr - Array to check
 * @param compareFn - Optional comparison function
 * @returns True if array is sorted, false otherwise
 * @example isSorted([1, 2, 3, 4, 5]) // returns true
 * @example isSorted([1, 3, 2, 4, 5]) // returns false
 */
export function isSorted<T>(
  arr: T[],
  compareFn: (a: T, b: T) => number = (a, b) => a < b ? -1 : a > b ? 1 : 0
): boolean {
  for (let i = 1; i < arr.length; i++) {
    if (compareFn(arr[i - 1], arr[i]) > 0) {
      return false;
    }
  }
  return true;
}
