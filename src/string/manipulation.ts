/**
 * String manipulation utilities
 */

/**
 * Capitalizes the first letter of a string
 * @param str - String to capitalize
 * @returns String with first letter capitalized
 * @example capitalize("hello") // returns "Hello"
 * @example capitalize("WORLD") // returns "WORLD"
 * @example capitalize("") // returns ""
 */
export function capitalize(str: string): string {
  if (str.length === 0) {
    return str;
  }
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * Reverses a string
 * @param str - String to reverse
 * @returns Reversed string
 * @example reverse("hello") // returns "olleh"
 * @example reverse("abc") // returns "cba"
 * @example reverse("") // returns ""
 */
export function reverse(str: string): string {
  return str.split('').reverse().join('');
}

/**
 * Truncates a string to specified length
 * @param str - String to truncate
 * @param maxLength - Maximum length
 * @param suffix - Suffix to add when truncated
 * @returns Truncated string
 * @example truncate("Hello World", 5) // returns "Hello..."
 * @example truncate("Short", 10) // returns "Short"
 * @example truncate("Long text", 8, "!") // returns "Long tex!"
 */
export function truncate(str: string, maxLength: number, suffix: string = '...'): string {
  if (str.length <= maxLength) {
    return str;
  }
  return str.slice(0, maxLength - suffix.length) + suffix;
}

/**
 * Removes whitespace from both ends of a string
 * @param str - String to trim
 * @returns Trimmed string
 * @example trim("  hello  ") // returns "hello"
 * @example trim("\n\tworld\t\n") // returns "world"
 */
export function trim(str: string): string {
  return str.trim();
}

/**
 * Removes all whitespace from a string
 * @param str - String to remove whitespace from
 * @returns String without whitespace
 * @example removeWhitespace("hello world") // returns "helloworld"
 * @example removeWhitespace("a b c") // returns "abc"
 */
export function removeWhitespace(str: string): string {
  return str.replace(/\s/g, '');
}

/**
 * Converts string to camelCase
 * @param str - String to convert
 * @returns camelCase string
 * @example toCamelCase("hello world") // returns "helloWorld"
 * @example toCamelCase("foo-bar-baz") // returns "fooBarBaz"
 */
export function toCamelCase(str: string): string {
  return str
    .replace(/[-_\s]+(.)?/g, (_, char) => char ? char.toUpperCase() : '')
    .replace(/^[A-Z]/, char => char.toLowerCase());
}

/**
 * Converts string to snake_case
 * @param str - String to convert
 * @returns snake_case string
 * @example toSnakeCase("helloWorld") // returns "hello_world"
 * @example toSnakeCase("FooBarBaz") // returns "foo_bar_baz"
 */
export function toSnakeCase(str: string): string {
  return str
    .replace(/([A-Z])/g, '_$1')
    .replace(/[-\s]+/g, '_')
    .toLowerCase()
    .replace(/^_/, '');
}

/**
 * Converts string to kebab-case
 * @param str - String to convert
 * @returns kebab-case string
 * @example toKebabCase("helloWorld") // returns "hello-world"
 * @example toKebabCase("FooBarBaz") // returns "foo-bar-baz"
 */
export function toKebabCase(str: string): string {
  return str
    .replace(/([A-Z])/g, '-$1')
    .replace(/[_\s]+/g, '-')
    .toLowerCase()
    .replace(/^-/, '');
}

/**
 * Pads string to specified length with given character
 * @param str - String to pad
 * @param length - Target length
 * @param padChar - Character to pad with
 * @param direction - Direction to pad ('left', 'right', 'both')
 * @returns Padded string
 * @example padString("hello", 8, "*", "right") // returns "hello***"
 * @example padString("hi", 6, "0", "left") // returns "0000hi"
 */
export function padString(str: string, length: number, padChar: string = ' ', direction: 'left' | 'right' | 'both' = 'right'): string {
  if (str.length >= length) {
    return str;
  }
  
  const padLength = length - str.length;
  const pad = padChar.repeat(Math.ceil(padLength / padChar.length)).slice(0, padLength);
  
  switch (direction) {
    case 'left':
      return pad + str;
    case 'both':
      const leftPad = Math.floor(padLength / 2);
      const rightPad = padLength - leftPad;
      return padChar.repeat(leftPad) + str + padChar.repeat(rightPad);
    case 'right':
    default:
      return str + pad;
  }
}
