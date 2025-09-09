/**
 * Async delay and timing utilities
 */

/**
 * Creates a delay for specified milliseconds
 * @param milliseconds - Number of milliseconds to delay
 * @returns Promise that resolves after the delay
 * @example await sleep(1000) // waits for 1 second
 * @example await sleep(500) // waits for 0.5 seconds
 */
export function sleep(milliseconds: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, milliseconds));
}

/**
 * Creates a delay that can be cancelled
 * @param milliseconds - Number of milliseconds to delay
 * @returns Object with promise and cancel function
 * @example const { promise, cancel } = cancellableDelay(1000); await promise;
 */
export function cancellableDelay(milliseconds: number): { promise: Promise<void>; cancel: () => void } {
  let timeoutId: NodeJS.Timeout;
  let cancelled = false;

  const promise = new Promise<void>((resolve, reject) => {
    timeoutId = setTimeout(() => {
      if (!cancelled) {
        resolve();
      }
    }, milliseconds);
  });

  const cancel = () => {
    cancelled = true;
    clearTimeout(timeoutId);
  };

  return { promise, cancel };
}

/**
 * Executes a function with a timeout
 * @param fn - Function to execute
 * @param timeoutMs - Timeout in milliseconds
 * @returns Promise that resolves with function result or rejects with timeout
 * @example await withTimeout(() => fetchData(), 5000) // 5 second timeout
 */
export async function withTimeout<T>(fn: () => Promise<T>, timeoutMs: number): Promise<T> {
  const timeoutPromise = new Promise<never>((_, reject) => {
    setTimeout(() => reject(new Error(`Operation timed out after ${timeoutMs}ms`)), timeoutMs);
  });

  return Promise.race([fn(), timeoutPromise]);
}

/**
 * Retries a function with exponential backoff
 * @param fn - Function to retry
 * @param maxAttempts - Maximum number of attempts
 * @param baseDelayMs - Base delay in milliseconds
 * @param maxDelayMs - Maximum delay in milliseconds
 * @returns Promise that resolves with function result or rejects after max attempts
 * @example await retryWithBackoff(() => apiCall(), 3, 1000, 10000)
 */
export async function retryWithBackoff<T>(
  fn: () => Promise<T>,
  maxAttempts: number = 3,
  baseDelayMs: number = 1000,
  maxDelayMs: number = 30000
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

      const delayMs = Math.min(baseDelayMs * Math.pow(2, attempt - 1), maxDelayMs);
      await sleep(delayMs);
    }
  }

  throw lastError!;
}

/**
 * Retries a function with fixed delay
 * @param fn - Function to retry
 * @param maxAttempts - Maximum number of attempts
 * @param delayMs - Fixed delay between attempts in milliseconds
 * @returns Promise that resolves with function result or rejects after max attempts
 * @example await retryWithFixedDelay(() => apiCall(), 3, 1000)
 */
export async function retryWithFixedDelay<T>(
  fn: () => Promise<T>,
  maxAttempts: number = 3,
  delayMs: number = 1000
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

      await sleep(delayMs);
    }
  }

  throw lastError!;
}

/**
 * Executes multiple functions in sequence with delays between them
 * @param functions - Array of functions to execute
 * @param delayMs - Delay between executions in milliseconds
 * @returns Promise that resolves with array of results
 * @example await sequence([fn1, fn2, fn3], 1000) // executes with 1s delays
 */
export async function sequence<T>(
  functions: (() => Promise<T>)[],
  delayMs: number = 0
): Promise<T[]> {
  const results: T[] = [];

  for (let i = 0; i < functions.length; i++) {
    if (i > 0 && delayMs > 0) {
      await sleep(delayMs);
    }
    results.push(await functions[i]());
  }

  return results;
}

/**
 * Creates a rate limiter that ensures minimum time between calls
 * @param fn - Function to rate limit
 * @param intervalMs - Minimum time between calls in milliseconds
 * @returns Rate limited function
 * @example const limitedFn = rateLimit(apiCall, 1000); // max 1 call per second
 */
export function rateLimit<T extends any[], R>(
  fn: (...args: T) => Promise<R>,
  intervalMs: number
): (...args: T) => Promise<R> {
  let lastCallTime = 0;

  return async (...args: T): Promise<R> => {
    const now = Date.now();
    const timeSinceLastCall = now - lastCallTime;

    if (timeSinceLastCall < intervalMs) {
      await sleep(intervalMs - timeSinceLastCall);
    }

    lastCallTime = Date.now();
    return fn(...args);
  };
}

/**
 * Creates a debounced version of a function
 * @param fn - Function to debounce
 * @param delayMs - Delay in milliseconds
 * @returns Debounced function
 * @example const debouncedFn = debounce(searchFunction, 300);
 */
export function debounce<T extends any[], R>(
  fn: (...args: T) => Promise<R>,
  delayMs: number
): (...args: T) => Promise<R> {
  let timeoutId: NodeJS.Timeout;

  return (...args: T): Promise<R> => {
    return new Promise((resolve, reject) => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(async () => {
        try {
          const result = await fn(...args);
          resolve(result);
        } catch (error) {
          reject(error);
        }
      }, delayMs);
    });
  };
}

/**
 * Creates a throttled version of a function
 * @param fn - Function to throttle
 * @param intervalMs - Minimum time between executions
 * @returns Throttled function
 * @example const throttledFn = throttle(updateFunction, 100);
 */
export function throttle<T extends any[], R>(
  fn: (...args: T) => Promise<R>,
  intervalMs: number
): (...args: T) => Promise<R | undefined> {
  let lastCallTime = 0;
  let isThrottled = false;

  return async (...args: T): Promise<R | undefined> => {
    const now = Date.now();

    if (!isThrottled) {
      isThrottled = true;
      lastCallTime = now;
      
      setTimeout(() => {
        isThrottled = false;
      }, intervalMs);

      return fn(...args);
    }

    return undefined;
  };
}

/**
 * Waits for a condition to become true with polling
 * @param condition - Function that returns true when condition is met
 * @param intervalMs - Polling interval in milliseconds
 * @param timeoutMs - Maximum time to wait in milliseconds
 * @returns Promise that resolves when condition is true or rejects on timeout
 * @example await waitFor(() => isReady(), 100, 5000) // poll every 100ms for 5s
 */
export async function waitFor(
  condition: () => boolean | Promise<boolean>,
  intervalMs: number = 100,
  timeoutMs: number = 10000
): Promise<void> {
  const startTime = Date.now();

  while (Date.now() - startTime < timeoutMs) {
    if (await condition()) {
      return;
    }
    await sleep(intervalMs);
  }

  throw new Error(`Condition not met within ${timeoutMs}ms`);
}
