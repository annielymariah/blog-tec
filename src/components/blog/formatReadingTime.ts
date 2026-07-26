export function formatReadingTime(minutes?: number): string | null {
  if (minutes == null) {
    return null;
  }
  const rounded = Math.ceil(minutes);
  return rounded <= 1 ? '1 min de leitura' : `${rounded} min de leitura`;
}
