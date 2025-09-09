/**
 * Date formatting utilities
 */

/**
 * Formats a date as YYYY-MM-DD
 * @param date - Date to format
 * @returns Formatted date string
 * @example formatDate(new Date('2023-06-15')) // returns "2023-06-15"
 */
export function formatDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Formats a date as MM/DD/YYYY
 * @param date - Date to format
 * @returns Formatted date string
 * @example formatDateUS(new Date('2023-06-15')) // returns "06/15/2023"
 */
export function formatDateUS(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${month}/${day}/${year}`;
}

/**
 * Formats a date as DD/MM/YYYY
 * @param date - Date to format
 * @returns Formatted date string
 * @example formatDateEU(new Date('2023-06-15')) // returns "15/06/2023"
 */
export function formatDateEU(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${day}/${month}/${year}`;
}

/**
 * Formats time as HH:MM:SS
 * @param date - Date to format
 * @returns Formatted time string
 * @example formatTime(new Date('2023-06-15T14:30:45')) // returns "14:30:45"
 */
export function formatTime(date: Date): string {
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const seconds = String(date.getSeconds()).padStart(2, '0');
  return `${hours}:${minutes}:${seconds}`;
}

/**
 * Formats time in 12-hour format with AM/PM
 * @param date - Date to format
 * @returns Formatted time string
 * @example formatTime12Hour(new Date('2023-06-15T14:30:45')) // returns "2:30:45 PM"
 */
export function formatTime12Hour(date: Date): string {
  let hours = date.getHours();
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const seconds = String(date.getSeconds()).padStart(2, '0');
  const ampm = hours >= 12 ? 'PM' : 'AM';
  
  hours = hours % 12;
  hours = hours ? hours : 12; // the hour '0' should be '12'
  
  return `${hours}:${minutes}:${seconds} ${ampm}`;
}

/**
 * Formats date and time together
 * @param date - Date to format
 * @param separator - Separator between date and time
 * @returns Formatted datetime string
 * @example formatDateTime(new Date('2023-06-15T14:30:45')) // returns "2023-06-15 14:30:45"
 */
export function formatDateTime(date: Date, separator: string = ' '): string {
  return formatDate(date) + separator + formatTime(date);
}

/**
 * Formats date to ISO string (YYYY-MM-DDTHH:mm:ss.sssZ)
 * @param date - Date to format
 * @returns ISO formatted string
 * @example formatISO(new Date('2023-06-15T14:30:45')) // returns "2023-06-15T14:30:45.000Z"
 */
export function formatISO(date: Date): string {
  return date.toISOString();
}

/**
 * Formats date to localized string
 * @param date - Date to format
 * @param locale - Locale string (e.g., 'en-US', 'de-DE')
 * @param options - Intl.DateTimeFormat options
 * @returns Localized date string
 * @example formatLocale(new Date(), 'en-US') // returns "6/15/2023"
 * @example formatLocale(new Date(), 'de-DE') // returns "15.6.2023"
 */
export function formatLocale(
  date: Date,
  locale: string = 'en-US',
  options?: Intl.DateTimeFormatOptions
): string {
  return date.toLocaleDateString(locale, options);
}

/**
 * Formats relative time (e.g., "2 hours ago", "in 3 days")
 * @param date - Date to format
 * @param baseDate - Base date to compare against (default: now)
 * @returns Relative time string
 * @example formatRelativeTime(new Date(Date.now() - 3600000)) // returns "1 hour ago"
 */
export function formatRelativeTime(date: Date, baseDate: Date = new Date()): string {
  const diffMs = baseDate.getTime() - date.getTime();
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHour = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHour / 24);
  const diffWeek = Math.floor(diffDay / 7);
  const diffMonth = Math.floor(diffDay / 30);
  const diffYear = Math.floor(diffDay / 365);

  if (Math.abs(diffSec) < 60) {
    return diffSec > 0 ? 'just now' : 'in a moment';
  } else if (Math.abs(diffMin) < 60) {
    const unit = Math.abs(diffMin) === 1 ? 'minute' : 'minutes';
    return diffMin > 0 ? `${Math.abs(diffMin)} ${unit} ago` : `in ${Math.abs(diffMin)} ${unit}`;
  } else if (Math.abs(diffHour) < 24) {
    const unit = Math.abs(diffHour) === 1 ? 'hour' : 'hours';
    return diffHour > 0 ? `${Math.abs(diffHour)} ${unit} ago` : `in ${Math.abs(diffHour)} ${unit}`;
  } else if (Math.abs(diffDay) < 7) {
    const unit = Math.abs(diffDay) === 1 ? 'day' : 'days';
    return diffDay > 0 ? `${Math.abs(diffDay)} ${unit} ago` : `in ${Math.abs(diffDay)} ${unit}`;
  } else if (Math.abs(diffWeek) < 4) {
    const unit = Math.abs(diffWeek) === 1 ? 'week' : 'weeks';
    return diffWeek > 0 ? `${Math.abs(diffWeek)} ${unit} ago` : `in ${Math.abs(diffWeek)} ${unit}`;
  } else if (Math.abs(diffMonth) < 12) {
    const unit = Math.abs(diffMonth) === 1 ? 'month' : 'months';
    return diffMonth > 0 ? `${Math.abs(diffMonth)} ${unit} ago` : `in ${Math.abs(diffMonth)} ${unit}`;
  } else {
    const unit = Math.abs(diffYear) === 1 ? 'year' : 'years';
    return diffYear > 0 ? `${Math.abs(diffYear)} ${unit} ago` : `in ${Math.abs(diffYear)} ${unit}`;
  }
}

/**
 * Formats duration in milliseconds to human readable string
 * @param milliseconds - Duration in milliseconds
 * @returns Human readable duration string
 * @example formatDuration(3661000) // returns "1h 1m 1s"
 * @example formatDuration(90000) // returns "1m 30s"
 */
export function formatDuration(milliseconds: number): string {
  const seconds = Math.floor(milliseconds / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  const parts: string[] = [];

  if (days > 0) parts.push(`${days}d`);
  if (hours % 24 > 0) parts.push(`${hours % 24}h`);
  if (minutes % 60 > 0) parts.push(`${minutes % 60}m`);
  if (seconds % 60 > 0) parts.push(`${seconds % 60}s`);

  return parts.length > 0 ? parts.join(' ') : '0s';
}

/**
 * Formats a date to a custom pattern
 * @param date - Date to format
 * @param pattern - Pattern string (YYYY, MM, DD, HH, mm, ss, etc.)
 * @returns Formatted date string
 * @example formatCustom(new Date('2023-06-15T14:30:45'), 'YYYY-MM-DD HH:mm') // returns "2023-06-15 14:30"
 */
export function formatCustom(date: Date, pattern: string): string {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const hours = date.getHours();
  const minutes = date.getMinutes();
  const seconds = date.getSeconds();

  const replacements: Record<string, string> = {
    'YYYY': year.toString(),
    'YY': year.toString().slice(-2),
    'MM': month.toString().padStart(2, '0'),
    'M': month.toString(),
    'DD': day.toString().padStart(2, '0'),
    'D': day.toString(),
    'HH': hours.toString().padStart(2, '0'),
    'H': hours.toString(),
    'mm': minutes.toString().padStart(2, '0'),
    'm': minutes.toString(),
    'ss': seconds.toString().padStart(2, '0'),
    's': seconds.toString()
  };

  let result = pattern;
  for (const [token, replacement] of Object.entries(replacements)) {
    result = result.replace(new RegExp(token, 'g'), replacement);
  }

  return result;
}

/**
 * Gets the name of the month
 * @param date - Date to get month name from
 * @param locale - Locale for month name
 * @param format - Format ('long', 'short', 'narrow')
 * @returns Month name
 * @example getMonthName(new Date('2023-06-15')) // returns "June"
 * @example getMonthName(new Date('2023-06-15'), 'en-US', 'short') // returns "Jun"
 */
export function getMonthName(
  date: Date,
  locale: string = 'en-US',
  format: 'long' | 'short' | 'narrow' = 'long'
): string {
  return date.toLocaleDateString(locale, { month: format });
}

/**
 * Gets the name of the day of week
 * @param date - Date to get day name from
 * @param locale - Locale for day name
 * @param format - Format ('long', 'short', 'narrow')
 * @returns Day name
 * @example getDayName(new Date('2023-06-15')) // returns "Thursday"
 * @example getDayName(new Date('2023-06-15'), 'en-US', 'short') // returns "Thu"
 */
export function getDayName(
  date: Date,
  locale: string = 'en-US',
  format: 'long' | 'short' | 'narrow' = 'long'
): string {
  return date.toLocaleDateString(locale, { weekday: format });
}
