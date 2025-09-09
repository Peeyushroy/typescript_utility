
/**
 * Advanced mathematical operations
 */

/**
 * Raises a number to a power
 * @param base - Base number
 * @param exponent - Exponent
 * @returns base raised to the power of exponent
 * @example power(2, 3) // returns 8
 * @example power(5, 0) // returns 1
 * @example power(2, -1) // returns 0.5
 */
export function power(base: number, exponent: number): number {
  return Math.pow(base, exponent);
}

/**
 * Returns the square root of a number
 * @param a - Number to get square root of
 * @returns Square root of a
 * @throws Error for negative numbers
 * @example sqrt(9) // returns 3
 * @example sqrt(2) // returns 1.414...
 * @example sqrt(-1) // throws Error
 */
export function sqrt(a: number): number {
  if (a < 0) {
    throw new Error('Cannot calculate square root of negative number');
  }
  return Math.sqrt(a);
}

/**
 * Calculates factorial of a non-negative integer
 * @param n - Non-negative integer
 * @returns Factorial of n
 * @throws Error for negative numbers or non-integers
 * @example factorial(5) // returns 120
 * @example factorial(0) // returns 1
 * @example factorial(-1) // throws Error
 */
export function factorial(n: number): number {
  if (n < 0 || !Number.isInteger(n)) {
    throw new Error('Factorial is only defined for non-negative integers');
  }
  if (n === 0 || n === 1) {
    return 1;
  }
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}

/**
 * Calculates the nth Fibonacci number
 * @param n - Position in Fibonacci sequence (0-indexed)
 * @returns The nth Fibonacci number
 * @throws Error for negative numbers
 * @example fibonacci(0) // returns 0
 * @example fibonacci(1) // returns 1
 * @example fibonacci(10) // returns 55
 */
export function fibonacci(n: number): number {
  if (n < 0 || !Number.isInteger(n)) {
    throw new Error('Fibonacci is only defined for non-negative integers');
  }
  if (n <= 1) {
    return n;
  }
  let a = 0, b = 1;
  for (let i = 2; i <= n; i++) {
    [a, b] = [b, a + b];
  }
  return b;
}

/**
 * Checks if a number is prime
 * @param n - Number to check
 * @returns True if n is prime, false otherwise
 * @example isPrime(7) // returns true
 * @example isPrime(4) // returns false
 * @example isPrime(1) // returns false
 */
export function isPrime(n: number): boolean {
  if (n < 2 || !Number.isInteger(n)) {
    return false;
  }
  if (n === 2) {
    return true;
  }
  if (n % 2 === 0) {
    return false;
  }
  for (let i = 3; i <= Math.sqrt(n); i += 2) {
    if (n % i === 0) {
      return false;
    }
  }
  return true;
}

/**
 * Calculates greatest common divisor of two numbers
 * @param a - First number
 * @param b - Second number
 * @returns Greatest common divisor of a and b
 * @example gcd(12, 8) // returns 4
 * @example gcd(17, 13) // returns 1
 */
export function gcd(a: number, b: number): number {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b !== 0) {
    [a, b] = [b, a % b];
  }
  return a;
}

/**
 * Calculates least common multiple of two numbers
 * @param a - First number
 * @param b - Second number
 * @returns Least common multiple of a and b
 * @example lcm(4, 6) // returns 12
 * @example lcm(3, 7) // returns 21
 */
export function lcm(a: number, b: number): number {
  if (a === 0 || b === 0) {
    return 0;
  }
  return Math.abs(a * b) / gcd(a, b);
}
