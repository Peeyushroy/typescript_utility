/**
 * Debouncing and throttling utilities
 */

/**
 * Creates a debounced function that delays execution until after delay milliseconds
 * @param func - Function to debounce
 * @param delay - Delay in milliseconds
 * @param immediate - Execute on leading edge instead of trailing
 * @returns Debounced function
 * @example const debouncedSearch = debounce(search, 300)
 */
export function debounce<T extends any[]>(
  func: (...args: T) => void,
  delay: number,
  immediate: boolean = false
): (...args: T) => void {
  let timeoutId: NodeJS.Timeout | null = null;

  return (...args: T): void => {
    const callNow = immediate && !timeoutId;

    if (timeoutId) {
      clearTimeout(timeoutId);
    }

    timeoutId = setTimeout(() => {
      timeoutId = null;
      if (!immediate) {
        func(...args);
      }
    }, delay);

    if (callNow) {
      func(...args);
    }
  };
}

/**
 * Creates a debounced async function
 * @param func - Async function to debounce
 * @param delay - Delay in milliseconds
 * @returns Debounced async function
 * @example const debouncedApiCall = debounceAsync(apiCall, 500)
 */
export function debounceAsync<T extends any[], R>(
  func: (...args: T) => Promise<R>,
  delay: number
): (...args: T) => Promise<R> {
  let timeoutId: NodeJS.Timeout | null = null;
  let latestResolve: ((value: R | PromiseLike<R>) => void) | null = null;
  let latestReject: ((reason?: any) => void) | null = null;

  return (...args: T): Promise<R> => {
    return new Promise<R>((resolve, reject) => {
      // Cancel previous timeout
      if (timeoutId) {
        clearTimeout(timeoutId);
      }

      // Store latest resolve/reject
      latestResolve = resolve;
      latestReject = reject;

      timeoutId = setTimeout(async () => {
        try {
          const result = await func(...args);
          if (latestResolve === resolve) {
            resolve(result);
          }
        } catch (error) {
          if (latestReject === reject) {
            reject(error);
          }
        }
      }, delay);
    });
  };
}

/**
 * Creates a throttled function that executes at most once per interval
 * @param func - Function to throttle
 * @param interval - Interval in milliseconds
 * @param trailing - Execute on trailing edge
 * @returns Throttled function
 * @example const throttledScroll = throttle(onScroll, 100)
 */
export function throttle<T extends any[]>(
  func: (...args: T) => void,
  interval: number,
  trailing: boolean = true
): (...args: T) => void {
  let lastCallTime = 0;
  let lastArgs: T | null = null;
  let timeoutId: NodeJS.Timeout | null = null;

  return (...args: T): void => {
    const now = Date.now();

    if (now - lastCallTime >= interval) {
      lastCallTime = now;
      func(...args);
    } else if (trailing) {
      lastArgs = args;
      
      if (!timeoutId) {
        timeoutId = setTimeout(() => {
          if (lastArgs) {
            func(...lastArgs);
            lastCallTime = Date.now();
            lastArgs = null;
          }
          timeoutId = null;
        }, interval - (now - lastCallTime));
      }
    }
  };
}

/**
 * Creates a throttled async function
 * @param func - Async function to throttle
 * @param interval - Interval in milliseconds
 * @returns Throttled async function
 * @example const throttledSave = throttleAsync(saveData, 1000)
 */
export function throttleAsync<T extends any[], R>(
  func: (...args: T) => Promise<R>,
  interval: number
): (...args: T) => Promise<R | undefined> {
  let lastCallTime = 0;
  let isExecuting = false;

  return async (...args: T): Promise<R | undefined> => {
    const now = Date.now();

    if (now - lastCallTime >= interval && !isExecuting) {
      isExecuting = true;
      lastCallTime = now;
      
      try {
        const result = await func(...args);
        return result;
      } finally {
        isExecuting = false;
      }
    }

    return undefined;
  };
}

/**
 * Creates a function that executes only once
 * @param func - Function to execute once
 * @returns Function that executes only on first call
 * @example const initialize = once(setup)
 */
export function once<T extends any[], R>(func: (...args: T) => R): (...args: T) => R | undefined {
  let called = false;
  let result: R;

  return (...args: T): R | undefined => {
    if (!called) {
      called = true;
      result = func(...args);
      return result;
    }
    return result;
  };
}

/**
 * Creates an async function that executes only once
 * @param func - Async function to execute once
 * @returns Async function that executes only on first call
 * @example const initializeAsync = onceAsync(setupAsync)
 */
export function onceAsync<T extends any[], R>(
  func: (...args: T) => Promise<R>
): (...args: T) => Promise<R> {
  let called = false;
  let promise: Promise<R>;

  return (...args: T): Promise<R> => {
    if (!called) {
      called = true;
      promise = func(...args);
    }
    return promise;
  };
}

/**
 * Creates a rate-limited function that ensures minimum time between calls
 * @param func - Function to rate limit
 * @param minInterval - Minimum time between calls in milliseconds
 * @returns Rate-limited function that queues calls
 * @example const rateLimitedApi = rateLimit(apiCall, 1000)
 */
export function rateLimit<T extends any[], R>(
  func: (...args: T) => R,
  minInterval: number
): (...args: T) => Promise<R> {
  let lastCallTime = 0;
  let queue: Array<{
    args: T;
    resolve: (value: R | PromiseLike<R>) => void;
    reject: (reason?: any) => void;
  }> = [];
  let timeoutId: NodeJS.Timeout | null = null;

  const processQueue = () => {
    if (queue.length === 0) {
      timeoutId = null;
      return;
    }

    const now = Date.now();
    const timeSinceLastCall = now - lastCallTime;

    if (timeSinceLastCall >= minInterval) {
      const { args, resolve, reject } = queue.shift()!;
      lastCallTime = now;

      try {
        const result = func(...args);
        resolve(result);
      } catch (error) {
        reject(error);
      }

      if (queue.length > 0) {
        timeoutId = setTimeout(processQueue, minInterval);
      } else {
        timeoutId = null;
      }
    } else {
      timeoutId = setTimeout(processQueue, minInterval - timeSinceLastCall);
    }
  };

  return (...args: T): Promise<R> => {
    return new Promise<R>((resolve, reject) => {
      queue.push({ args, resolve, reject });

      if (!timeoutId) {
        processQueue();
      }
    });
  };
}

/**
 * Creates a function that batches calls and executes them together
 * @param func - Function that handles batch of calls
 * @param delay - Delay to wait for more calls before executing batch
 * @param maxBatchSize - Maximum number of calls in a batch
 * @returns Function that batches calls
 * @example const batchedProcess = batch(processBatch, 100, 10)
 */
export function batch<T, R>(
  func: (items: T[]) => Promise<R[]>,
  delay: number = 10,
  maxBatchSize: number = 50
): (item: T) => Promise<R> {
  let batch: Array<{
    item: T;
    resolve: (value: R | PromiseLike<R>) => void;
    reject: (reason?: any) => void;
  }> = [];
  let timeoutId: NodeJS.Timeout | null = null;

  const processBatch = async () => {
    if (batch.length === 0) return;

    const currentBatch = batch.splice(0, batch.length);
    const items = currentBatch.map(b => b.item);

    try {
      const results = await func(items);
      currentBatch.forEach((b, index) => {
        b.resolve(results[index]);
      });
    } catch (error) {
      currentBatch.forEach(b => {
        b.reject(error);
      });
    }

    timeoutId = null;
  };

  return (item: T): Promise<R> => {
    return new Promise<R>((resolve, reject) => {
      batch.push({ item, resolve, reject });

      if (batch.length >= maxBatchSize) {
        if (timeoutId) {
          clearTimeout(timeoutId);
          timeoutId = null;
        }
        processBatch();
      } else if (!timeoutId) {
        timeoutId = setTimeout(processBatch, delay);
      }
    });
  };
}
