// Returns 0 for an empty array.
/**
 * Arithmetic mean of a list of numbers.
 *
 * Does not modify `values`. Performs no validation: NaN or Infinity elements follow
 * plain JavaScript arithmetic.
 *
 * @param values - The numbers to average.
 * @returns The sum of `values` divided by its length, or `0` when `values` is empty.
 */
export function average(values: number[]): number {
  if (values.length === 0) {
    return 0;
  }
  const sum = values.reduce((total, value) => total + value, 0);
  return sum / values.length;
}
