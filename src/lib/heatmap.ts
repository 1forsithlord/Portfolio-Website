/** One calendar day for a heatmap. level is 0 (nothing) to 4 (most). */
export interface HeatDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

const DAY_MS = 24 * 60 * 60 * 1000;
const toTime = (date: string): number => Date.parse(`${date}T00:00:00Z`);
const toDate = (time: number): string => new Date(time).toISOString().slice(0, 10);

/**
  Level for a plain count, used where the source gives no level of its own (LeetCode submissions).
  0 -> 0, 1 -> 1, 2 -> 2, 3 to 4 -> 3, 5 or more -> 4.
*/
export function levelForCount(count: number): HeatDay["level"] {
  if (count <= 0) return 0;
  if (count === 1) return 1;
  if (count === 2) return 2;
  return count <= 4 ? 3 : 4;
}

/** Every day from endDate back `length` days, in order, with 0 for days that have no entry. */
export function fillDays(counts: Readonly<Record<string, number>>, endDate: string, length = 365): HeatDay[] {
  const end = toTime(endDate);
  return Array.from({ length }, (_, i) => {
    const date = toDate(end - (length - 1 - i) * DAY_MS);
    const count = counts[date] ?? 0;
    return { date, count, level: levelForCount(count) };
  });
}

/**
  Longest and current runs of days with at least one contribution. The days must be in date order.
  The current run ends on the last day, or on the day before when the last day is still empty,
  because the last day is not over yet. A missing date breaks a run.
*/
export function computeStreaks(days: readonly HeatDay[]): { current: number; longest: number } {
  let run = 0;
  let longest = 0;
  let previousTime = NaN;
  const runs: number[] = [];
  for (const day of days) {
    const time = toTime(day.date);
    run = day.count > 0 ? (time - previousTime === DAY_MS ? run : 0) + 1 : 0;
    longest = Math.max(longest, run);
    runs.push(run);
    previousTime = time;
  }
  const last = runs.length - 1;
  const current =
    last < 0 ? 0 : (runs[last] as number) > 0 ? (runs[last] as number) : last > 0 ? (runs[last - 1] as number) : 0;
  return { current, longest };
}

/** Day of the week for a YYYY-MM-DD date, 0 = Sunday. */
export const weekdayOf = (date: string): number => new Date(toTime(date)).getUTCDay();
