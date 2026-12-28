// Pure parsing for the build-time snapshots. No network and no file access here, so it can be unit tested.

const GITHUB_DAY = /^\d{4}-\d{2}-\d{2}$/;

/**
 * Reads GitHub's public contribution calendar (the HTML behind https://github.com/users/<user>/contributions).
 * Every day is [date, count, level]. The count comes from the day's tooltip and the level (0 to 4) is
 * GitHub's own bucket for that count. Throws if the markup is not what we expect, so a layout change
 * never produces a half-empty or invented calendar.
 */
export function parseGitHubCalendar(html) {
  const tips = new Map();
  for (const match of html.matchAll(/<tool-tip\b[^>]*\bfor="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g)) {
    tips.set(match[1], match[2].trim());
  }

  const days = new Map();
  for (const match of html.matchAll(/<td\b[^>]*>/g)) {
    const tag = match[0];
    const date = /\bdata-date="([^"]+)"/.exec(tag)?.[1];
    const id = /\bid="([^"]+)"/.exec(tag)?.[1];
    const level = /\bdata-level="([0-4])"/.exec(tag)?.[1];
    if (date === undefined || id === undefined || level === undefined) continue;
    if (!GITHUB_DAY.test(date)) throw new Error(`unexpected date "${date}"`);

    const tip = tips.get(id);
    if (tip === undefined) throw new Error(`no tooltip for ${date}`);
    const count = /^No contributions/.test(tip)
      ? 0
      : Number(/^([\d,]+) contributions?/.exec(tip)?.[1]?.replaceAll(",", ""));
    if (!Number.isInteger(count)) throw new Error(`cannot read a count from "${tip}"`);
    if ((count === 0) !== (Number(level) === 0)) throw new Error(`${date}: level ${level} does not fit count ${count}`);
    days.set(date, [date, count, Number(level)]);
  }

  if (days.size < 300) throw new Error(`only ${days.size} days found, expected about a year`);
  const reported = /([\d,]+)\s+contributions?\s+in\s+the\s+last\s+year/.exec(html)?.[1];
  return {
    days: [...days.values()].sort((a, b) => (a[0] < b[0] ? -1 : 1)),
    reportedTotal: reported === undefined ? null : Number(reported.replaceAll(",", "")),
  };
}

const isoDay = (epochSeconds) => new Date(epochSeconds * 1000).toISOString().slice(0, 10);

/**
 * Reads LeetCode's GraphQL answer for matchedUser. Returns the solved counts and a { "YYYY-MM-DD": submissions } map.
 * Throws when the user or a field is missing.
 */
export function parseLeetCodeProfile(response) {
  const user = response?.data?.matchedUser;
  if (!user) throw new Error("no such LeetCode user");

  const rows = user.submitStatsGlobal?.acSubmissionNum;
  const solvedOf = (difficulty) => {
    const row = Array.isArray(rows) ? rows.find((r) => r.difficulty === difficulty) : undefined;
    if (!row || !Number.isInteger(row.count)) throw new Error(`missing ${difficulty} solved count`);
    return row.count;
  };
  const solved = { all: solvedOf("All"), easy: solvedOf("Easy"), medium: solvedOf("Medium"), hard: solvedOf("Hard") };

  const raw = JSON.parse(user.submissionCalendar ?? "{}");
  const calendar = {};
  for (const [epoch, count] of Object.entries(raw)) {
    if (!Number.isInteger(Number(epoch)) || !Number.isInteger(count)) throw new Error("bad submissionCalendar entry");
    const day = isoDay(Number(epoch));
    calendar[day] = (calendar[day] ?? 0) + count;
  }
  return { solved, calendar };
}
