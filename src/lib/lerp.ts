/**
 * Linearly interpolates between two numbers.
 *
 * @param a - The start value, returned when `t` is 0.
 * @param b - The end value, returned when `t` is 1.
 * @param t - The interpolation factor; values outside `0..1` extrapolate.
 * @returns `a + (b - a) * t`.
 */
export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}
