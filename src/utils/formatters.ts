export function formatInr(value: number, decimals = 2): string {
  return new Intl.NumberFormat('en-IN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

export function formatWholeInr(value: number): string {
  return new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 0,
  }).format(value);
}

export function computeMidEntry(min: number, max: number): number {
  return (min + max) / 2;
}

export function computePnlPct(cmp: number, entryMin: number, entryMax: number): number {
  const mid = computeMidEntry(entryMin, entryMax);
  if (mid <= 0) return 0;
  return ((cmp - mid) / mid) * 100;
}

export function computeUpsidePct(target: number, entryMin: number, entryMax: number): number {
  const mid = computeMidEntry(entryMin, entryMax);
  if (mid <= 0) return 0;
  return ((target - mid) / mid) * 100;
}
