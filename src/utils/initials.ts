/** Default size of an avatar that shows initials, in pixels. */
export const INITIALS_AVATAR_SIZE = 32;

/**
 * Build initials from a name: the upper-cased first character of each
 * whitespace-separated word, joined with no separator.
 *
 * Pure function: no I/O, no globals, no clock, and it never throws for any
 * string. Words are split on JavaScript's own whitespace (`\s` and
 * `String.prototype.trim()`), so spaces, tabs and newlines all separate words.
 * The first character is taken by code point, so a surrogate pair is never
 * split, and it is upper-cased with `toUpperCase()` (a digit or symbol is
 * returned as-is). The rest of each word is ignored.
 * Edge cases:
 * - An empty string returns `""`.
 * - A whitespace-only string (e.g. `' \t\n '`) returns `""`.
 * - Leading, trailing and repeated whitespace between words is ignored.
 *
 * Examples: `initials('ada lovelace')` → `'AL'`, `initials('grace')` → `'G'`,
 * `initials('  ada   lovelace ')` → `'AL'`, `initials('ada\tlovelace')` → `'AL'`.
 *
 * @param name - The name to take initials from.
 * @returns The upper-cased first character of each word, or `""` when `name`
 *   has no words.
 */
export function initials(name: string): string {
  const trimmed = name.trim();
  if (trimmed === '') {
    return '';
  }
  return trimmed
    .split(/\s+/)
    .map((word) => {
      const [first = ''] = word;
      return first.toUpperCase();
    })
    .join('');
}
