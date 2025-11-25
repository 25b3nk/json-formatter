/**
 * Main Application Controller
 * Wires together all modules and handles user interactions
 */

import { parse } from './parser.js';
import { format, minify } from './formatter.js';
import { highlight } from './highlighter.js';
import { copy } from './clipboard.js';
import {
  enableButton,
  disableButton,
  enableButtons,
  disableButtons,
  showError,
  hideError,
  showSuccess,
  clearOutput,
  updateOutput,
  addErrorStyling,
  removeErrorStyling
} from './ui.js';
import { checkBrowserCompatibility, showCompatibilityWarning } from './browser-check.js';

// Configuration
const CONFIG = {
  debounceDelay: 300, // ms
  successMessageDuration: 2000 // ms
};

// Application state
let currentParsedData = null;
let currentFormattedOutput = '';
let debounceTimer = null;

// DOM elements
let inputElement;
let outputElement;
let formatButton;
let minifyButton;
let copyButton;
let clearButton;
let errorContainer;
let successContainer;

/**
 * Initialize the application
 */
function init() {
  // Check browser compatibility
  const compatibility = checkBrowserCompatibility();
  showCompatibilityWarning(compatibility);

  // Get DOM elements
  inputElement = document.getElementById('json-input');
  outputElement = document.getElementById('json-output');
  formatButton = document.getElementById('format-btn');
  minifyButton = document.getElementById('minify-btn');
  copyButton = document.getElementById('copy-btn');
  clearButton = document.getElementById('clear-btn');
  errorContainer = document.getElementById('error-container');
  successContainer = document.getElementById('success-container');

  // Verify all elements exist
  if (!inputElement || !outputElement || !formatButton || !minifyButton || 
      !copyButton || !clearButton || !errorContainer || !successContainer) {
    console.error('Failed to initialize: Required DOM elements not found');
    return;
  }

  // Set up event listeners
  setupEventListeners();

  // Initialize button states
  updateButtonStates();
}

/**
 * Set up all event listeners
 */
function setupEventListeners() {
  // Input event with debouncing
  inputElement.addEventListener('input', handleInputChange);

  // Button click events
  formatButton.addEventListener('click', handleFormat);
  minifyButton.addEventListener('click', handleMinify);
  copyButton.addEventListener('click', handleCopy);
  clearButton.addEventListener('click', handleClear);

  // Keyboard shortcuts
  document.addEventListener('keydown', handleKeyboardShortcuts);
}

/**
 * Handle input changes with debouncing
 */
function handleInputChange() {
  // Clear any existing debounce timer
  if (debounceTimer) {
    clearTimeout(debounceTimer);
  }

  // Set new debounce timer
  debounceTimer = setTimeout(() => {
    processInput();
  }, CONFIG.debounceDelay);
}

/**
 * Process the current input value
 */
function processInput() {
  const inputValue = inputElement.value.trim();

  // Hide any previous errors
  hideError(errorContainer);
  removeErrorStyling(inputElement);

  // Handle empty input - show helpful placeholder message
  if (inputValue === '') {
    currentParsedData = null;
    currentFormattedOutput = '';
    clearOutput(outputElement);
    // Show placeholder message in output area
    outputElement.innerHTML = '<div class="placeholder-message">Formatted JSON will appear here...</div>';
    updateButtonStates();
    return;
  }

  // Parse the input
  const parseResult = parse(inputValue);

  if (parseResult.success) {
    // Valid JSON - format and display
    currentParsedData = parseResult.data;
    const formatted = format(currentParsedData);
    currentFormattedOutput = formatted;
    
    // Apply syntax highlighting
    const highlighted = highlight(formatted);
    updateOutput(outputElement, highlighted);

    // Remove error styling
    removeErrorStyling(inputElement);
  } else {
    // Invalid JSON - show error
    currentParsedData = null;
    currentFormattedOutput = '';
    clearOutput(outputElement);
    
    // Display error message
    const error = parseResult.error;
    showError(errorContainer, error.message, error.line, error.column);
    addErrorStyling(inputElement);
  }

  // Update button states based on validity
  updateButtonStates();
}

/**
 * Handle format button click
 */
function handleFormat() {
  const inputValue = inputElement.value.trim();

  if (inputValue === '') {
    return;
  }

  // Parse and format
  const parseResult = parse(inputValue);

  if (parseResult.success) {
    currentParsedData = parseResult.data;
    const formatted = format(currentParsedData);
    currentFormattedOutput = formatted;
    
    // Apply syntax highlighting
    const highlighted = highlight(formatted);
    updateOutput(outputElement, highlighted);

    // Clear any errors
    hideError(errorContainer);
    removeErrorStyling(inputElement);
  } else {
    // Show error
    const error = parseResult.error;
    showError(errorContainer, error.message, error.line, error.column);
    addErrorStyling(inputElement);
    
    currentParsedData = null;
    currentFormattedOutput = '';
    clearOutput(outputElement);
  }

  updateButtonStates();
}

/**
 * Handle minify button click
 */
function handleMinify() {
  if (!currentParsedData) {
    return;
  }

  // Minify the current parsed data
  const minified = minify(currentParsedData);
  currentFormattedOutput = minified;

  // Apply syntax highlighting to minified output
  const highlighted = highlight(minified);
  updateOutput(outputElement, highlighted);
}

/**
 * Handle copy button click
 */
async function handleCopy() {
  if (currentFormattedOutput === '') {
    return;
  }

  // Copy to clipboard
  const success = await copy(currentFormattedOutput);

  if (success) {
    showSuccess(successContainer, 'Copied to clipboard!', CONFIG.successMessageDuration);
  } else {
    showError(errorContainer, 'Failed to copy to clipboard. Please try selecting and copying manually.');
  }
}

/**
 * Handle clear button click
 */
function handleClear() {
  // Clear input
  inputElement.value = '';

  // Clear output and show placeholder
  clearOutput(outputElement);
  outputElement.innerHTML = '<div class="placeholder-message">Formatted JSON will appear here...</div>';

  // Clear state
  currentParsedData = null;
  currentFormattedOutput = '';

  // Hide error and success messages
  hideError(errorContainer);
  removeErrorStyling(inputElement);

  // Update button states
  updateButtonStates();

  // Return focus to input
  inputElement.focus();
}

/**
 * Handle keyboard shortcuts
 */
function handleKeyboardShortcuts(event) {
  // Ctrl+Enter or Cmd+Enter: Format
  if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
    event.preventDefault();
    handleFormat();
  }

  // Ctrl+K or Cmd+K: Clear
  if ((event.ctrlKey || event.metaKey) && event.key === 'k') {
    event.preventDefault();
    handleClear();
  }
}

/**
 * Update button states based on current application state
 */
function updateButtonStates() {
  const hasInput = inputElement.value.trim() !== '';
  const hasValidData = currentParsedData !== null;
  const hasOutput = currentFormattedOutput !== '';

  // Format button: enabled when there's input
  if (hasInput) {
    enableButton(formatButton);
  } else {
    disableButton(formatButton);
  }

  // Minify button: enabled when there's valid parsed data
  if (hasValidData) {
    enableButton(minifyButton);
  } else {
    disableButton(minifyButton);
  }

  // Copy button: enabled when there's output
  if (hasOutput) {
    enableButton(copyButton);
  } else {
    disableButton(copyButton);
  }

  // Clear button: always enabled (as per requirements 5.4)
  enableButton(clearButton);
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
