/**
 * Property-Based Tests for JSON Formatter
 * Using fast-check for property-based testing
 */

import { describe, test, expect } from 'vitest';
import * as fc from 'fast-check';
import { format, minify } from '../scripts/formatter.js';
import { parse } from '../scripts/parser.js';

describe('Formatter Property-Based Tests', () => {
  /**
   * Feature: json-formatter, Property 1: Format preserves data (Round-trip)
   * Validates: Requirements 1.3
   * 
   * For any valid JSON input, formatting and then parsing the result should 
   * produce data equal to parsing the original input.
   */
  test('Property 1: Format preserves data (Round-trip)', () => {
    fc.assert(
      fc.property(
        validJsonGenerator(),
        (jsonData) => {
          // Parse the original JSON to get the data
          const originalParsed = parse(JSON.stringify(jsonData));
          expect(originalParsed.success).toBe(true);
          
          // Format the data
          const formatted = format(originalParsed.data);
          
          // Parse the formatted result
          const formattedParsed = parse(formatted);
          expect(formattedParsed.success).toBe(true);
          
          // The data should be equal after the round-trip
          expect(formattedParsed.data).toEqual(originalParsed.data);
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Feature: json-formatter, Property 2: Consistent indentation
   * Validates: Requirements 1.2
   * 
   * For any valid JSON with nested structures, each nesting level in the 
   * formatted output should have exactly 2 more spaces of indentation than 
   * its parent level.
   */
  test('Property 2: Consistent indentation', () => {
    fc.assert(
      fc.property(
        nestedJsonGenerator(),
        (jsonData) => {
          // Format the data
          const formatted = format(jsonData);
          
          // Split into lines
          const lines = formatted.split('\n');
          
          // Check indentation consistency
          // Each line should have indentation that is a multiple of 2 spaces
          for (const line of lines) {
            // Skip empty lines
            if (line.trim().length === 0) continue;
            
            // Count leading spaces
            const leadingSpaces = line.match(/^ */)[0].length;
            
            // Indentation should be a multiple of 2
            expect(leadingSpaces % 2).toBe(0);
          }
          
          // Verify nested structures have proper indentation
          // For objects and arrays, check that content is indented 2 spaces more than the opening bracket
          let currentIndent = 0;
          for (let i = 0; i < lines.length; i++) {
            const line = lines[i].trim();
            const leadingSpaces = lines[i].match(/^ */)[0].length;
            
            // Opening brackets should increase expected indentation
            if (line.endsWith('{') || line.endsWith('[')) {
              currentIndent = leadingSpaces;
              // Next line (if not closing bracket) should be indented 2 more spaces
              if (i + 1 < lines.length) {
                const nextLine = lines[i + 1];
                const nextTrimmed = nextLine.trim();
                if (nextTrimmed.length > 0 && !nextTrimmed.startsWith('}') && !nextTrimmed.startsWith(']')) {
                  const nextIndent = nextLine.match(/^ */)[0].length;
                  expect(nextIndent).toBe(currentIndent + 2);
                }
              }
            }
          }
        }
      ),
      { numRuns: 100 }
    );
  });
});

/**
 * Generator for valid JSON data structures
 * Creates various types of valid JSON values
 */
function validJsonGenerator() {
  return fc.oneof(
    // Primitives
    fc.constant(null),
    fc.boolean(),
    fc.integer(),
    fc.double({ noNaN: true, noDefaultInfinity: true }),
    fc.string(),
    
    // Arrays
    fc.array(fc.oneof(
      fc.constant(null),
      fc.boolean(),
      fc.integer(),
      fc.string()
    )),
    
    // Objects
    fc.dictionary(
      fc.string(),
      fc.oneof(
        fc.constant(null),
        fc.boolean(),
        fc.integer(),
        fc.string()
      )
    ),
    
    // Nested structures (limited depth to avoid stack overflow)
    fc.array(
      fc.dictionary(
        fc.string(),
        fc.oneof(
          fc.constant(null),
          fc.boolean(),
          fc.integer(),
          fc.string()
        )
      )
    ),
    
    fc.dictionary(
      fc.string(),
      fc.array(
        fc.oneof(
          fc.constant(null),
          fc.boolean(),
          fc.integer(),
          fc.string()
        )
      )
    )
  );
}

/**
 * Generator for nested JSON structures
 * Creates JSON with guaranteed nesting to test indentation
 */
function nestedJsonGenerator() {
  return fc.oneof(
    // Nested objects
    fc.dictionary(
      fc.string(),
      fc.dictionary(
        fc.string(),
        fc.oneof(
          fc.constant(null),
          fc.boolean(),
          fc.integer(),
          fc.string()
        )
      )
    ),
    
    // Nested arrays
    fc.array(
      fc.array(
        fc.oneof(
          fc.constant(null),
          fc.boolean(),
          fc.integer(),
          fc.string()
        )
      )
    ),
    
    // Mixed nesting: objects in arrays
    fc.array(
      fc.dictionary(
        fc.string(),
        fc.oneof(
          fc.constant(null),
          fc.boolean(),
          fc.integer(),
          fc.string()
        )
      )
    ),
    
    // Mixed nesting: arrays in objects
    fc.dictionary(
      fc.string(),
      fc.array(
        fc.oneof(
          fc.constant(null),
          fc.boolean(),
          fc.integer(),
          fc.string()
        )
      )
    ),
    
    // Deep nesting
    fc.dictionary(
      fc.string(),
      fc.dictionary(
        fc.string(),
        fc.array(
          fc.oneof(
            fc.constant(null),
            fc.boolean(),
            fc.integer(),
            fc.string()
          )
        )
      )
    )
  );
}
