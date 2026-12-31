import { MAX_LABEL_LENGTH } from './vaLimits';

/**
 * Turn arbitrary text into a label of bounded length.
 *
 * Pure function: no I/O, no globals and no side effects. The text is trimmed
 * first (`String.prototype.trim()`, so spaces, tabs and newlines at either end
 * are removed), then cut to at most `MAX_LABEL_LENGTH` (60) characters, so
 * leading whitespace never uses up the limit. The cut result is not trimmed
 * again, and no ellipsis is added. Length is counted in UTF-16 code units, as
 * `String.prototype.slice` counts them. Empty and whitespace-only input
 * returns "". Never throws for any string.
 *
 * Examples: `fitLabel('  Ship it  ')` → `'Ship it'`, `fitLabel(' \t\n ')` → `''`,
 * a 100-character string → its first 60 characters.
 *
 * @param text - The text to turn into a label.
 * @returns The trimmed text, or its first `MAX_LABEL_LENGTH` characters when longer.
 */
export function fitLabel(text: string): string {
  return text.trim().slice(0, MAX_LABEL_LENGTH);
}
