# Cross-Browser Testing Guide

## Overview
This guide provides instructions for manually testing the JSON Formatter application across different browsers and devices.

## Prerequisites
- Access to multiple browsers (Chrome, Firefox, Safari, Edge)
- Access to mobile devices or browser dev tools for mobile testing
- Test JSON samples (valid and invalid)

## Test JSON Samples

### Valid JSON Sample
```json
{
  "name": "Test User",
  "age": 30,
  "active": true,
  "balance": 1234.56,
  "tags": ["developer", "tester"],
  "address": null,
  "metadata": {
    "created": "2024-01-01",
    "updated": "2024-01-15"
  }
}
```

### Invalid JSON Samples
```
// Missing closing brace
{"name": "test", "age": 30

// Trailing comma
{"name": "test", "age": 30,}

// Single quotes instead of double
{'name': 'test'}

// Unquoted keys
{name: "test"}
```

## Desktop Browser Testing

### Chrome Testing
1. Open `index.html` in Chrome
2. Open DevTools (F12) and check Console for errors
3. Test all features:
   - Paste valid JSON → Verify formatting
   - Paste invalid JSON → Verify error message
   - Click Format button → Verify output
   - Click Minify button → Verify minified output
   - Click Copy button → Verify clipboard (paste in notepad)
   - Click Clear button → Verify both areas cleared
   - Test Ctrl+Enter → Verify formats
   - Test Ctrl+K → Verify clears
4. Test responsive layout:
   - Resize window to < 768px → Verify vertical stack
   - Resize window to > 768px → Verify side-by-side
5. Check syntax highlighting colors are visible

### Firefox Testing
1. Open `index.html` in Firefox
2. Open DevTools (F12) and check Console for errors
3. Repeat all feature tests from Chrome
4. Verify Firefox-specific error messages parse correctly
5. Test clipboard functionality (may require permission)
6. Verify keyboard shortcuts work

### Safari Testing
1. Open `index.html` in Safari
2. Open Web Inspector (Cmd+Option+I) and check Console
3. Repeat all feature tests
4. Test with Cmd+Enter and Cmd+K (Mac shortcuts)
5. Verify syntax highlighting works (regex fix applied)
6. Test clipboard functionality
7. Check responsive layout

### Edge Testing
1. Open `index.html` in Edge
2. Open DevTools (F12) and check Console
3. Repeat all feature tests
4. Verify Chromium-based features work correctly

## Mobile Browser Testing

### iOS Safari Testing
1. Transfer `index.html` and assets to iOS device or use local server
2. Open in Safari on iOS
3. Test features:
   - Tap in input area → Verify keyboard appears
   - Paste JSON → Verify formatting
   - Tap Format button → Verify works
   - Tap Copy button → Verify clipboard
   - Tap Clear button → Verify clears
4. Test responsive layout:
   - Portrait mode → Verify vertical stack
   - Landscape mode → Verify layout adapts
5. Test touch scrolling in both input and output areas
6. Verify syntax highlighting works

### Chrome Android Testing
1. Transfer files to Android device or use local server
2. Open in Chrome on Android
3. Repeat all mobile feature tests
4. Test responsive layout in both orientations
5. Verify touch interactions work smoothly

## Specific Feature Tests

### Clipboard API Fallback Test
**Purpose**: Verify fallback works when Clipboard API is unavailable

**Steps**:
1. Open browser DevTools Console
2. Run: `delete navigator.clipboard`
3. Try copying formatted JSON
4. Verify copy still works using fallback method
5. Paste in another application to confirm

### Syntax Highlighting Test
**Purpose**: Verify all JSON types are highlighted correctly

**Test JSON**:
```json
{
  "string": "value",
  "number": 42,
  "float": 3.14,
  "boolean": true,
  "null": null,
  "array": [1, 2, 3],
  "object": {"nested": "value"}
}
```

**Verify**:
- Keys are colored (e.g., "string", "number")
- String values are colored differently than keys
- Numbers are colored (42, 3.14)
- Booleans are colored (true)
- Null is colored
- Brackets and braces are visible

### Error Handling Test
**Purpose**: Verify errors display correctly across browsers

**Test Cases**:
1. Empty input → "Input is empty"
2. `{"test": }` → Syntax error with position
3. Very large JSON (> 1MB) → Size limit error
4. `{test}` → Unexpected token error

**Verify**:
- Error message displays in red container
- Input area gets red border
- Line/column numbers shown when available
- Error is dismissible when input is corrected

### Responsive Layout Test
**Purpose**: Verify layout adapts to different screen sizes

**Breakpoints to Test**:
- 320px (small phone)
- 375px (iPhone)
- 768px (tablet - breakpoint)
- 1024px (desktop)
- 1400px (large desktop)

**Verify at each breakpoint**:
- Layout is readable and usable
- Buttons are accessible
- Text is not cut off
- Scrolling works in both areas

### Keyboard Shortcuts Test
**Purpose**: Verify keyboard shortcuts work across platforms

**Windows/Linux**:
- Ctrl+Enter → Format
- Ctrl+K → Clear

**Mac**:
- Cmd+Enter → Format
- Cmd+K → Clear

**Verify**:
- Shortcuts work when focus is in input area
- Shortcuts work when focus is on buttons
- Shortcuts don't conflict with browser shortcuts

## Performance Testing

### Large JSON Test
**Purpose**: Verify app handles large JSON files

**Steps**:
1. Generate or find a large JSON file (100KB - 500KB)
2. Paste into input area
3. Verify formatting completes within 500ms
4. Verify syntax highlighting applies
5. Verify no browser freezing or lag
6. Test copy and minify with large JSON

### Rapid Input Test
**Purpose**: Verify debouncing works correctly

**Steps**:
1. Type or paste JSON rapidly
2. Verify formatting doesn't happen on every keystroke
3. Verify formatting happens after 300ms pause
4. Check Console for excessive parse attempts

## Accessibility Testing

### Keyboard Navigation Test
1. Tab through all interactive elements
2. Verify focus indicators are visible
3. Verify tab order is logical (input → buttons → output)
4. Test all features using only keyboard

### Screen Reader Test (Optional)
1. Enable screen reader (NVDA, JAWS, VoiceOver)
2. Navigate through application
3. Verify ARIA labels are announced
4. Verify error messages are announced
5. Verify success messages are announced

## Offline Functionality Test

**Purpose**: Verify app works completely offline

**Steps**:
1. Load application in browser
2. Disconnect from internet
3. Refresh page (should load from cache)
4. Test all features
5. Verify everything works without network

## Browser Console Check

For each browser, verify:
- ✅ No JavaScript errors in Console
- ✅ No CSS errors or warnings
- ✅ No 404 errors for resources
- ✅ No CORS errors
- ✅ No deprecation warnings

## Test Results Template

```
Browser: [Browser Name and Version]
OS: [Operating System]
Date: [Test Date]

Feature Tests:
- [ ] JSON parsing and formatting
- [ ] Invalid JSON error handling
- [ ] Syntax highlighting
- [ ] Copy to clipboard
- [ ] Minify function
- [ ] Clear function
- [ ] Keyboard shortcuts
- [ ] Responsive layout
- [ ] Error messages
- [ ] Success messages

Issues Found:
[List any issues or bugs discovered]

Notes:
[Any additional observations]
```

## Known Limitations

1. **IE11 Not Supported**: Application uses ES6 modules and modern JavaScript features
2. **Safari < 12**: May have issues with some CSS features
3. **Very Old Mobile Browsers**: May not support Clipboard API (fallback available)

## Reporting Issues

When reporting browser-specific issues, include:
1. Browser name and exact version
2. Operating system and version
3. Steps to reproduce
4. Expected behavior
5. Actual behavior
6. Screenshots or console errors
7. Whether issue occurs in other browsers
