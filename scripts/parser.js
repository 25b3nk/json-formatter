/**
 * JSON Parser Module
 * Handles JSON parsing, validation, and error extraction
 */

/**
 * Parse JSON input and return a structured result
 * @param {string} input - The JSON string to parse
 * @returns {ParseResult} Object containing success status, data, or error
 */
export function parse(input) {
  // Handle edge cases: empty input, null, undefined
  if (input === null || input === undefined || input === '') {
    return {
      success: false,
      error: {
        message: 'Input is empty',
        line: null,
        column: null
      }
    };
  }

  // Handle non-string inputs
  if (typeof input !== 'string') {
    return {
      success: false,
      error: {
        message: 'Input must be a string',
        line: null,
        column: null
      }
    };
  }

  // Handle very large inputs (1MB limit = 1,000,000 characters)
  const MAX_INPUT_LENGTH = 1000000;
  if (input.length > MAX_INPUT_LENGTH) {
    return {
      success: false,
      error: {
        message: `Input is too large (${input.length.toLocaleString()} characters). Maximum allowed is ${MAX_INPUT_LENGTH.toLocaleString()} characters (1MB)`,
        line: null,
        column: null
      }
    };
  }

  try {
    const data = JSON.parse(input);
    return {
      success: true,
      data: data
    };
  } catch (error) {
    return {
      success: false,
      error: extractError(error, input)
    };
  }
}

/**
 * Validate JSON input without returning parsed data
 * @param {string} input - The JSON string to validate
 * @returns {ValidationResult} Object containing validity status and optional error
 */
export function validate(input) {
  const result = parse(input);
  
  if (result.success) {
    return {
      isValid: true
    };
  } else {
    return {
      isValid: false,
      error: result.error
    };
  }
}

/**
 * Extract error information from JSON.parse() exception
 * @param {Error} error - The error thrown by JSON.parse()
 * @param {string} input - The original input string
 * @returns {ParseError} Structured error object
 */
function extractError(error, input) {
  const message = error.message;
  
  // Try to extract line and column information from error message
  // Different browsers format errors differently
  let line = null;
  let column = null;
  
  // Chrome/V8 format: "Unexpected token } in JSON at position 45"
  const positionMatch = message.match(/at position (\d+)/);
  if (positionMatch) {
    const position = parseInt(positionMatch[1], 10);
    const lineCol = getLineAndColumn(input, position);
    line = lineCol.line;
    column = lineCol.column;
  }
  
  // Firefox format: "JSON.parse: unexpected character at line 2 column 5"
  const firefoxMatch = message.match(/line (\d+) column (\d+)/);
  if (firefoxMatch) {
    line = parseInt(firefoxMatch[1], 10);
    column = parseInt(firefoxMatch[2], 10);
  }
  
  return {
    message: cleanErrorMessage(message),
    line: line,
    column: column
  };
}

/**
 * Convert character position to line and column numbers
 * @param {string} input - The input string
 * @param {number} position - Character position
 * @returns {{line: number, column: number}} Line and column numbers (1-indexed)
 */
function getLineAndColumn(input, position) {
  const lines = input.substring(0, position).split('\n');
  return {
    line: lines.length,
    column: lines[lines.length - 1].length + 1
  };
}

/**
 * Clean up error message for user display
 * @param {string} message - Raw error message
 * @returns {string} Cleaned error message
 */
function cleanErrorMessage(message) {
  // Remove "JSON.parse: " prefix if present
  return message.replace(/^JSON\.parse:\s*/i, '')
                .replace(/^Unexpected /i, 'Unexpected ');
}
