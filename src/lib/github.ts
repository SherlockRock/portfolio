// Contribution calendar from GitHub's GraphQL API, fetched once at build time.
// Needs GITHUB_TOKEN in the environment (a fine-grained token with no extra permissions is
// enough for public data). Without it, or if the request fails, this returns null and the
// graph simply isn't rendered, so a build never breaks over it.

export interface Day {
  date: string; // YYYY-MM-DD
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}
export interface Contributions {
  total: number;
  weeks: Day[][];
  longestStreak: number;
  /** Days in the window with at least one contribution. */
  activeDays: number;
  best: Day;
}

const LEVEL: Record<string, Day["level"]> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

const QUERY = `query($login: String!) {
  user(login: $login) {
    contributionsCollection {
      contributionCalendar {
        totalContributions
        weeks { contributionDays { date contributionCount contributionLevel } }
      }
    }
  }
}`;

let cached: Promise<Contributions | null> | undefined;

export function getContributions(login: string): Promise<Contributions | null> {
  cached ??= load(login);
  return cached;
}

async function load(login: string): Promise<Contributions | null> {
  const token = process.env.GITHUB_TOKEN;
  if (!token) {
    console.warn("[github] GITHUB_TOKEN not set; skipping the contribution graph.");
    return null;
  }
  try {
    const res = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        "User-Agent": "portfolio-build",
      },
      body: JSON.stringify({ query: QUERY, variables: { login } }),
    });
    const json = await res.json();
    const cal = json?.data?.user?.contributionsCollection?.contributionCalendar;
    if (!res.ok || !cal) throw new Error(`HTTP ${res.status}: ${JSON.stringify(json?.errors ?? json).slice(0, 200)}`);

    const weeks: Day[][] = cal.weeks.map((w: any) =>
      w.contributionDays.map((d: any) => ({
        date: d.date,
        count: d.contributionCount,
        level: LEVEL[d.contributionLevel] ?? 0,
      })),
    );
    const days = weeks.flat();

    let longestStreak = 0;
    let run = 0;
    for (const d of days) {
      run = d.count > 0 ? run + 1 : 0;
      longestStreak = Math.max(longestStreak, run);
    }
    const activeDays = days.filter((d) => d.count > 0).length;
    const best = days.reduce((a, b) => (b.count > a.count ? b : a), days[0]);

    return { total: cal.totalContributions, weeks, longestStreak, activeDays, best };
  } catch (err) {
    console.warn(`[github] Couldn't load contributions; skipping the graph. ${err}`);
    return null;
  }
}
