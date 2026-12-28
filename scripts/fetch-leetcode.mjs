// Build-time LeetCode snapshot. Runs before `astro build` via the npm "prebuild" script.
// Reads the username from src/content/site.ts (leetcodeUsername). An empty username skips everything.
// Never fails the build: any error keeps the last good snapshot.
import { readFile, writeFile } from "node:fs/promises";
import { parseLeetCodeProfile } from "./lib/stats-parse.mjs";

const SITE_FILE = new URL("../src/content/site.ts", import.meta.url);
const SNAPSHOT_FILE = new URL("../src/content/leetcode.generated.json", import.meta.url);
const TIMEOUT_MS = 15_000;

const QUERY = `query u($username: String!) {
  matchedUser(username: $username) {
    submitStatsGlobal { acSubmissionNum { difficulty count } }
    submissionCalendar
  }
}`;

const log = (message) => console.log(`[leetcode] ${message}`);

/** Reads leetcodeUsername from site.ts: a line like leetcodeUsername: "name". */
async function readUsername() {
  const source = await readFile(SITE_FILE, "utf8");
  return /leetcodeUsername:\s*"([^"]*)"/.exec(source)?.[1] ?? "";
}

async function main() {
  const username = await readUsername();
  if (username === "") {
    log("leetcodeUsername is empty; skipping");
    return;
  }

  try {
    const response = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json", Referer: "https://leetcode.com", "User-Agent": "Mozilla/5.0" },
      body: JSON.stringify({ query: QUERY, variables: { username } }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const { solved, calendar } = parseLeetCodeProfile(await response.json());

    // Keep only the last year, so the snapshot matches what the heatmap draws.
    const cutoff = new Date(Date.now() - 371 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
    const recent = Object.fromEntries(Object.entries(calendar).filter(([day]) => day >= cutoff));

    const snapshot = { fetchedAt: new Date().toISOString(), username, solved, calendar: recent };
    await writeFile(SNAPSHOT_FILE, `${JSON.stringify(snapshot, null, 2)}\n`);
    log(`wrote snapshot for ${username}: ${solved.all} solved, ${Object.keys(recent).length} active days`);
  } catch (error) {
    log(`snapshot unchanged: ${error.message}`);
  }
}

main().catch((error) => {
  log(`unexpected error, snapshot unchanged: ${error.message}`);
});
