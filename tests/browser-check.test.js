/**
 * Browser Compatibility Check Tests
 */

import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { checkBrowserCompatibility, getBrowserInfo, needsClipboardFallback } from '../scripts/browser-check.js';

describe('Browser Compatibility Check', () => {
  describe('checkBrowserCompatibility', () => {
    it('should return compatibility result object', () => {
      const result = checkBrowserCompatibility();
      
      expect(result).toHaveProperty('isSupported');
      expect(result).toHaveProperty('missingFeatures');
      expect(result).toHaveProperty('warnings');
      expect(result).toHaveProperty('browserInfo');
      
      expect(typeof result.isSupported).toBe('boolean');
      expect(Array.isArray(result.missingFeatures)).toBe(true);
      expect(Array.isArray(result.warnings)).toBe(true);
    });

    it('should detect JSON.parse support', () => {
      const result = checkBrowserCompatibility();
      
      // In modern test environment, JSON.parse should be supported
      expect(result.isSupported).toBe(true);
      expect(result.missingFeatures).not.toContain('JSON.parse');
    });
  });

  describe('getBrowserInfo', () => {
    it('should return browser information', () => {
      const info = getBrowserInfo();
      
      expect(info).toHaveProperty('name');
      expect(info).toHaveProperty('version');
      expect(info).toHaveProperty('isMobile');
      expect(info).toHaveProperty('userAgent');
      
      expect(typeof info.name).toBe('string');
      expect(typeof info.version).toBe('string');
      expect(typeof info.isMobile).toBe('boolean');
      expect(typeof info.userAgent).toBe('string');
    });

    it('should detect browser from user agent', () => {
      const info = getBrowserInfo();
      
      // In test environment, should detect some browser
      expect(info.name).toBeTruthy();
      expect(info.userAgent).toBeTruthy();
    });
  });

  describe('needsClipboardFallback', () => {
    it('should return boolean indicating if fallback is needed', () => {
      const needsFallback = needsClipboardFallback();
      
      expect(typeof needsFallback).toBe('boolean');
    });
  });
});
