/**
 * Integration Tests for JSON Formatter
 * Tests complete user workflows end-to-end by testing the modules together
 * Requirements: 6.1, 6.2, 6.3
 */

import { describe, it, expect } from 'vitest';
import { parse } from '../scripts/parser.js';
import { format, minify } from '../scripts/formatter.js';
import { highlight } from '../scripts/highlighter.js';
import { copy } from '../scripts/clipboard.js';

describe('Integration Tests - Module Integration', () => {

  describe('Workflow 1: Parse → Format → Highlight (Complete Pipeline)', () => {
    it('should process valid JSON through complete pipeline', () => {
      // Requirements: 1.1, 1.2, 1.3, 1.5, 6.1
      const inputJSON = '{"name":"John","age":30,"active":true,"data":null}';
      
      // Step 1: Parse
      const parseResult = parse(inputJSON);
      expect(parseResult.success).toBe(true);
      expect(parseResult.data).toEqual({
        name: "John",
        age: 30,
        active: true,
        data: null
      });
      
      // Step 2: Format
      const formatted = format(parseResult.data);
      expect(formatted).toContain('"name"');
      expect(formatted).toContain('"John"');
      expect(formatted).toContain('  '); // Indentation
      
      // Step 3: Highlight
      const highlighted = highlight(formatted);
      expect(highlighted).toContain('json-key');
      expect(highlighted).toContain('json-string');
      expect(highlighted).toContain('json-number');
      expect(highlighted).toContain('json-boolean');
      expect(highlighted).toContain('json-null');
    });

    it('should handle nested structures through pipeline', () => {
      // Requirements: 1.2, 1.3
      const nestedJSON = '{"user":{"name":"Alice","address":{"city":"NYC","zip":10001}}}';
      
      const parseResult = parse(nestedJSON);
      expect(parseResult.success).toBe(true);
      
      const formatted = format(parseResult.data);
      // Check for proper nesting
      expect(formatted.split('\n').length).toBeGreaterThan(5);
      
      const highlighted = highlight(formatted);
      expect(highlighted).toContain('user');
      expect(highlighted).toContain('address');
      expect(highlighted).toContain('city');
    });
  });

  describe('Workflow 2: Format → Minify Round-trip', () => {
    it('should preserve data through format and minify', () => {
      // Requirements: 1.3, 4.2, 6.1
      const inputJSON = '{"test":123,"array":[1,2,3],"nested":{"key":"value"}}';
      
      const parseResult = parse(inputJSON);
      expect(parseResult.success).toBe(true);
      
      // Format it
      const formatted = format(parseResult.data);
      expect(formatted).toContain('\n');
      expect(formatted).toContain('  ');
      
      // Minify it
      const minified = minify(parseResult.data);
      expect(minified).not.toContain('\n');
      expect(minified).not.toContain('  ');
      
      // Both should parse to same data
      const formattedParsed = parse(formatted);
      const minifiedParsed = parse(minified);
      expect(formattedParsed.data).toEqual(parseResult.data);
      expect(minifiedParsed.data).toEqual(parseResult.data);
    });
  });

  describe('Workflow 3: Error Handling and Recovery', () => {
    it('should handle invalid JSON and preserve input', () => {
      // Requirements: 2.1, 2.4, 6.1
      const invalidJSON = '{"name": "John",}'; // Trailing comma
      
      const parseResult = parse(invalidJSON);
      expect(parseResult.success).toBe(false);
      expect(parseResult.error).toBeDefined();
      expect(parseResult.error.message).toBeTruthy();
      
      // Input would be preserved in the UI (tested by main.js logic)
    });

    it('should recover from error with valid input', () => {
      // Error recovery scenario
      const invalidJSON = '{invalid}';
      const validJSON = '{"valid":true}';
      
      // First attempt fails
      const errorResult = parse(invalidJSON);
      expect(errorResult.success).toBe(false);
      
      // Second attempt succeeds
      const successResult = parse(validJSON);
      expect(successResult.success).toBe(true);
      expect(successResult.data).toEqual({ valid: true });
    });

    it('should handle empty input gracefully', () => {
      // Requirements: 2.3
      const emptyResult = parse('');
      expect(emptyResult.success).toBe(false);
      expect(emptyResult.error.message).toContain('empty');
    });

    it('should handle very large JSON within limits', () => {
      // Requirements: 2.3, 6.4
      const largeObject = {};
      for (let i = 0; i < 1000; i++) {
        largeObject[`key${i}`] = `value${i}`;
      }
      const largeJSON = JSON.stringify(largeObject);
      
      const parseResult = parse(largeJSON);
      expect(parseResult.success).toBe(true);
      
      const formatted = format(parseResult.data);
      expect(formatted).toBeTruthy();
    });
  });

  describe('Workflow 4: Offline Client-Side Operations', () => {
    it('should perform all operations without external dependencies', () => {
      // Requirements: 6.1, 6.2, 6.3, 6.4
      const sensitiveData = {
        password: "secret123",
        apiKey: "xyz789",
        userData: {
          email: "user@example.com",
          ssn: "123-45-6789"
        }
      };
      
      const inputJSON = JSON.stringify(sensitiveData);
      
      // All operations happen in memory
      const parseResult = parse(inputJSON);
      expect(parseResult.success).toBe(true);
      expect(parseResult.data).toEqual(sensitiveData);
      
      const formatted = format(parseResult.data);
      expect(formatted).toContain('password');
      expect(formatted).toContain('secret123');
      
      const minified = minify(parseResult.data);
      expect(minified).toContain('apiKey');
      
      const highlighted = highlight(formatted);
      expect(highlighted).toContain('email');
      
      // All operations completed without any network calls
      // Data stays in browser memory only
    });
  });

  describe('Workflow 5: Complex JSON Structures', () => {
    it('should handle arrays, objects, and mixed types', () => {
      // Requirements: 1.1, 1.2, 1.3, 1.5
      const complexJSON = JSON.stringify({
        users: [
          { id: 1, name: "Alice", active: true },
          { id: 2, name: "Bob", active: false }
        ],
        metadata: {
          count: 2,
          timestamp: null,
          version: 1.5
        },
        tags: ["admin", "user", "guest"]
      });
      
      const parseResult = parse(complexJSON);
      expect(parseResult.success).toBe(true);
      
      const formatted = format(parseResult.data);
      expect(formatted).toContain('users');
      expect(formatted).toContain('metadata');
      expect(formatted).toContain('tags');
      
      const highlighted = highlight(formatted);
      // Should have all types highlighted
      expect(highlighted).toContain('json-key');
      expect(highlighted).toContain('json-string');
      expect(highlighted).toContain('json-number');
      expect(highlighted).toContain('json-boolean');
      expect(highlighted).toContain('json-null');
    });
  });

  describe('Workflow 6: Edge Cases', () => {
    it('should handle special characters in strings', () => {
      // Requirements: 2.3
      const specialChars = {
        unicode: "Hello 世界 🌍",
        escaped: "Line1\nLine2\tTabbed",
        quotes: 'He said "Hello"'
      };
      
      const inputJSON = JSON.stringify(specialChars);
      const parseResult = parse(inputJSON);
      expect(parseResult.success).toBe(true);
      
      const formatted = format(parseResult.data);
      const highlighted = highlight(formatted);
      expect(highlighted).toBeTruthy();
    });

    it('should handle primitive values', () => {
      // Requirements: 1.1
      const primitives = [
        '123',
        '"string"',
        'true',
        'false',
        'null'
      ];
      
      primitives.forEach(primitive => {
        const parseResult = parse(primitive);
        expect(parseResult.success).toBe(true);
        
        const formatted = format(parseResult.data);
        expect(formatted).toBeTruthy();
      });
    });
  });

  describe('Workflow 7: Data Integrity', () => {
    it('should maintain data integrity through all operations', () => {
      // Requirements: 1.3, 4.2, 6.4
      const originalData = {
        string: "test",
        number: 42,
        float: 3.14159,
        boolean: true,
        null: null,
        array: [1, 2, 3],
        nested: { a: 1, b: 2 }
      };
      
      const inputJSON = JSON.stringify(originalData);
      
      // Parse
      const parsed1 = parse(inputJSON);
      expect(parsed1.data).toEqual(originalData);
      
      // Format and parse again
      const formatted = format(parsed1.data);
      const parsed2 = parse(formatted);
      expect(parsed2.data).toEqual(originalData);
      
      // Minify and parse again
      const minified = minify(parsed1.data);
      const parsed3 = parse(minified);
      expect(parsed3.data).toEqual(originalData);
      
      // Highlight doesn't change data (only presentation)
      const highlighted = highlight(formatted);
      expect(highlighted).toBeTruthy();
    });
  });
});
