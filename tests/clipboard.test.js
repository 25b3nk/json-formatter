/**
 * Unit Tests for Clipboard Operations Module
 * Tests clipboard copy functionality with mocked APIs
 */

import { describe, test, expect, beforeEach, afterEach, vi } from 'vitest';
import { copy } from '../scripts/clipboard.js';

describe('Clipboard Operations', () => {
  let originalNavigator;
  let originalDocument;

  beforeEach(() => {
    // Store original navigator and document
    originalNavigator = global.navigator;
    originalDocument = global.document;
  });

  afterEach(() => {
    // Restore original navigator and document
    global.navigator = originalNavigator;
    global.document = originalDocument;
    vi.restoreAllMocks();
  });

  /**
   * Test successful copy operation using Clipboard API
   * Requirements: 3.1
   */
  test('should successfully copy text using Clipboard API', async () => {
    // Mock the Clipboard API
    const mockWriteText = vi.fn().mockResolvedValue(undefined);
    global.navigator = {
      clipboard: {
        writeText: mockWriteText
      }
    };

    const testText = 'Hello, World!';
    const result = await copy(testText);

    expect(result).toBe(true);
    expect(mockWriteText).toHaveBeenCalledWith(testText);
    expect(mockWriteText).toHaveBeenCalledTimes(1);
  });

  /**
   * Test copy operation with JSON content
   * Requirements: 3.1
   */
  test('should successfully copy formatted JSON', async () => {
    const mockWriteText = vi.fn().mockResolvedValue(undefined);
    global.navigator = {
      clipboard: {
        writeText: mockWriteText
      }
    };

    const jsonText = '{\n  "name": "test",\n  "value": 123\n}';
    const result = await copy(jsonText);

    expect(result).toBe(true);
    expect(mockWriteText).toHaveBeenCalledWith(jsonText);
  });

  /**
   * Test copy failure handling when Clipboard API throws error
   * Requirements: 3.4
   */
  test('should handle Clipboard API permission error and try fallback', async () => {
    // Mock Clipboard API that throws permission error
    const mockWriteText = vi.fn().mockRejectedValue(new Error('Permission denied'));
    
    // Mock document.execCommand for fallback
    const mockExecCommand = vi.fn().mockReturnValue(true);
    const mockCreateElement = vi.fn().mockReturnValue({
      value: '',
      style: {},
      setAttribute: vi.fn(),
      select: vi.fn(),
      setSelectionRange: vi.fn()
    });
    
    global.navigator = {
      clipboard: {
        writeText: mockWriteText
      }
    };
    
    global.document = {
      createElement: mockCreateElement,
      body: {
        appendChild: vi.fn(),
        removeChild: vi.fn()
      },
      execCommand: mockExecCommand
    };

    const testText = 'Test text';
    const result = await copy(testText);

    // Should attempt Clipboard API first
    expect(mockWriteText).toHaveBeenCalledWith(testText);
    
    // Should fall back to execCommand
    expect(mockCreateElement).toHaveBeenCalledWith('textarea');
    expect(mockExecCommand).toHaveBeenCalledWith('copy');
    
    // Should succeed via fallback
    expect(result).toBe(true);
  });

  /**
   * Test fallback mechanism when Clipboard API is not available
   * Requirements: 3.4
   */
  test('should use fallback when Clipboard API is not available', async () => {
    // Mock navigator without Clipboard API
    global.navigator = {};
    
    // Mock document.execCommand for fallback
    const mockExecCommand = vi.fn().mockReturnValue(true);
    const textarea = {
      value: '',
      style: {},
      setAttribute: vi.fn(),
      select: vi.fn(),
      setSelectionRange: vi.fn()
    };
    const mockCreateElement = vi.fn().mockReturnValue(textarea);
    
    global.document = {
      createElement: mockCreateElement,
      body: {
        appendChild: vi.fn(),
        removeChild: vi.fn()
      },
      execCommand: mockExecCommand
    };

    const testText = 'Fallback test';
    const result = await copy(testText);

    expect(mockCreateElement).toHaveBeenCalledWith('textarea');
    expect(textarea.value).toBe(testText);
    expect(textarea.select).toHaveBeenCalled();
    expect(mockExecCommand).toHaveBeenCalledWith('copy');
    expect(result).toBe(true);
  });

  /**
   * Test fallback mechanism failure handling
   * Requirements: 3.4
   */
  test('should return false when fallback fails', async () => {
    // Mock navigator without Clipboard API
    global.navigator = {};
    
    // Mock document.execCommand that fails
    const mockExecCommand = vi.fn().mockReturnValue(false);
    const textarea = {
      value: '',
      style: {},
      setAttribute: vi.fn(),
      select: vi.fn(),
      setSelectionRange: vi.fn()
    };
    
    global.document = {
      createElement: vi.fn().mockReturnValue(textarea),
      body: {
        appendChild: vi.fn(),
        removeChild: vi.fn()
      },
      execCommand: mockExecCommand
    };

    const result = await copy('Test');

    expect(result).toBe(false);
  });

  /**
   * Test handling of invalid input (non-string)
   * Requirements: 3.4
   */
  test('should return false for non-string input', async () => {
    const mockWriteText = vi.fn().mockResolvedValue(undefined);
    global.navigator = {
      clipboard: {
        writeText: mockWriteText
      }
    };

    const result1 = await copy(null);
    const result2 = await copy(undefined);
    const result3 = await copy(123);
    const result4 = await copy({});

    expect(result1).toBe(false);
    expect(result2).toBe(false);
    expect(result3).toBe(false);
    expect(result4).toBe(false);
    expect(mockWriteText).not.toHaveBeenCalled();
  });

  /**
   * Test handling of empty string
   * Requirements: 3.1
   */
  test('should successfully copy empty string', async () => {
    const mockWriteText = vi.fn().mockResolvedValue(undefined);
    global.navigator = {
      clipboard: {
        writeText: mockWriteText
      }
    };

    const result = await copy('');

    expect(result).toBe(true);
    expect(mockWriteText).toHaveBeenCalledWith('');
  });

  /**
   * Test fallback exception handling
   * Requirements: 3.4
   */
  test('should handle fallback exceptions gracefully', async () => {
    // Mock navigator without Clipboard API
    global.navigator = {};
    
    // Mock document that throws error
    global.document = {
      createElement: vi.fn().mockImplementation(() => {
        throw new Error('DOM error');
      })
    };

    const result = await copy('Test');

    expect(result).toBe(false);
  });
});
