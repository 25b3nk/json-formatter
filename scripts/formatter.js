/**
 * JSON Formatter Module
 * Handles JSON formatting and minification
 */

/**
 * Format JSON data with consistent 2-space indentation
 * @param {any} data - The parsed JSON data to format
 * @returns {string} Formatted JSON string with 2-space indentation
 */
export function format(data) {
  // Use JSON.stringify with 2-space indentation
  return JSON.stringify(data, null, 2);
}

/**
 * Minify JSON data by removing all unnecessary whitespace
 * @param {any} data - The parsed JSON data to minify
 * @returns {string} Minified JSON string with no unnecessary whitespace
 */
export function minify(data) {
  // Use JSON.stringify with no indentation to remove whitespace
  return JSON.stringify(data);
}
