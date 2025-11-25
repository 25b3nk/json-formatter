/**
 * Syntax Highlighter Module
 * Handles syntax highlighting for formatted JSON
 */

/**
 * Apply syntax highlighting to JSON string
 * @param {string} json - The formatted JSON string to highlight
 * @returns {string} HTML string with span elements for syntax highlighting
 */
export function highlight(json) {
  if (!json || typeof json !== 'string') {
    return '';
  }

  // Escape HTML to prevent XSS
  let result = escapeHtml(json);

  // Highlight different JSON elements using regex patterns
  // Order matters: we process from most specific to least specific
  
  // 1. Highlight null values
  result = result.replace(/\bnull\b/g, '<span class="json-null">null</span>');
  
  // 2. Highlight boolean values
  result = result.replace(/\btrue\b/g, '<span class="json-boolean">true</span>');
  result = result.replace(/\bfalse\b/g, '<span class="json-boolean">false</span>');
  
  // 3. Highlight numbers (integers and floats, including negative and scientific notation)
  // Match numbers that are not part of strings (preceded by : or [ or , or whitespace)
  // Rewritten without lookbehind for Safari < 16.4 compatibility
  result = result.replace(/([:,\[\s]|^)(-?\d+\.?\d*(?:[eE][+-]?\d+)?)(?=[,\]\}\s]|$)/g, '$1<span class="json-number">$2</span>');
  
  // 4. Highlight string values (but not keys)
  // Strings that come after : are values
  // Match strings that may contain escaped HTML entities
  result = result.replace(/:\s*(&quot;(?:[^&]|&[^;]*;)*?&quot;)/g, ': <span class="json-string">$1</span>');
  
  // 5. Highlight keys (strings that come before :)
  // Keys are strings followed by a colon
  // Match strings that may contain escaped HTML entities
  result = result.replace(/(&quot;(?:[^&]|&[^;]*;)*?&quot;)\s*:/g, '<span class="json-key">$1</span>:');

  return result;
}

/**
 * Escape HTML special characters to prevent XSS
 * @param {string} text - Text to escape
 * @returns {string} Escaped text
 */
function escapeHtml(text) {
  const htmlEscapes = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  };
  
  return text.replace(/[&<>"']/g, (char) => htmlEscapes[char]);
}
