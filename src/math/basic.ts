/**
 * Basic mathematical operations
 */

/**
 * Adds two numbers together
 * @param a - First number
 * @param b - Second number
 * @returns Sum of a and b
 * @example add(2, 3) // returns 5
 * @example add(-1, 1) // returns 0
 * @example add(0.1, 0.2) // returns 0.3
 */
export function add(a: number, b: number): number {
  return a + b;
}

/**
 * Subtracts second number from first number
 * @param a - Number to subtract from
 * @param b - Number to subtract
 * @returns Difference of a and b
 * @example subtract(5, 3) // returns 2
 * @example subtract(0, 5) // returns -5
 */
export function subtract(a: number, b: number): number {
  return a - b;
}

/**
 * Multiplies two numbers
 * @param a - First number
 * @param b - Second number
 * @returns Product of a and b
 * @example multiply(3, 4) // returns 12
 * @example multiply(-2, 3) // returns -6
 * @example multiply(0, 100) // returns 0
 */
export function multiply(a: number, b: number): number {
  return a * b;
}

/**
 * Divides first number by second number
 * @param a - Dividend
 * @param b - Divisor
 * @returns Quotient of a divided by b
 * @throws Error when dividing by zero
 * @example divide(10, 2) // returns 5
 * @example divide(7, 3) // returns 2.333...
 * @example divide(5, 0) // throws Error
 */
export function divide(a: number, b: number): number {
  if (b === 0) {
    throw new Error('Division by zero is not allowed');
  }
  return a / b;
}

/**
 * Returns the remainder of division
 * @param a - Dividend
 * @param b - Divisor
 * @returns Remainder of a divided by b
 * @throws Error when dividing by zero
 * @example modulo(10, 3) // returns 1
 * @example modulo(15, 5) // returns 0
 */
export function modulo(a: number, b: number): number {
  if (b === 0) {
    throw new Error('Modulo by zero is not allowed');
  }
  return a % b;
}

/**
 * Returns the absolute value of a number
 * @param a - Number to get absolute value of
 * @returns Absolute value of a
 * @example abs(-5) // returns 5
 * @example abs(3) // returns 3
 * @example abs(0) // returns 0
 */
export function abs(a: number): number {
  return Math.abs(a);
}
