/**
 * Random number and value generation utilities
 */

/**
 * Generates a random integer between min and max (inclusive)
 * @param min - Minimum value (inclusive)
 * @param max - Maximum value (inclusive)
 * @returns Random integer between min and max
 * @example randomInt(1, 10) // returns integer between 1 and 10
 * @example randomInt(0, 100) // returns integer between 0 and 100
 */
export function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Generates a random float between min and max
 * @param min - Minimum value
 * @param max - Maximum value
 * @returns Random float between min and max
 * @example randomFloat(0, 1) // returns float between 0 and 1
 * @example randomFloat(1.5, 2.5) // returns float between 1.5 and 2.5
 */
export function randomFloat(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}

/**
 * Generates a random boolean value
 * @param probability - Probability of true (0-1, default: 0.5)
 * @returns Random boolean
 * @example randomBoolean() // 50% chance of true
 * @example randomBoolean(0.7) // 70% chance of true
 */
export function randomBoolean(probability: number = 0.5): boolean {
  return Math.random() < probability;
}

/**
 * Generates a random string of specified length
 * @param length - Length of string to generate
 * @param characters - Characters to choose from
 * @returns Random string
 * @example randomString(8) // returns 8-character string
 * @example randomString(4, '0123456789') // returns 4-digit number string
 */
export function randomString(
  length: number,
  characters: string = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
): string {
  let result = '';
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return result;
}

/**
 * Generates a random alphanumeric string
 * @param length - Length of string to generate
 * @returns Random alphanumeric string
 * @example randomAlphanumeric(8) // returns something like "A1b2C3d4"
 */
export function randomAlphanumeric(length: number): string {
  return randomString(length, 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789');
}

/**
 * Generates a random hex string
 * @param length - Length of hex string to generate
 * @returns Random hex string
 * @example randomHex(8) // returns something like "a1b2c3d4"
 */
export function randomHex(length: number): string {
  return randomString(length, '0123456789abcdef');
}

/**
 * Generates a random UUID v4
 * @returns Random UUID v4 string
 * @example randomUUID() // returns something like "123e4567-e89b-12d3-a456-426614174000"
 */
export function randomUUID(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}

/**
 * Generates a random color in hex format
 * @returns Random hex color string
 * @example randomColor() // returns something like "#a1b2c3"
 */
export function randomColor(): string {
  return '#' + randomHex(6);
}

/**
 * Generates a random RGB color
 * @returns Object with r, g, b values (0-255)
 * @example randomRGB() // returns {r: 123, g: 45, b: 67}
 */
export function randomRGB(): { r: number; g: number; b: number } {
  return {
    r: randomInt(0, 255),
    g: randomInt(0, 255),
    b: randomInt(0, 255)
  };
}

/**
 * Generates a random date between two dates
 * @param start - Start date
 * @param end - End date
 * @returns Random date between start and end
 * @example randomDate(new Date('2023-01-01'), new Date('2023-12-31'))
 */
export function randomDate(start: Date, end: Date): Date {
  const startTime = start.getTime();
  const endTime = end.getTime();
  const randomTime = startTime + Math.random() * (endTime - startTime);
  return new Date(randomTime);
}

/**
 * Generates a random email address
 * @param domain - Email domain (optional)
 * @returns Random email address
 * @example randomEmail() // returns something like "abc123@example.com"
 * @example randomEmail("test.com") // returns something like "xyz789@test.com"
 */
export function randomEmail(domain: string = 'example.com'): string {
  const username = randomString(randomInt(5, 12), 'abcdefghijklmnopqrstuvwxyz0123456789');
  return `${username}@${domain}`;
}

/**
 * Generates random bytes as array
 * @param length - Number of bytes to generate
 * @returns Array of random bytes (0-255)
 * @example randomBytes(4) // returns [123, 45, 67, 89]
 */
export function randomBytes(length: number): number[] {
  const bytes: number[] = [];
  for (let i = 0; i < length; i++) {
    bytes.push(randomInt(0, 255));
  }
  return bytes;
}

/**
 * Generates a random number with normal distribution
 * @param mean - Mean of the distribution
 * @param stdDev - Standard deviation
 * @returns Random number with normal distribution
 * @example randomNormal(0, 1) // standard normal distribution
 * @example randomNormal(100, 15) // mean=100, stdDev=15
 */
export function randomNormal(mean: number = 0, stdDev: number = 1): number {
  // Box-Muller transformation
  let u = 0, v = 0;
  while(u === 0) u = Math.random(); // Converting [0,1) to (0,1)
  while(v === 0) v = Math.random();
  
  const z = Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
  return z * stdDev + mean;
}

/**
 * Generates a random number with exponential distribution
 * @param lambda - Rate parameter (lambda > 0)
 * @returns Random number with exponential distribution
 * @example randomExponential(1) // lambda = 1
 * @example randomExponential(0.5) // lambda = 0.5
 */
export function randomExponential(lambda: number = 1): number {
  return -Math.log(1 - Math.random()) / lambda;
}

/**
 * Generates a random number with uniform distribution
 * @param min - Minimum value
 * @param max - Maximum value
 * @returns Random number with uniform distribution
 * @example randomUniform(0, 1) // uniform between 0 and 1
 * @example randomUniform(-5, 5) // uniform between -5 and 5
 */
export function randomUniform(min: number = 0, max: number = 1): number {
  return Math.random() * (max - min) + min;
}

/**
 * Generates an array of random integers
 * @param count - Number of integers to generate
 * @param min - Minimum value
 * @param max - Maximum value
 * @param unique - Whether values should be unique
 * @returns Array of random integers
 * @example randomIntArray(5, 1, 10) // [3, 7, 1, 9, 5]
 * @example randomIntArray(3, 1, 10, true) // [2, 8, 4] (all unique)
 */
export function randomIntArray(count: number, min: number, max: number, unique: boolean = false): number[] {
  if (unique && (max - min + 1) < count) {
    throw new Error('Cannot generate unique values: range too small');
  }

  const result: number[] = [];
  const used = new Set<number>();

  for (let i = 0; i < count; i++) {
    let value: number;
    
    if (unique) {
      do {
        value = randomInt(min, max);
      } while (used.has(value));
      used.add(value);
    } else {
      value = randomInt(min, max);
    }
    
    result.push(value);
  }

  return result;
}

/**
 * Generates a random seed for reproducible randomness
 * @returns Random seed number
 * @example const seed = randomSeed(); // can be used to initialize PRNG
 */
export function randomSeed(): number {
  return Math.floor(Math.random() * Number.MAX_SAFE_INTEGER);
}
