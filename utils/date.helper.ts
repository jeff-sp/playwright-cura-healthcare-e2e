export function getLastDayOfCurrentMonth(): string {
  const now = new Date();

  // Day 0 of next month = last day of current month
  const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0);

  const day = String(lastDay.getDate()).padStart(2, '0');
  const month = String(lastDay.getMonth() + 1).padStart(2, '0');
  const year = lastDay.getFullYear();

  return `${day}/${month}/${year}`;
}