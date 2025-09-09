/**
 * Format validation utilities
 */

/**
 * Checks if a string is a valid email address (comprehensive)
 * @param email - String to validate
 * @returns True if valid email, false otherwise
 * @example isEmail("test@example.com") // returns true
 * @example isEmail("user.name+tag@example.org") // returns true
 * @example isEmail("invalid-email") // returns false
 */
export function isEmail(email: string): boolean {
  const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
  return emailRegex.test(email);
}

/**
 * Checks if a string is a valid URL
 * @param url - String to validate
 * @returns True if valid URL, false otherwise
 * @example isUrl("https://example.com") // returns true
 * @example isUrl("ftp://files.example.com") // returns true
 * @example isUrl("not-a-url") // returns false
 */
export function isUrl(url: string): boolean {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

/**
 * Checks if a string is a valid IPv4 address
 * @param ip - String to validate
 * @returns True if valid IPv4, false otherwise
 * @example isIPv4("192.168.1.1") // returns true
 * @example isIPv4("255.255.255.255") // returns true
 * @example isIPv4("256.1.1.1") // returns false
 */
export function isIPv4(ip: string): boolean {
  const ipv4Regex = /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/;
  return ipv4Regex.test(ip);
}

/**
 * Checks if a string is a valid IPv6 address
 * @param ip - String to validate
 * @returns True if valid IPv6, false otherwise
 * @example isIPv6("2001:0db8:85a3:0000:0000:8a2e:0370:7334") // returns true
 * @example isIPv6("::1") // returns true
 * @example isIPv6("invalid") // returns false
 */
export function isIPv6(ip: string): boolean {
  const ipv6Regex = /^(?:[0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}$|^::1$|^::$/;
  return ipv6Regex.test(ip) || /^([0-9a-fA-F]{1,4}:){1,7}:$/.test(ip) || /^:(:([0-9a-fA-F]{1,4})){1,6}$/.test(ip);
}

/**
 * Checks if a string is a valid MAC address
 * @param mac - String to validate
 * @returns True if valid MAC address, false otherwise
 * @example isMACAddress("00:1B:44:11:3A:B7") // returns true
 * @example isMACAddress("00-1B-44-11-3A-B7") // returns true
 * @example isMACAddress("invalid") // returns false
 */
export function isMACAddress(mac: string): boolean {
  const macRegex = /^([0-9A-Fa-f]{2}[:-]){5}([0-9A-Fa-f]{2})$/;
  return macRegex.test(mac);
}

/**
 * Checks if a string is a valid UUID
 * @param uuid - String to validate
 * @returns True if valid UUID, false otherwise
 * @example isUUID("123e4567-e89b-12d3-a456-426614174000") // returns true
 * @example isUUID("invalid-uuid") // returns false
 */
export function isUUID(uuid: string): boolean {
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  return uuidRegex.test(uuid);
}

/**
 * Checks if a string is a valid credit card number (using Luhn algorithm)
 * @param cardNumber - String to validate
 * @returns True if valid credit card number, false otherwise
 * @example isCreditCard("4532015112830366") // returns true
 * @example isCreditCard("1234567890123456") // returns false
 */
export function isCreditCard(cardNumber: string): boolean {
  const cleanNumber = cardNumber.replace(/\s|-/g, '');
  
  if (!/^\d{13,19}$/.test(cleanNumber)) {
    return false;
  }

  // Luhn algorithm
  let sum = 0;
  let isEven = false;

  for (let i = cleanNumber.length - 1; i >= 0; i--) {
    let digit = parseInt(cleanNumber[i]);

    if (isEven) {
      digit *= 2;
      if (digit > 9) {
        digit -= 9;
      }
    }

    sum += digit;
    isEven = !isEven;
  }

  return sum % 10 === 0;
}

/**
 * Checks if a string is a valid phone number (international format)
 * @param phone - String to validate
 * @returns True if valid phone number, false otherwise
 * @example isPhoneNumber("+1-234-567-8900") // returns true
 * @example isPhoneNumber("(123) 456-7890") // returns true
 * @example isPhoneNumber("invalid") // returns false
 */
export function isPhoneNumber(phone: string): boolean {
  const phoneRegex = /^[\+]?[1-9][\d]{0,15}$|^[\+]?[(]?[\d\s\-\.\(\)]{10,}$/;
  const cleanPhone = phone.replace(/[\s\-\.\(\)]/g, '');
  return phoneRegex.test(cleanPhone) && cleanPhone.length >= 10 && cleanPhone.length <= 15;
}

/**
 * Checks if a string is a valid postal code for various countries
 * @param postalCode - String to validate
 * @param country - Country code (US, CA, UK, etc.)
 * @returns True if valid postal code, false otherwise
 * @example isPostalCode("12345", "US") // returns true
 * @example isPostalCode("K1A 0A6", "CA") // returns true
 * @example isPostalCode("SW1A 1AA", "UK") // returns true
 */
export function isPostalCode(postalCode: string, country: string = "US"): boolean {
  const patterns: Record<string, RegExp> = {
    US: /^\d{5}(-\d{4})?$/,
    CA: /^[A-Za-z]\d[A-Za-z] \d[A-Za-z]\d$/,
    UK: /^[A-Za-z]{1,2}\d[A-Za-z\d]? \d[A-Za-z]{2}$/,
    DE: /^\d{5}$/,
    FR: /^\d{5}$/,
    JP: /^\d{3}-\d{4}$/,
    AU: /^\d{4}$/
  };

  const pattern = patterns[country.toUpperCase()];
  return pattern ? pattern.test(postalCode) : false;
}

/**
 * Checks if a string is a valid hex color code
 * @param color - String to validate
 * @returns True if valid hex color, false otherwise
 * @example isHexColor("#FF0000") // returns true
 * @example isHexColor("#f00") // returns true
 * @example isHexColor("red") // returns false
 */
export function isHexColor(color: string): boolean {
  return /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(color);
}

/**
 * Checks if a string is a valid ISBN-10 or ISBN-13
 * @param isbn - String to validate
 * @returns True if valid ISBN, false otherwise
 * @example isISBN("978-0-123456-78-9") // returns true (ISBN-13)
 * @example isISBN("0-123456-78-9") // returns true (ISBN-10)
 */
export function isISBN(isbn: string): boolean {
  const cleanISBN = isbn.replace(/[\s-]/g, '');
  
  if (cleanISBN.length === 10) {
    return isISBN10(cleanISBN);
  } else if (cleanISBN.length === 13) {
    return isISBN13(cleanISBN);
  }
  
  return false;
}

/**
 * Checks if a string is a valid JSON string
 * @param jsonString - String to validate
 * @returns True if valid JSON, false otherwise
 * @example isJSON('{"name": "John"}') // returns true
 * @example isJSON('{name: "John"}') // returns false
 */
export function isJSON(jsonString: string): boolean {
  try {
    JSON.parse(jsonString);
    return true;
  } catch {
    return false;
  }
}

/**
 * Checks if a string is a valid base64 encoded string
 * @param base64 - String to validate
 * @returns True if valid base64, false otherwise
 * @example isBase64("SGVsbG8gV29ybGQ=") // returns true
 * @example isBase64("Hello World") // returns false
 */
export function isBase64(base64: string): boolean {
  const base64Regex = /^[A-Za-z0-9+/]*={0,2}$/;
  return base64Regex.test(base64) && base64.length % 4 === 0;
}

// Helper functions
function isISBN10(isbn: string): boolean {
  if (!/^\d{9}[\dX]$/.test(isbn)) return false;
  
  let sum = 0;
  for (let i = 0; i < 9; i++) {
    sum += parseInt(isbn[i]) * (10 - i);
  }
  
  const checkDigit = isbn[9];
  const remainder = sum % 11;
  const calculatedCheck = remainder === 0 ? '0' : remainder === 1 ? 'X' : String(11 - remainder);
  
  return checkDigit === calculatedCheck;
}

function isISBN13(isbn: string): boolean {
  if (!/^\d{13}$/.test(isbn)) return false;
  
  let sum = 0;
  for (let i = 0; i < 12; i++) {
    sum += parseInt(isbn[i]) * (i % 2 === 0 ? 1 : 3);
  }
  
  const checkDigit = (10 - (sum % 10)) % 10;
  return parseInt(isbn[12]) === checkDigit;
}
