/**
 * Clipboard Operations Module
 * Handles copying text to the system clipboard with fallback support
 */

/**
 * Copy text to the system clipboard
 * Uses the modern Clipboard API with fallback for older browsers
 * @param {string} text - The text to copy to clipboard
 * @returns {Promise<boolean>} Promise that resolves to true if successful, false otherwise
 */
export async function copy(text) {
  // Validate input
  if (typeof text !== 'string') {
    console.error('Clipboard copy failed: input must be a string');
    return false;
  }

  // Try modern Clipboard API first
  if (navigator.clipboard && navigator.clipboard.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (error) {
      // Permission denied or other error - try fallback
      console.warn('Clipboard API failed, trying fallback:', error.message);
      return fallbackCopy(text);
    }
  } else {
    // Clipboard API not available - use fallback
    return fallbackCopy(text);
  }
}

/**
 * Fallback copy method for browsers without Clipboard API support
 * Uses the older document.execCommand approach
 * @param {string} text - The text to copy to clipboard
 * @returns {boolean} True if successful, false otherwise
 */
function fallbackCopy(text) {
  try {
    // Create a temporary textarea element
    const textarea = document.createElement('textarea');
    
    // Set properties to make it invisible and prevent scrolling
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.top = '0';
    textarea.style.left = '0';
    textarea.style.width = '2em';
    textarea.style.height = '2em';
    textarea.style.padding = '0';
    textarea.style.border = 'none';
    textarea.style.outline = 'none';
    textarea.style.boxShadow = 'none';
    textarea.style.background = 'transparent';
    textarea.setAttribute('readonly', '');
    
    // Add to document
    document.body.appendChild(textarea);
    
    // Select the text
    textarea.select();
    textarea.setSelectionRange(0, text.length);
    
    // Try to copy using execCommand
    const successful = document.execCommand('copy');
    
    // Remove the temporary element
    document.body.removeChild(textarea);
    
    return successful;
  } catch (error) {
    console.error('Fallback copy failed:', error.message);
    return false;
  }
}
