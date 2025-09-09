/**
 * Unit conversion utilities
 */

// Temperature conversions
/**
 * Converts Celsius to Fahrenheit
 * @param celsius - Temperature in Celsius
 * @returns Temperature in Fahrenheit
 * @example celsiusToFahrenheit(0) // returns 32
 * @example celsiusToFahrenheit(100) // returns 212
 */
export function celsiusToFahrenheit(celsius: number): number {
  return (celsius * 9/5) + 32;
}

/**
 * Converts Fahrenheit to Celsius
 * @param fahrenheit - Temperature in Fahrenheit
 * @returns Temperature in Celsius
 * @example fahrenheitToCelsius(32) // returns 0
 * @example fahrenheitToCelsius(212) // returns 100
 */
export function fahrenheitToCelsius(fahrenheit: number): number {
  return (fahrenheit - 32) * 5/9;
}

/**
 * Converts Celsius to Kelvin
 * @param celsius - Temperature in Celsius
 * @returns Temperature in Kelvin
 * @example celsiusToKelvin(0) // returns 273.15
 */
export function celsiusToKelvin(celsius: number): number {
  return celsius + 273.15;
}

/**
 * Converts Kelvin to Celsius
 * @param kelvin - Temperature in Kelvin
 * @returns Temperature in Celsius
 * @example kelvinToCelsius(273.15) // returns 0
 */
export function kelvinToCelsius(kelvin: number): number {
  return kelvin - 273.15;
}

// Length conversions
/**
 * Converts meters to feet
 * @param meters - Length in meters
 * @returns Length in feet
 * @example metersToFeet(1) // returns 3.28084
 */
export function metersToFeet(meters: number): number {
  return meters * 3.28084;
}

/**
 * Converts feet to meters
 * @param feet - Length in feet
 * @returns Length in meters
 * @example feetToMeters(3.28084) // returns 1
 */
export function feetToMeters(feet: number): number {
  return feet / 3.28084;
}

/**
 * Converts meters to inches
 * @param meters - Length in meters
 * @returns Length in inches
 * @example metersToInches(1) // returns 39.3701
 */
export function metersToInches(meters: number): number {
  return meters * 39.3701;
}

/**
 * Converts inches to meters
 * @param inches - Length in inches
 * @returns Length in meters
 * @example inchesToMeters(39.3701) // returns 1
 */
export function inchesToMeters(inches: number): number {
  return inches / 39.3701;
}

/**
 * Converts kilometers to miles
 * @param kilometers - Distance in kilometers
 * @returns Distance in miles
 * @example kilometersToMiles(1) // returns 0.621371
 */
export function kilometersToMiles(kilometers: number): number {
  return kilometers * 0.621371;
}

/**
 * Converts miles to kilometers
 * @param miles - Distance in miles
 * @returns Distance in kilometers
 * @example milesToKilometers(1) // returns 1.60934
 */
export function milesToKilometers(miles: number): number {
  return miles * 1.60934;
}

// Weight conversions
/**
 * Converts kilograms to pounds
 * @param kilograms - Weight in kilograms
 * @returns Weight in pounds
 * @example kilogramsToPounds(1) // returns 2.20462
 */
export function kilogramsToPounds(kilograms: number): number {
  return kilograms * 2.20462;
}

/**
 * Converts pounds to kilograms
 * @param pounds - Weight in pounds
 * @returns Weight in kilograms
 * @example poundsToKilograms(2.20462) // returns 1
 */
export function poundsToKilograms(pounds: number): number {
  return pounds / 2.20462;
}

/**
 * Converts grams to ounces
 * @param grams - Weight in grams
 * @returns Weight in ounces
 * @example gramsToOunces(28.3495) // returns 1
 */
export function gramsToOunces(grams: number): number {
  return grams / 28.3495;
}

/**
 * Converts ounces to grams
 * @param ounces - Weight in ounces
 * @returns Weight in grams
 * @example ouncesToGrams(1) // returns 28.3495
 */
export function ouncesToGrams(ounces: number): number {
  return ounces * 28.3495;
}

// Volume conversions
/**
 * Converts liters to gallons (US)
 * @param liters - Volume in liters
 * @returns Volume in US gallons
 * @example litersToGallons(1) // returns 0.264172
 */
export function litersToGallons(liters: number): number {
  return liters * 0.264172;
}

/**
 * Converts gallons (US) to liters
 * @param gallons - Volume in US gallons
 * @returns Volume in liters
 * @example gallonsToLiters(1) // returns 3.78541
 */
export function gallonsToLiters(gallons: number): number {
  return gallons * 3.78541;
}

/**
 * Converts milliliters to fluid ounces (US)
 * @param milliliters - Volume in milliliters
 * @returns Volume in US fluid ounces
 * @example millilitersToFluidOunces(29.5735) // returns 1
 */
export function millilitersToFluidOunces(milliliters: number): number {
  return milliliters / 29.5735;
}

/**
 * Converts fluid ounces (US) to milliliters
 * @param fluidOunces - Volume in US fluid ounces
 * @returns Volume in milliliters
 * @example fluidOuncesToMilliliters(1) // returns 29.5735
 */
export function fluidOuncesToMilliliters(fluidOunces: number): number {
  return fluidOunces * 29.5735;
}

// Area conversions
/**
 * Converts square meters to square feet
 * @param squareMeters - Area in square meters
 * @returns Area in square feet
 * @example squareMetersToSquareFeet(1) // returns 10.7639
 */
export function squareMetersToSquareFeet(squareMeters: number): number {
  return squareMeters * 10.7639;
}

/**
 * Converts square feet to square meters
 * @param squareFeet - Area in square feet
 * @returns Area in square meters
 * @example squareFeetToSquareMeters(10.7639) // returns 1
 */
export function squareFeetToSquareMeters(squareFeet: number): number {
  return squareFeet / 10.7639;
}

/**
 * Converts acres to square meters
 * @param acres - Area in acres
 * @returns Area in square meters
 * @example acresToSquareMeters(1) // returns 4046.86
 */
export function acresToSquareMeters(acres: number): number {
  return acres * 4046.86;
}

/**
 * Converts square meters to acres
 * @param squareMeters - Area in square meters
 * @returns Area in acres
 * @example squareMetersToAcres(4046.86) // returns 1
 */
export function squareMetersToAcres(squareMeters: number): number {
  return squareMeters / 4046.86;
}

// Energy conversions
/**
 * Converts joules to calories
 * @param joules - Energy in joules
 * @returns Energy in calories
 * @example joulesToCalories(4.184) // returns 1
 */
export function joulesToCalories(joules: number): number {
  return joules / 4.184;
}

/**
 * Converts calories to joules
 * @param calories - Energy in calories
 * @returns Energy in joules
 * @example caloriesToJoules(1) // returns 4.184
 */
export function caloriesToJoules(calories: number): number {
  return calories * 4.184;
}

/**
 * Converts kilowatt-hours to joules
 * @param kWh - Energy in kilowatt-hours
 * @returns Energy in joules
 * @example kWhToJoules(1) // returns 3600000
 */
export function kWhToJoules(kWh: number): number {
  return kWh * 3600000;
}

/**
 * Converts joules to kilowatt-hours
 * @param joules - Energy in joules
 * @returns Energy in kilowatt-hours
 * @example joulesToKWh(3600000) // returns 1
 */
export function joulesToKWh(joules: number): number {
  return joules / 3600000;
}

// Data size conversions
/**
 * Converts bytes to kilobytes
 * @param bytes - Size in bytes
 * @returns Size in kilobytes
 * @example bytesToKB(1024) // returns 1
 */
export function bytesToKB(bytes: number): number {
  return bytes / 1024;
}

/**
 * Converts kilobytes to bytes
 * @param kilobytes - Size in kilobytes
 * @returns Size in bytes
 * @example kbToBytes(1) // returns 1024
 */
export function kbToBytes(kilobytes: number): number {
  return kilobytes * 1024;
}

/**
 * Converts bytes to megabytes
 * @param bytes - Size in bytes
 * @returns Size in megabytes
 * @example bytesToMB(1048576) // returns 1
 */
export function bytesToMB(bytes: number): number {
  return bytes / (1024 * 1024);
}

/**
 * Converts megabytes to bytes
 * @param megabytes - Size in megabytes
 * @returns Size in bytes
 * @example mbToBytes(1) // returns 1048576
 */
export function mbToBytes(megabytes: number): number {
  return megabytes * 1024 * 1024;
}

/**
 * Converts bytes to gigabytes
 * @param bytes - Size in bytes
 * @returns Size in gigabytes
 * @example bytesToGB(1073741824) // returns 1
 */
export function bytesToGB(bytes: number): number {
  return bytes / (1024 * 1024 * 1024);
}

/**
 * Converts gigabytes to bytes
 * @param gigabytes - Size in gigabytes
 * @returns Size in bytes
 * @example gbToBytes(1) // returns 1073741824
 */
export function gbToBytes(gigabytes: number): number {
  return gigabytes * 1024 * 1024 * 1024;
}

/**
 * Converts bytes to human readable format
 * @param bytes - Size in bytes
 * @param decimals - Number of decimal places
 * @returns Human readable size string
 * @example bytesToHuman(1024) // returns "1.00 KB"
 * @example bytesToHuman(1536, 1) // returns "1.5 KB"
 */
export function bytesToHuman(bytes: number, decimals: number = 2): string {
  if (bytes === 0) return '0 Bytes';

  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];

  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
}
