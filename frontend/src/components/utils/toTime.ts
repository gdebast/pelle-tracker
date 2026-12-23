/** "2026-01-10" -> milliseconds since epoch (UTC midnight). */
export const toTime = (isoDate: string): number => Date.parse(isoDate);
