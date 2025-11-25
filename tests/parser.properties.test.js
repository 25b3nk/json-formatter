/**
 * Property-Based Tests for JSON Parser
 * Using fast-check for property-based testing
 */

import { describe, test, expect } from 'vitest';
import * as fc from 'fast-check';
import { parse } from '../scripts/parser.js';

describe('Parser Property-Based Tests', () => {
  /**
   * Feature: json-formatter, Property 4: Invalid JSON produces errors
   * Validates: Requirements 2.1
   * 
   * For any syntactically invalid JSON string, the parser should return 
   * an error result with a descriptive message rather than succeeding.
   */
  test('Property 4: Invalid JSON produces errors', () => {
    fc.assert(
      fc.property(
        invalidJsonGenerator(),
        (invalidJson) => {
          const result = parse(invalidJson);
          
          // The result should indicate failure
          expect(result.success).toBe(false);
          
          // There should be an error object
          expect(result.error).toBeDefined();
          
          // The error should have a message
          expect(result.error.message).toBeDefined();
          expect(typeof result.error.message).toBe('string');
          expect(result.error.message.length).toBeGreaterThan(0);
          
          // The result should not have data
          expect(result.data).toBeUndefined();
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Feature: json-formatter, Property 5: Failed parsing preserves input
   * Validates: Requirements 2.4
   * 
   * For any invalid JSON input, when parsing fails, the input text should 
   * remain exactly as provided without modification.
   * 
   * Note: This property tests that the parse function doesn't mutate the input.
   * Since JavaScript strings are immutable, we verify that the parser returns
   * an error without attempting to modify or "fix" the input.
   */
  test('Property 5: Failed parsing preserves input', () => {
    fc.assert(
      fc.property(
        invalidJsonGenerator(),
        (invalidJson) => {
          // Store the original input
          const originalInput = invalidJson;
          
          // Parse the input
          const result = parse(invalidJson);
          
          // Verify parsing failed
          expect(result.success).toBe(false);
          
          // Verify the input string itself wasn't mutated
          // (JavaScript strings are immutable, but this verifies the contract)
          expect(invalidJson).toBe(originalInput);
          
          // Verify the parser doesn't return modified input in the error
          // The error should contain error information, not a "fixed" version
          expect(result.error).toBeDefined();
          expect(result.data).toBeUndefined();
        }
      ),
      { numRuns: 100 }
    );
  });
});

/**
 * Generator for invalid JSON strings
 * Creates various types of syntactically invalid JSON
 */
function invalidJsonGenerator() {
  return fc.oneof(
    // Missing closing brackets
    fc.string().map(s => `{"key": "${s}"`),
    fc.string().map(s => `["${s}"`),
    
    // Extra closing brackets
    fc.string().map(s => `{"key": "${s}"}}}`),
    fc.string().map(s => `["${s}"]]`),
    
    // Trailing commas
    fc.constant('{"key": "value",}'),
    fc.constant('["value",]'),
    
    // Missing quotes around keys
    fc.string().map(s => `{key: "${s}"}`),
    
    // Single quotes instead of double quotes
    fc.string().map(s => `{'key': '${s}'}`),
    
    // Unquoted string values
    fc.constant('{key: value}'),
    fc.constant('[value]'),
    
    // Invalid escape sequences
    fc.constant('{"key": "\\x"}'),
    
    // Incomplete values
    fc.constant('{"key": '),
    fc.constant('['),
    fc.constant('{'),
    
    // Invalid tokens
    fc.constant('undefined'),
    fc.constant('NaN'),
    fc.constant('Infinity'),
    
    // Malformed numbers
    fc.constant('{"key": 01}'),
    fc.constant('{"key": .5}'),
    
    // Missing colons
    fc.string().map(s => `{"key" "${s}"}`),
    
    // Missing commas
    fc.constant('{"key1": "value1" "key2": "value2"}'),
    fc.constant('["value1" "value2"]'),
    
    // Random non-JSON strings
    fc.string().filter(s => {
      // Filter out strings that might accidentally be valid JSON
      try {
        JSON.parse(s);
        return false;
      } catch {
        return s.length > 0;
      }
    })
  );
}
