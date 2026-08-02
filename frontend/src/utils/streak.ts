import type { Day } from "../services/dayService";

export function calculateStreak(days: Day[]): number {
  if (days.length === 0) return 0;

  const sorted = [...days].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  let streak = 0;
  const expected = new Date();
  expected.setHours(0, 0, 0, 0);

  for (const day of sorted) {
    const d = new Date(day.date);
    d.setHours(0, 0, 0, 0);

    if (d.getTime() === expected.getTime()) {
      streak++;
      expected.setDate(expected.getDate() - 1);
    } else if (d.getTime() < expected.getTime()) {
      break;
    }
  }

  return streak;
}