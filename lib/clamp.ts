export function clamp<T extends number | bigint>(
  value: T,
  limit1: T,
  limit2: T
): bigint | number {
  if ([value, limit1, limit2].some(Number.isNaN)) return NaN;

  if (limit1 > limit2) {
    [limit1, limit2] = [limit2, limit1];
  }
  const min = (
    value1: bigint | number,
    value2: bigint | number
  ): bigint | number => {
    return value1 < value2 ? value1 : value2;
  };
  const max = (
    value1: bigint | number,
    value2: bigint | number
  ): bigint | number => {
    return value1 > value2 ? value1 : value2;
  };

  return min(max(value, limit1), limit2);
}
