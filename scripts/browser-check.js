/**
 * Browser Compatibility Check Module
 * Detects browser capabilities and shows warnings for unsupported features
 */

/**
 * Check if the browser supports all required features
 * @returns {Object} Object containing support status and missing features
 */
export function checkBrowserCompatibility() {
  const missingFeatures = [];
  const warnings = [];

  // Check for ES6 module support (if this runs, modules are supported)
  // This is implicit - if the script loads, modules work

  // Check for Clipboard API (not critical, we have fallback)
  if (!navigator.clipboard || !navigator.clipboard.writeText) {
    warnings.push('Clipboard API not available - using fallback method');
  }

  // Check for JSON.parse (should be universal in modern browsers)
  if (typeof JSON === 'undefined' || typeof JSON.parse !== 'function') {
    missingFeatures.push('JSON.parse');
  }

  // Check for localStorage (used for potential future features)
  try {
    const testKey = '__browser_test__';
    localStorage.setItem(testKey, 'test');
    localStorage.removeItem(testKey);
  } catch (e) {
    warnings.push('localStorage not available - some features may be limited');
  }

  // Check for CSS Grid support (only in browser environment)
  if (typeof CSS !== 'undefined' && CSS.supports) {
    if (!CSS.supports('display', 'grid')) {
      warnings.push('CSS Grid not supported - layout may not work correctly');
    }

    // Check for CSS Custom Properties
    if (!CSS.supports('--test', '0')) {
      warnings.push('CSS Custom Properties not supported - styling may be incorrect');
    }
  }

  return {
    isSupported: missingFeatures.length === 0,
    missingFeatures,
    warnings,
    browserInfo: getBrowserInfo()
  };
}

/**
 * Get browser information
 * @returns {Object} Browser name and version info
 */
export function getBrowserInfo() {
  const ua = navigator.userAgent;
  let browserName = 'Unknown';
  let browserVersion = 'Unknown';

  // Detect browser
  if (ua.indexOf('Firefox') > -1) {
    browserName = 'Firefox';
    const match = ua.match(/Firefox\/(\d+)/);
    if (match) browserVersion = match[1];
  } else if (ua.indexOf('Edg') > -1) {
    browserName = 'Edge';
    const match = ua.match(/Edg\/(\d+)/);
    if (match) browserVersion = match[1];
  } else if (ua.indexOf('Chrome') > -1) {
    browserName = 'Chrome';
    const match = ua.match(/Chrome\/(\d+)/);
    if (match) browserVersion = match[1];
  } else if (ua.indexOf('Safari') > -1) {
    browserName = 'Safari';
    const match = ua.match(/Version\/(\d+)/);
    if (match) browserVersion = match[1];
  }

  // Detect mobile
  const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua);

  return {
    name: browserName,
    version: browserVersion,
    isMobile,
    userAgent: ua
  };
}

/**
 * Display browser compatibility warning if needed
 * @param {Object} compatibilityResult - Result from checkBrowserCompatibility()
 */
export function showCompatibilityWarning(compatibilityResult) {
  if (!compatibilityResult.isSupported) {
    const message = `Your browser is missing required features: ${compatibilityResult.missingFeatures.join(', ')}. The application may not work correctly.`;
    console.error('Browser Compatibility Error:', message);
    alert(message);
    return;
  }

  // Log warnings to console (don't show alert for warnings)
  if (compatibilityResult.warnings.length > 0) {
    console.warn('Browser Compatibility Warnings:', compatibilityResult.warnings);
  }

  // Log browser info
  const info = compatibilityResult.browserInfo;
  console.log(`Browser: ${info.name} ${info.version} ${info.isMobile ? '(Mobile)' : '(Desktop)'}`);
}

/**
 * Test if clipboard fallback is needed
 * @returns {boolean} True if fallback is needed
 */
export function needsClipboardFallback() {
  return !navigator.clipboard || !navigator.clipboard.writeText;
}
