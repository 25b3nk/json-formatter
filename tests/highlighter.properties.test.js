/**
 * Property-Based Tests for Syntax Highlighter
 * Using fast-check for property-based testing
 */

import { describe, test, expect } from 'vitest';
import * as fc from 'fast-check';
import { highlight } from '../scripts/highlighter.js';

describe('Highlighter Property-Based Tests', () => {
  /**
   * Feature: json-formatter, Property 3: All value types are highlighted
   * Validates: Requirements 1.5
   * 
   * For any valid JSON containing strings, numbers, booleans, null values, 
   * and keys, the syntax-highlighted output should contain highlighting 
   * markup for each type present.
   */
  test('Property 3: All value types are highlighted', () => {
    fc.assert(
      fc.property(
        jsonWithAllTypesGenerator(),
        (jsonData) => {
          // Convert to JSON string
          const jsonString = JSON.stringify(jsonData, null, 2);
          
          // Highlight the JSON
          const highlighted = highlight(jsonString);
          
          // Track which types are present in the input
          const typesPresent = detectTypesInJson(jsonData);
          
          // Verify that each type present has corresponding highlighting
          if (typesPresent.hasKeys) {
            expect(highlighted).toContain('class="json-key"');
          }
          
          if (typesPresent.hasStrings) {
            expect(highlighted).toContain('class="json-string"');
          }
          
          if (typesPresent.hasNumbers) {
            expect(highlighted).toContain('class="json-number"');
          }
          
          if (typesPresent.hasBooleans) {
            expect(highlighted).toContain('class="json-boolean"');
          }
          
          if (typesPresent.hasNull) {
            expect(highlighted).toContain('class="json-null"');
          }
        }
      ),
      { numRuns: 100 }
    );
  });
});

/**
 * Generator for JSON data that contains all value types
 * Ensures the generated JSON has strings, numbers, booleans, null, and keys
 */
function jsonWithAllTypesGenerator() {
  return fc.record({
    // Keys are guaranteed by using objects
    stringValue: fc.string(),
    numberValue: fc.oneof(
      fc.integer(),
      fc.double({ noNaN: true, noDefaultInfinity: true })
    ),
    booleanValue: fc.boolean(),
    nullValue: fc.constant(null),
    // Add some variety with nested structures
    nested: fc.oneof(
      fc.dictionary(
        fc.string(),
        fc.oneof(
          fc.string(),
          fc.integer(),
          fc.boolean(),
          fc.constant(null)
        )
      ),
      fc.array(
        fc.oneof(
          fc.string(),
          fc.integer(),
          fc.boolean(),
          fc.constant(null)
        )
      )
    )
  });
}

/**
 * Detects which JSON types are present in the data
 * @param {*} data - JSON data to analyze
 * @returns {Object} Object indicating which types are present
 */
function detectTypesInJson(data) {
  const types = {
    hasKeys: false,
    hasStrings: false,
    hasNumbers: false,
    hasBooleans: false,
    hasNull: false
  };
  
  function traverse(value) {
    if (value === null) {
      types.hasNull = true;
    } else if (typeof value === 'boolean') {
      types.hasBooleans = true;
    } else if (typeof value === 'number') {
      types.hasNumbers = true;
    } else if (typeof value === 'string') {
      types.hasStrings = true;
    } else if (Array.isArray(value)) {
      value.forEach(item => traverse(item));
    } else if (typeof value === 'object') {
      types.hasKeys = true; // Objects have keys
      Object.values(value).forEach(val => traverse(val));
    }
  }
  
  traverse(data);
  return types;
}
