/**
 * Type validation utilities
 */

/**
 * Checks if a value is a string
 * @param value - Value to check
 * @returns True if value is a string, false otherwise
 * @example isString("hello") // returns true
 * @example isString(123) // returns false
 */
export function isString(value: any): value is string {
  return typeof value === 'string';
}

/**
 * Checks if a value is a number
 * @param value - Value to check
 * @returns True if value is a number, false otherwise
 * @example isNumber(123) // returns true
 * @example isNumber("123") // returns false
 * @example isNumber(NaN) // returns false
 */
export function isNumber(value: any): value is number {
  return typeof value === 'number' && !isNaN(value);
}

/**
 * Checks if a value is a boolean
 * @param value - Value to check
 * @returns True if value is a boolean, false otherwise
 * @example isBoolean(true) // returns true
 * @example isBoolean("true") // returns false
 */
export function isBoolean(value: any): value is boolean {
  return typeof value === 'boolean';
}

/**
 * Checks if a value is null
 * @param value - Value to check
 * @returns True if value is null, false otherwise
 * @example isNull(null) // returns true
 * @example isNull(undefined) // returns false
 */
export function isNull(value: any): value is null {
  return value === null;
}

/**
 * Checks if a value is undefined
 * @param value - Value to check
 * @returns True if value is undefined, false otherwise
 * @example isUndefined(undefined) // returns true
 * @example isUndefined(null) // returns false
 */
export function isUndefined(value: any): value is undefined {
  return value === undefined;
}

/**
 * Checks if a value is null or undefined
 * @param value - Value to check
 * @returns True if value is null or undefined, false otherwise
 * @example isNullOrUndefined(null) // returns true
 * @example isNullOrUndefined(undefined) // returns true
 * @example isNullOrUndefined(0) // returns false
 */
export function isNullOrUndefined(value: any): value is null | undefined {
  return value === null || value === undefined;
}

/**
 * Checks if a value is an array
 * @param value - Value to check
 * @returns True if value is an array, false otherwise
 * @example isArray([1, 2, 3]) // returns true
 * @example isArray("hello") // returns false
 */
export function isArray(value: any): value is any[] {
  return Array.isArray(value);
}

/**
 * Checks if a value is an object (but not an array or null)
 * @param value - Value to check
 * @returns True if value is an object, false otherwise
 * @example isObject({a: 1}) // returns true
 * @example isObject([1, 2, 3]) // returns false
 * @example isObject(null) // returns false
 */
export function isObject(value: any): value is object {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * Checks if a value is a function
 * @param value - Value to check
 * @returns True if value is a function, false otherwise
 * @example isFunction(() => {}) // returns true
 * @example isFunction("hello") // returns false
 */
export function isFunction(value: any): value is Function {
  return typeof value === 'function';
}

/**
 * Checks if a value is a Date object
 * @param value - Value to check
 * @returns True if value is a Date, false otherwise
 * @example isDate(new Date()) // returns true
 * @example isDate("2023-01-01") // returns false
 */
export function isDate(value: any): value is Date {
  return value instanceof Date;
}

/**
 * Checks if a value is a valid Date object (not Invalid Date)
 * @param value - Value to check
 * @returns True if value is a valid Date, false otherwise
 * @example isValidDate(new Date()) // returns true
 * @example isValidDate(new Date("invalid")) // returns false
 */
export function isValidDate(value: any): value is Date {
  return isDate(value) && !isNaN(value.getTime());
}

/**
 * Checks if a value is a RegExp object
 * @param value - Value to check
 * @returns True if value is a RegExp, false otherwise
 * @example isRegExp(/abc/) // returns true
 * @example isRegExp("abc") // returns false
 */
export function isRegExp(value: any): value is RegExp {
  return value instanceof RegExp;
}

/**
 * Checks if a value is a Promise
 * @param value - Value to check
 * @returns True if value is a Promise, false otherwise
 * @example isPromise(Promise.resolve()) // returns true
 * @example isPromise({then: () => {}}) // returns true (thenable)
 */
export function isPromise(value: any): value is Promise<any> {
  return value && typeof value.then === 'function';
}

/**
 * Checks if a value is an Error object
 * @param value - Value to check
 * @returns True if value is an Error, false otherwise
 * @example isError(new Error()) // returns true
 * @example isError("error") // returns false
 */
export function isError(value: any): value is Error {
  return value instanceof Error;
}

/**
 * Checks if a value is a primitive type
 * @param value - Value to check
 * @returns True if value is primitive, false otherwise
 * @example isPrimitive("hello") // returns true
 * @example isPrimitive(123) // returns true
 * @example isPrimitive({}) // returns false
 */
export function isPrimitive(value: any): value is string | number | boolean | null | undefined | symbol | bigint {
  return value !== Object(value);
}

/**
 * Checks if a value is empty (covers arrays, objects, strings, null, undefined)
 * @param value - Value to check
 * @returns True if value is empty, false otherwise
 * @example isEmptyValue("") // returns true
 * @example isEmptyValue([]) // returns true
 * @example isEmptyValue({}) // returns true
 * @example isEmptyValue(null) // returns true
 */
export function isEmptyValue(value: any): boolean {
  if (isNullOrUndefined(value)) return true;
  if (isString(value) || isArray(value)) return value.length === 0;
  if (isObject(value)) return Object.keys(value).length === 0;
  return false;
}

/**
 * Checks if a value is a finite number
 * @param value - Value to check
 * @returns True if value is a finite number, false otherwise
 * @example isFiniteNumber(123) // returns true
 * @example isFiniteNumber(Infinity) // returns false
 * @example isFiniteNumber(NaN) // returns false
 */
export function isFiniteNumber(value: any): value is number {
  return isNumber(value) && isFinite(value);
}

/**
 * Checks if a value is an integer
 * @param value - Value to check
 * @returns True if value is an integer, false otherwise
 * @example isInteger(123) // returns true
 * @example isInteger(123.45) // returns false
 * @example isInteger("123") // returns false
 */
export function isInteger(value: any): value is number {
  return isNumber(value) && Number.isInteger(value);
}

/**
 * Checks if a value is a positive number
 * @param value - Value to check
 * @returns True if value is positive, false otherwise
 * @example isPositive(123) // returns true
 * @example isPositive(-123) // returns false
 * @example isPositive(0) // returns false
 */
export function isPositive(value: any): value is number {
  return isNumber(value) && value > 0;
}

/**
 * Checks if a value is a negative number
 * @param value - Value to check
 * @returns True if value is negative, false otherwise
 * @example isNegative(-123) // returns true
 * @example isNegative(123) // returns false
 * @example isNegative(0) // returns false
 */
export function isNegative(value: any): value is number {
  return isNumber(value) && value < 0;
}

/**
 * Checks if a value is zero
 * @param value - Value to check
 * @returns True if value is zero, false otherwise
 * @example isZero(0) // returns true
 * @example isZero(-0) // returns true
 * @example isZero(0.0) // returns true
 */
export function isZero(value: any): value is number {
  return isNumber(value) && value === 0;
}

/**
 * Checks if a number is even
 * @param value - Value to check
 * @returns True if value is even, false otherwise
 * @example isEven(4) // returns true
 * @example isEven(3) // returns false
 * @example isEven(2.5) // returns false
 */
export function isEven(value: any): value is number {
  return isInteger(value) && value % 2 === 0;
}

/**
 * Checks if a number is odd
 * @param value - Value to check
 * @returns True if value is odd, false otherwise
 * @example isOdd(3) // returns true
 * @example isOdd(4) // returns false
 * @example isOdd(2.5) // returns false
 */
export function isOdd(value: any): value is number {
  return isInteger(value) && value % 2 === 1;
}
