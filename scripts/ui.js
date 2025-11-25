/**
 * UI State Management Module
 * Handles UI element updates, button states, error/success messages
 */

/**
 * Enable a button element
 * @param {HTMLButtonElement} button - The button element to enable
 */
export function enableButton(button) {
  if (button) {
    button.disabled = false;
  }
}

/**
 * Disable a button element
 * @param {HTMLButtonElement} button - The button element to disable
 */
export function disableButton(button) {
  if (button) {
    button.disabled = true;
  }
}

/**
 * Enable multiple buttons at once
 * @param {HTMLButtonElement[]} buttons - Array of button elements to enable
 */
export function enableButtons(buttons) {
  buttons.forEach(button => enableButton(button));
}

/**
 * Disable multiple buttons at once
 * @param {HTMLButtonElement[]} buttons - Array of button elements to disable
 */
export function disableButtons(buttons) {
  buttons.forEach(button => disableButton(button));
}

/**
 * Display an error message to the user
 * @param {HTMLElement} container - The error container element
 * @param {string} message - The error message to display
 * @param {number|null} line - Optional line number where error occurred
 * @param {number|null} column - Optional column number where error occurred
 */
export function showError(container, message, line = null, column = null) {
  if (!container) return;
  
  let errorText = message;
  
  // Add line and column information if available
  if (line !== null && column !== null) {
    errorText += ` at line ${line}, column ${column}`;
  } else if (line !== null) {
    errorText += ` at line ${line}`;
  }
  
  container.textContent = errorText;
  container.style.display = 'block';
  container.classList.add('visible');
}

/**
 * Hide/dismiss the error message
 * @param {HTMLElement} container - The error container element
 */
export function hideError(container) {
  if (!container) return;
  
  container.textContent = '';
  container.style.display = 'none';
  container.classList.remove('visible');
}

/**
 * Display a success message with auto-hide after specified duration
 * @param {HTMLElement} container - The success message container element
 * @param {string} message - The success message to display
 * @param {number} duration - Duration in milliseconds before auto-hide (default: 2000ms)
 * @returns {number} Timeout ID that can be used to cancel the auto-hide
 */
export function showSuccess(container, message, duration = 2000) {
  if (!container) return null;
  
  container.textContent = message;
  container.style.display = 'block';
  container.classList.add('visible');
  
  // Auto-hide after specified duration
  const timeoutId = setTimeout(() => {
    hideSuccess(container);
  }, duration);
  
  return timeoutId;
}

/**
 * Hide/dismiss the success message
 * @param {HTMLElement} container - The success message container element
 */
export function hideSuccess(container) {
  if (!container) return;
  
  container.textContent = '';
  container.style.display = 'none';
  container.classList.remove('visible');
}

/**
 * Clear the output display area
 * @param {HTMLElement} outputElement - The output display element
 */
export function clearOutput(outputElement) {
  if (outputElement) {
    outputElement.innerHTML = '';
  }
}

/**
 * Update the output display with formatted/highlighted content
 * @param {HTMLElement} outputElement - The output display element
 * @param {string} content - The content to display (can be HTML)
 */
export function updateOutput(outputElement, content) {
  if (outputElement) {
    outputElement.innerHTML = content;
  }
}

/**
 * Add error styling to an element (e.g., red border on input)
 * @param {HTMLElement} element - The element to add error styling to
 */
export function addErrorStyling(element) {
  if (element) {
    element.classList.add('error');
  }
}

/**
 * Remove error styling from an element
 * @param {HTMLElement} element - The element to remove error styling from
 */
export function removeErrorStyling(element) {
  if (element) {
    element.classList.remove('error');
  }
}
