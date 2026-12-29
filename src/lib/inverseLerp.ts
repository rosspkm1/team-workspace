/**
 * Finds where a value sits between two numbers, as the inverse of linear interpolation.
 *
 * @param a - The start value, which maps to 0.
 * @param b - The end value, which maps to 1.
 * @param value - The number to locate; values outside `a..b` give results outside `0..1`.
 * @returns `(value - a) / (b - a)`, or `0` when `a` equals `b`.
 */
export function inverseLerp(a: number, b: number, value: number): number {
  if (a === b) {
    return 0;
  }
  return (value - a) / (b - a);
}
