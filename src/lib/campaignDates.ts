/** Days remaining until campaign end, or null if the date is missing/invalid. */
export function getDaysLeft(endDate: string | Date | null | undefined): number | null {
  if (endDate == null || endDate === "") return null;
  const end = endDate instanceof Date ? endDate : new Date(endDate);
  const t = end.getTime();
  if (Number.isNaN(t)) return null;
  return Math.max(0, Math.ceil((t - Date.now()) / (1000 * 60 * 60 * 24)));
}

export function formatDaysLeft(endDate: string | Date | null | undefined): string {
  const days = getDaysLeft(endDate);
  if (days == null) return "N/A";
  return `${days} days left`;
}
