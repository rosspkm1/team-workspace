// Covers: AC1, AC2, AC3, AC4, AC5, AC6 (test-file-header)
import { describe, it, expect } from 'vitest';
import { fitLabel } from '@utils/fitLabel';

const DISTINCT = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=';

describe('fitLabel', () => {
  it('is a named export that returns short text as is', () => {
    // fails if fitLabel is not exported by name or does not return the string
    expect(typeof fitLabel).toBe('function');
    expect(fitLabel('abc')).toBe('abc');
  });

  it('returns an empty string for empty input', () => {
    // fails if empty input throws or yields anything but ""
    expect(fitLabel('')).toBe('');
  });

  it('cuts a 100-character string to exactly 60 characters', () => {
    // fails if the length limit is not 60 (e.g. still 40) or no cut happens
    const input = 'a'.repeat(100);
    const result = fitLabel(input);
    expect(result).toHaveLength(60);
    expect(result).toBe(input.slice(0, 60));
  });

  it('removes leading and trailing whitespace', () => {
    // fails if the text is not trimmed at either end
    expect(fitLabel('  Ship it  ')).toBe('Ship it');
  });

  it('returns an empty string for whitespace-only input without throwing', () => {
    // fails if tabs or newlines survive, or the call throws
    expect(() => fitLabel(' \t\n ')).not.toThrow();
    expect(fitLabel(' \t\n ')).toBe('');
  });

  it('does not let leading whitespace use up the length limit', () => {
    // fails if the text is cut before it is trimmed
    const text = DISTINCT.slice(0, 70);
    expect(text).toHaveLength(70);
    expect(fitLabel('   ' + text)).toBe(text.slice(0, 60));
  });

  it('cuts a 61-character string to its first 60 characters', () => {
    // fails if the limit is off by one or text one over the limit is kept whole
    const text = DISTINCT.slice(0, 61);
    expect(fitLabel(text)).toBe(text.slice(0, 60));
  });

  it('returns a string of exactly 60 characters unchanged', () => {
    // fails if the limit is treated as exclusive and a 60-character label is cut
    const text = DISTINCT.slice(0, 60);
    expect(fitLabel(text)).toBe(text);
  });

  it('only trims short text that has leading whitespace', () => {
    // fails if short text is padded, cut or left untrimmed
    expect(fitLabel('  abc')).toBe('abc');
  });
});

