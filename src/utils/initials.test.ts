// Covers: AC2, AC3 (test-file-header)
import { describe, it, expect } from 'vitest';
import { initials } from '@utils/initials';

describe('initials', () => {
  it('returns the upper-cased first letter of each word of a two-word name', () => {
    // fails if letters are not upper-cased, not joined, or a word is skipped
    expect(initials('ada lovelace')).toBe('AL');
  });

  it('returns a single letter for a one-word name', () => {
    // fails if a single word yields extra characters or the whole word
    expect(initials('grace')).toBe('G');
  });

  it('returns one letter per word for a three-word name', () => {
    // fails if only the first two words are used or the rest of a word leaks in
    expect(initials('Ada Lovelace Byron')).toBe('ALB');
  });

  it('ignores leading, trailing and repeated spaces', () => {
    // fails if empty segments from extra spaces produce "undefined" or extra characters
    expect(initials('  ada   lovelace ')).toBe('AL');
  });

  it('treats a tab as a word separator', () => {
    // fails if only the space character splits words
    expect(initials('ada\tlovelace')).toBe('AL');
  });

  it('returns an empty string for whitespace-only input without throwing', () => {
    // fails if whitespace-only input throws or returns a non-empty value
    expect(() => initials('   ')).not.toThrow();
    expect(initials('   ')).toBe('');
  });

  it('returns an empty string for an empty name', () => {
    // fails if "" yields "undefined" or throws on an empty segment
    expect(initials('')).toBe('');
  });
});
