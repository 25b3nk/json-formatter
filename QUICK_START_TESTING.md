# Quick Start - Cross-Browser Testing

## Immediate Testing Steps

### 1. Open the Application
Simply open `index.html` in any modern browser:
- Double-click the file, or
- Right-click → Open with → [Your Browser], or
- Drag and drop into browser window

### 2. Quick Functionality Test (2 minutes)

**Test JSON**:
```json
{"name":"Test","age":30,"active":true,"tags":["a","b"],"data":null}
```

**Steps**:
1. ✅ Paste the JSON above into the input area
2. ✅ Verify it formats automatically with proper indentation
3. ✅ Verify syntax highlighting (colors on keys, values, etc.)
4. ✅ Click "Copy" button
5. ✅ Paste into a text editor to verify clipboard works
6. ✅ Click "Minify" button
7. ✅ Verify JSON is on one line
8. ✅ Click "Clear" button
9. ✅ Verify both areas are cleared

### 3. Test Invalid JSON
```json
{"name": "test", "age": 30,}
```

**Expected**: Red error message showing "Unexpected token" with line/column

### 4. Test Keyboard Shortcuts
- Press `Ctrl+Enter` (or `Cmd+Enter` on Mac) → Should format
- Press `Ctrl+K` (or `Cmd+K` on Mac) → Should clear

### 5. Test Responsive Layout
- Resize browser window to narrow (< 768px)
- Verify input and output stack vertically
- Resize to wide (> 768px)
- Verify input and output are side-by-side

## Browser-Specific Testing

### Chrome/Edge
1. Open DevTools (F12)
2. Check Console tab - should see browser info log
3. No errors should appear
4. Test clipboard - should use Clipboard API

### Firefox
1. Open DevTools (F12)
2. Check Console tab - should see browser info log
3. Test with Firefox-specific JSON errors
4. Clipboard should work (may ask for permission)

### Safari
1. Open Web Inspector (Cmd+Option+I)
2. Check Console - should see browser info
3. Test syntax highlighting (regex fix applied)
4. Use Cmd+Enter and Cmd+K shortcuts

### Mobile (iOS Safari / Chrome Android)
1. Transfer files to device or use local server
2. Open in mobile browser
3. Test touch interactions
4. Verify vertical layout
5. Test clipboard on mobile

## Test Clipboard Fallback

### Option 1: Use Test Page
1. Open `test-clipboard-fallback.html`
2. Click each test button
3. Verify all methods work

### Option 2: Manual Test
1. Open browser DevTools Console
2. Type: `delete navigator.clipboard`
3. Try copying in the main app
4. Should still work using fallback

## Verify Browser Compatibility

### Check Console on Load
You should see:
```
Browser: [Name] [Version] (Desktop/Mobile)
```

### Check for Warnings
If you see warnings, they're informational only:
- "Clipboard API not available" → Fallback will be used
- "CSS Grid not supported" → Very old browser

### Check for Errors
If you see errors:
- "Required DOM elements not found" → File structure issue
- "Failed to load module" → Check file paths

## Common Issues and Solutions

### Issue: Clipboard doesn't work
**Solution**: 
- Modern browsers require HTTPS for Clipboard API
- Fallback should work automatically
- Test with `test-clipboard-fallback.html`

### Issue: Syntax highlighting not working
**Solution**:
- Check browser version (Safari 12+ required)
- Check Console for JavaScript errors
- Regex fix should handle Safari < 16.4

### Issue: Layout broken on mobile
**Solution**:
- Check viewport meta tag is present
- Verify responsive.css is loaded
- Test at 768px breakpoint

### Issue: Keyboard shortcuts don't work
**Solution**:
- Make sure focus is in the application
- On Mac, use Cmd instead of Ctrl
- Check for browser shortcut conflicts

## Performance Check

### Test Large JSON
1. Generate or find a large JSON file (100KB+)
2. Paste into input
3. Should format within 500ms
4. No browser freezing

### Test Rapid Input
1. Type or paste quickly
2. Should debounce (wait 300ms)
3. Not format on every keystroke

## Accessibility Check

### Keyboard Navigation
1. Press Tab repeatedly
2. Should cycle through: input → buttons → output
3. Focus indicators should be visible
4. All features accessible via keyboard

### Screen Reader (Optional)
1. Enable screen reader
2. Navigate through app
3. Verify labels are announced
4. Verify errors are announced

## Success Criteria

✅ All features work in target browsers  
✅ No console errors  
✅ Clipboard works (API or fallback)  
✅ Responsive layout adapts correctly  
✅ Keyboard shortcuts work  
✅ Error handling works  
✅ Syntax highlighting works  
✅ Performance is acceptable  

## Quick Browser Support Check

| Feature | Chrome | Firefox | Safari | Edge | Mobile |
|---------|--------|---------|--------|------|--------|
| Parsing | ✅ | ✅ | ✅ | ✅ | ✅ |
| Formatting | ✅ | ✅ | ✅ | ✅ | ✅ |
| Highlighting | ✅ | ✅ | ✅ | ✅ | ✅ |
| Clipboard | ✅ | ✅ | ✅ | ✅ | ✅ |
| Responsive | ✅ | ✅ | ✅ | ✅ | ✅ |

## Need More Details?

- **Detailed Testing**: See `CROSS_BROWSER_TESTING_GUIDE.md`
- **Compatibility Info**: See `BROWSER_COMPATIBILITY.md`
- **Fix Summary**: See `CROSS_BROWSER_FIXES_SUMMARY.md`
- **Project Info**: See `README.md`

## Automated Tests

Run all tests:
```bash
npm test
```

Expected output:
```
✓ 30 tests passed
```

## Report Issues

If you find browser-specific issues, note:
1. Browser name and version
2. Operating system
3. Steps to reproduce
4. Expected vs actual behavior
5. Console errors (if any)
