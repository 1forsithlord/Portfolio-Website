import { describe, expect, it } from "vitest";
import { parseGitHubCalendar, parseLeetCodeProfile } from "../../scripts/lib/stats-parse.mjs";

// A trimmed copy of GitHub's markup: a cell is a <td> with data-date and data-level, its count is in the tooltip.
function cell(date: string, level: number, tip: string, id: string): string {
  return `<td tabindex="-1" data-ix="0" aria-selected="false" class="ContributionCalendar-day" data-date="${date}" id="${id}" data-level="${level}" role="gridcell"></td><tool-tip id="t-${id}" for="${id}" popover="manual" class="sr-only">${tip}</tool-tip>`;
}

function calendar(entries: [string, number][], header = "<h2>6 contributions in the last year</h2>"): string {
  const levelOf = (n: number) => (n === 0 ? 0 : n < 3 ? 1 : n < 5 ? 2 : n < 8 ? 3 : 4);
  const cells = entries.map(([date, n], i) =>
    cell(
      date,
      levelOf(n),
      n === 0 ? `No contributions on ${date}.` : `${n} contribution${n === 1 ? "" : "s"} on ${date}.`,
      `c-${i}`,
    ),
  );
  return `${header}<table><tr>${cells.join("")}</tr></table>`;
}

// 300 days from 2026-01-01, with a few active ones. 2026-01-01 + 300 days stays inside one year of dates.
const base = Date.parse("2026-01-01T00:00:00Z");
const dates = Array.from({ length: 320 }, (_, i) => new Date(base + i * 86_400_000).toISOString().slice(0, 10));
const counts = new Map<string, number>([
  [dates[3] as string, 1],
  [dates[4] as string, 2],
  [dates[10] as string, 1234],
]);
const entries: [string, number][] = dates.map((d) => [d, counts.get(d) ?? 0]);

describe("parseGitHubCalendar", () => {
  it("reads date, count and level for every day, in date order", () => {
    const { days } = parseGitHubCalendar(calendar([...entries].reverse()));
    expect(days).toHaveLength(320);
    expect(days[0]).toEqual([dates[0], 0, 0]);
    expect(days[3]).toEqual([dates[3], 1, 1]);
    expect(days[10]).toEqual([dates[10], 1234, 4]);
  });

  it("reads the reported total, including a thousands separator", () => {
    expect(parseGitHubCalendar(calendar(entries, "<h2>1,237 contributions in the last year</h2>")).reportedTotal).toBe(
      1237,
    );
  });

  it("returns null when the page reports no total", () => {
    expect(parseGitHubCalendar(calendar(entries, "")).reportedTotal).toBeNull();
  });

  it("throws on markup it does not understand instead of guessing", () => {
    expect(() => parseGitHubCalendar("<html></html>")).toThrow(/days found/);
    const broken = calendar(entries).replace(/data-level="1"/, 'data-level="0"');
    expect(() => parseGitHubCalendar(broken)).toThrow(/does not fit/);
  });
});

describe("parseLeetCodeProfile", () => {
  const response = {
    data: {
      matchedUser: {
        submitStatsGlobal: {
          acSubmissionNum: [
            { difficulty: "All", count: 6 },
            { difficulty: "Easy", count: 3 },
            { difficulty: "Medium", count: 2 },
            { difficulty: "Hard", count: 1 },
          ],
        },
        // 2026-01-01 and 2026-01-02 at 00:00 UTC.
        submissionCalendar: JSON.stringify({ "1767225600": 2, "1767312000": 1 }),
      },
    },
  };

  it("reads the solved counts and turns epoch days into dates", () => {
    expect(parseLeetCodeProfile(response)).toEqual({
      solved: { all: 6, easy: 3, medium: 2, hard: 1 },
      calendar: { "2026-01-01": 2, "2026-01-02": 1 },
    });
  });

  it("throws for an unknown user or a missing count", () => {
    expect(() => parseLeetCodeProfile({ data: { matchedUser: null } })).toThrow(/no such/);
    const missing = structuredClone(response);
    missing.data.matchedUser.submitStatsGlobal.acSubmissionNum.pop();
    expect(() => parseLeetCodeProfile(missing)).toThrow(/Hard/);
  });
});
