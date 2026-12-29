/**
 * Limits a number to the inclusive range `min..max`.
 *
 * @param value - The number to limit.
 * @param min - The lower bound (inclusive).
 * @param max - The upper bound (inclusive).
 * @returns `min` when `value < min`, `max` when `value > max`, otherwise `value`.
 * @throws {RangeError} When `min` is greater than `max`.
 */
export function clamp(value: number, min: number, max: number): number {
  if (min > max) {
    throw new RangeError('min must not be greater than max');
  }
  if (value < min) {
    return min;
  }
  if (value > max) {
    return max;
  }
  return value;
}
