# JSON Formatter & Validator

A fast, elegant, client-side JSON formatter and validator that works entirely in your browser. No data is sent to any server - everything happens locally.

## Features

- ✨ **Instant Formatting** - Format JSON with proper indentation (2 spaces)
- ✅ **Validation** - Real-time syntax validation with helpful error messages
- 🎨 **Syntax Highlighting** - Color-coded JSON elements for better readability
- 📋 **Copy to Clipboard** - One-click copy with automatic fallback support
- 🗜️ **Minify** - Remove all whitespace for compact JSON
- ⌨️ **Keyboard Shortcuts** - Ctrl/Cmd+Enter to format, Ctrl/Cmd+K to clear
- 📱 **Responsive Design** - Works beautifully on desktop, tablet, and mobile
- 🔒 **Privacy First** - All processing happens in your browser, no data sent to servers
- 🌐 **Works Offline** - No internet connection required after initial load

## Browser Support

### Fully Supported Browsers

| Browser | Minimum Version | Notes |
|---------|----------------|-------|
| Chrome | 60+ | Full support including Clipboard API |
| Firefox | 60+ | Full support including Clipboard API |
| Safari | 12+ | Full support (regex fix applied for older versions) |
| Edge | 79+ | Chromium-based Edge fully supported |
| iOS Safari | 12+ | Full mobile support with touch optimization |
| Chrome Android | 60+ | Full mobile support |

### Features by Browser

✅ **All Modern Browsers**:
- JSON parsing and formatting
- Syntax highlighting (Safari 12+ with compatibility fix)
- Error handling with line/column numbers
- Responsive layout
- Keyboard shortcuts
- Offline functionality

✅ **Clipboard Support**:
- Modern browsers: Native Clipboard API
- Older browsers: Automatic fallback to `document.execCommand`
- Both methods tested and working

❌ **Not Supported**:
- Internet Explorer 11 and below (end-of-life)
- Very old mobile browsers (pre-2018)

## Quick Start

1. Open `index.html` in any modern web browser
2. Paste your JSON into the input area
3. See formatted, syntax-highlighted output instantly
4. Use buttons or keyboard shortcuts to format, minify, copy, or clear

## Keyboard Shortcuts

- **Format**: `Ctrl+Enter` (Windows/Linux) or `Cmd+Enter` (Mac)
- **Clear**: `Ctrl+K` (Windows/Linux) or `Cmd+K` (Mac)

## Usage Examples

### Format JSON
```
Input:  {"name":"John","age":30,"city":"New York"}
Output: {
          "name": "John",
          "age": 30,
          "city": "New York"
        }
```

### Validate JSON
Invalid JSON will show helpful error messages:
```
Input:  {"name": "John", "age": 30,}
Error:  Unexpected token } at line 1, column 27
```

### Minify JSON
```
Input:  {
          "name": "John",
          "age": 30
        }
Output: {"name":"John","age":30}
```

## Technical Details

### Architecture
- **Pure JavaScript** - No frameworks or dependencies
- **Modular Design** - Separate modules for parsing, formatting, highlighting, etc.
- **ES6 Modules** - Modern JavaScript with clean imports/exports
- **Responsive CSS** - Mobile-first design with CSS Grid and Flexbox

### File Structure
```
json-formatter/
├── index.html              # Main HTML structure
├── scripts/
│   ├── main.js            # Application controller
│   ├── parser.js          # JSON parsing and validation
│   ├── formatter.js       # Formatting and minification
│   ├── highlighter.js     # Syntax highlighting
│   ├── clipboard.js       # Clipboard operations with fallback
│   ├── ui.js              # UI state management
│   └── browser-check.js   # Browser compatibility detection
├── styles/
│   ├── main.css           # Core styles
│   ├── syntax.css         # Syntax highlighting colors
│   └── responsive.css     # Responsive layout
└── tests/                 # Comprehensive test suite
```

### Testing
- **Unit Tests** - Test individual components
- **Property-Based Tests** - Verify correctness properties with fast-check
- **Integration Tests** - Test complete workflows
- **Cross-Browser Tests** - Manual testing across all supported browsers

Run tests:
```bash
npm test
```

## Privacy & Security

- ✅ **No Server Communication** - All processing happens in your browser
- ✅ **No Data Collection** - We don't collect, store, or transmit any data
- ✅ **No External Dependencies** - No CDNs or third-party scripts
- ✅ **XSS Protection** - All output is properly escaped
- ✅ **Safe Parsing** - Uses native `JSON.parse()`, no `eval()`

## Performance

- ⚡ **Fast** - Formats JSON within 500ms
- 📊 **Handles Large Files** - Supports JSON up to 1MB
- 🎯 **Debounced Input** - Efficient processing with 300ms debounce
- 💾 **Lightweight** - No heavy frameworks, minimal footprint

## Accessibility

- ♿ **WCAG AA Compliant** - Sufficient color contrast
- ⌨️ **Keyboard Navigation** - Full keyboard support
- 🔊 **Screen Reader Friendly** - Proper ARIA labels and live regions
- 🎯 **Focus Management** - Clear focus indicators

## Development

### Prerequisites
- Node.js 14+ (for running tests)
- Modern web browser

### Setup
```bash
# Install dependencies
npm install

# Run tests
npm test

# Open in browser
open index.html
```

### Browser Compatibility Testing
See [CROSS_BROWSER_TESTING_GUIDE.md](CROSS_BROWSER_TESTING_GUIDE.md) for detailed testing instructions.

## Documentation

- [Browser Compatibility Report](BROWSER_COMPATIBILITY.md) - Detailed compatibility analysis
- [Cross-Browser Testing Guide](CROSS_BROWSER_TESTING_GUIDE.md) - Manual testing procedures
- [Requirements](/.kiro/specs/json-formatter/requirements.md) - Feature requirements
- [Design Document](/.kiro/specs/json-formatter/design.md) - Technical design and architecture

## Known Limitations

1. **Maximum Input Size**: 1MB (1,000,000 characters)
2. **IE11 Not Supported**: Uses modern JavaScript features
3. **Older Safari**: Syntax highlighting works with compatibility fix applied

## Contributing

This is a learning project demonstrating:
- Spec-driven development
- Property-based testing
- Cross-browser compatibility
- Accessibility best practices
- Privacy-first design

## License

MIT License - Feel free to use this code for learning or in your own projects.

## Changelog

### Version 1.0.0
- ✅ Initial release
- ✅ JSON formatting with 2-space indentation
- ✅ Real-time validation with error messages
- ✅ Syntax highlighting for all JSON types
- ✅ Clipboard operations with fallback
- ✅ Minify functionality
- ✅ Keyboard shortcuts
- ✅ Responsive design
- ✅ Cross-browser compatibility (Chrome, Firefox, Safari, Edge)
- ✅ Mobile support (iOS Safari, Chrome Android)
- ✅ Comprehensive test suite
- ✅ Browser compatibility detection
