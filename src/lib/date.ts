const MONTHS_SHORT = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

/**
 * Formats a date string (e.g. "2026-10-31") into "31-Oct-2026" (DD-MMM-YYYY).
 * Falls back safely to the original string if the input cannot be parsed.
 */
export function formatDisplayDate(value: string | undefined | null): string {
  if (!value) return "";
  const trimmed = value.trim();

  const isoMatch = trimmed.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (isoMatch) {
    const year = isoMatch[1];
    const monthIndex = Number(isoMatch[2]) - 1;
    const day = isoMatch[3];
    const month = MONTHS_SHORT[monthIndex];
    if (month) {
      return `${day}-${month}-${year}`;
    }
  }

  const parsed = new Date(trimmed);
  if (Number.isNaN(parsed.getTime())) {
    return trimmed;
  }

  const day = String(parsed.getDate()).padStart(2, "0");
  const month = MONTHS_SHORT[parsed.getMonth()];
  const year = parsed.getFullYear();
  return `${day}-${month}-${year}`;
}
