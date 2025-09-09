/**
 * Promise manipulation and utility functions
 */

/**
 * Executes promises in parallel and returns all results
 * @param promises - Array of promises to execute
 * @returns Promise that resolves with array of all results
 * @example await promiseAll([fetch(url1), fetch(url2), fetch(url3)])
 */
export async function promiseAll<T>(promises: Promise<T>[]): Promise<T[]> {
  return Promise.all(promises);
}

/**
 * Executes promises in parallel and returns result of first to resolve
 * @param promises - Array of promises to race
 * @returns Promise that resolves with first result
 * @example await promiseRace([fetch(url1), fetch(url2)])
 */
export async function promiseRace<T>(promises: Promise<T>[]): Promise<T> {
  return Promise.race(promises);
}

/**
 * Executes promises in parallel, returns all results including failures
 * @param promises - Array of promises to execute
 * @returns Promise that resolves with array of settled results
 * @example await promiseAllSettled([promise1, promise2, promise3])
 */
export async function promiseAllSettled<T>(promises: Promise<T>[]): Promise<PromiseSettledResult<T>[]> {
  return Promise.allSettled(promises);
}

/**
 * Executes promises in sequence (one after another)
 * @param promiseFactories - Array of functions that return promises
 * @returns Promise that resolves with array of results
 * @example await promiseSequence([() => fetch(url1), () => fetch(url2)])
 */
export async function promiseSequence<T>(promiseFactories: (() => Promise<T>)[]): Promise<T[]> {
  const results: T[] = [];
  
  for (const factory of promiseFactories) {
    results.push(await factory());
  }
  
  return results;
}

/**
 * Executes promises with limited concurrency
 * @param promiseFactories - Array of functions that return promises
 * @param limit - Maximum number of concurrent promises
 * @returns Promise that resolves with array of results
 * @example await promiseLimit([...factories], 3) // max 3 concurrent
 */
export async function promiseLimit<T>(
  promiseFactories: (() => Promise<T>)[],
  limit: number
): Promise<T[]> {
  const results: T[] = new Array(promiseFactories.length);
  const executing: Promise<void>[] = [];

  for (let i = 0; i < promiseFactories.length; i++) {
    const promise = promiseFactories[i]().then(result => {
      results[i] = result;
    });

    executing.push(promise);

    if (executing.length >= limit) {
      await Promise.race(executing);
      executing.splice(executing.findIndex(p => p === promise), 1);
    }
  }

  await Promise.all(executing);
  return results;
}

/**
 * Creates a promise that resolves after a delay
 * @param value - Value to resolve with
 * @param delayMs - Delay in milliseconds
 * @returns Promise that resolves with value after delay
 * @example await promiseDelay("hello", 1000) // resolves with "hello" after 1s
 */
export function promiseDelay<T>(value: T, delayMs: number): Promise<T> {
  return new Promise(resolve => {
    setTimeout(() => resolve(value), delayMs);
  });
}

/**
 * Creates a promise that rejects after a delay
 * @param error - Error to reject with
 * @param delayMs - Delay in milliseconds
 * @returns Promise that rejects with error after delay
 * @example await promiseReject(new Error("failed"), 1000)
 */
export function promiseReject(error: Error, delayMs: number): Promise<never> {
  return new Promise((_, reject) => {
    setTimeout(() => reject(error), delayMs);
  });
}

/**
 * Wraps a callback-style function to return a promise
 * @param fn - Function that takes a callback as last parameter
 * @returns Function that returns a promise
 * @example const readFileAsync = promisify(fs.readFile)
 */
export function promisify<T extends any[], R>(
  fn: (...args: [...T, (error: any, result?: R) => void]) => void
): (...args: T) => Promise<R> {
  return (...args: T): Promise<R> => {
    return new Promise((resolve, reject) => {
      fn(...args, (error: any, result?: R) => {
        if (error) {
          reject(error);
        } else {
          resolve(result!);
        }
      });
    });
  };
}

/**
 * Converts a promise to callback style
 * @param promise - Promise to convert
 * @param callback - Callback function (error, result)
 * @example promiseToCallback(fetchData(), (err, data) => { ... })
 */
export function promiseToCallback<T>(
  promise: Promise<T>,
  callback: (error: Error | null, result?: T) => void
): void {
  promise
    .then(result => callback(null, result))
    .catch(error => callback(error));
}

/**
 * Creates a deferred promise (promise with external resolve/reject)
 * @returns Object with promise and resolve/reject functions
 * @example const { promise, resolve, reject } = createDeferred<string>()
 */
export function createDeferred<T>(): {
  promise: Promise<T>;
  resolve: (value: T | PromiseLike<T>) => void;
  reject: (reason?: any) => void;
} {
  let resolve!: (value: T | PromiseLike<T>) => void;
  let reject!: (reason?: any) => void;

  const promise = new Promise<T>((res, rej) => {
    resolve = res;
    reject = rej;
  });

  return { promise, resolve, reject };
}

/**
 * Retries a promise-returning function until it succeeds or max attempts reached
 * @param fn - Function that returns a promise
 * @param maxAttempts - Maximum number of attempts
 * @param delay - Delay between attempts (optional)
 * @returns Promise that resolves with successful result
 * @example await retry(() => apiCall(), 3, 1000)
 */
export async function retry<T>(
  fn: () => Promise<T>,
  maxAttempts: number,
  delay?: number
): Promise<T> {
  let lastError: Error;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
      
      if (attempt === maxAttempts) {
        throw lastError;
      }
      
      if (delay) {
        await new Promise(resolve => setTimeout(resolve, delay));
      }
    }
  }

  throw lastError!;
}

/**
 * Maps over an array with async function, maintaining order
 * @param array - Array to map over
 * @param mapper - Async function to apply to each element
 * @returns Promise that resolves with mapped array
 * @example await promiseMap([1, 2, 3], async x => x * 2)
 */
export async function promiseMap<T, R>(
  array: T[],
  mapper: (item: T, index: number) => Promise<R>
): Promise<R[]> {
  return Promise.all(array.map(mapper));
}

/**
 * Filters an array with async predicate function
 * @param array - Array to filter
 * @param predicate - Async function to test each element
 * @returns Promise that resolves with filtered array
 * @example await promiseFilter([1, 2, 3], async x => x > 1)
 */
export async function promiseFilter<T>(
  array: T[],
  predicate: (item: T, index: number) => Promise<boolean>
): Promise<T[]> {
  const results = await Promise.all(array.map(predicate));
  return array.filter((_, index) => results[index]);
}

/**
 * Reduces an array with async reducer function
 * @param array - Array to reduce
 * @param reducer - Async reducer function
 * @param initialValue - Initial value for reduction
 * @returns Promise that resolves with reduced value
 * @example await promiseReduce([1, 2, 3], async (acc, x) => acc + x, 0)
 */
export async function promiseReduce<T, R>(
  array: T[],
  reducer: (accumulator: R, currentValue: T, currentIndex: number) => Promise<R>,
  initialValue: R
): Promise<R> {
  let accumulator = initialValue;
  
  for (let i = 0; i < array.length; i++) {
    accumulator = await reducer(accumulator, array[i], i);
  }
  
  return accumulator;
}

/**
 * Creates a memoized version of an async function
 * @param fn - Async function to memoize
 * @param keyFn - Function to generate cache key (optional)
 * @returns Memoized async function
 * @example const memoizedFetch = memoizeAsync(fetchUser)
 */
export function memoizeAsync<T extends any[], R>(
  fn: (...args: T) => Promise<R>,
  keyFn: (...args: T) => string = (...args) => JSON.stringify(args)
): (...args: T) => Promise<R> {
  const cache = new Map<string, Promise<R>>();

  return (...args: T): Promise<R> => {
    const key = keyFn(...args);
    
    if (cache.has(key)) {
      return cache.get(key)!;
    }

    const promise = fn(...args);
    cache.set(key, promise);

    // Remove from cache if promise rejects
    promise.catch(() => cache.delete(key));

    return promise;
  };
}
