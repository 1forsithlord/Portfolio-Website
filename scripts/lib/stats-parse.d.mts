/** One day from the GitHub calendar: [date as YYYY-MM-DD, contribution count, level 0 to 4]. */
export type CalendarDay = [string, number, number];

export function parseGitHubCalendar(html: string): { days: CalendarDay[]; reportedTotal: number | null };

export function parseLeetCodeProfile(response: unknown): {
  solved: { all: number; easy: number; medium: number; hard: number };
  calendar: Record<string, number>;
};
