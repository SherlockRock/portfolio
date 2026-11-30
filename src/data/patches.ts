// The patch-notes homepage, newest first. One patch per year.
// Facts live in the resume and the vault plan; jokes are fine, invented facts are not.
// Style: entries and captions have no trailing period (sentences inside them keep theirs);
// dev notes are normal prose with full punctuation.

export type Tag = "new" | "buff" | "nerf" | "fix" | "honor";

export interface Pic {
  /** Filename in src/assets/photos/ */
  file: string;
  cap: string;
  /** "cover" (default) crops to fill the tile; "contain" shows the whole image (maps, charts). */
  fit?: "contain";
  /** Tile shape. Default is a 4:3 landscape tile. */
  shape?: "tall" | "square";
}

export interface Patch {
  /** Full year, e.g. 2026 */
  year: number;
  title: string;
  big?: boolean;
  entries: [Tag, string][];
  dev?: string;
  pics?: Pic[];
}

export const PATCHES: Patch[] = [
  {
    year: 2026,
    title: "The Engine Update",
    entries: [
      ["new", "Navigator: a live in-draft assistant for First Pick, backed by a Rust minimax engine"],
      [
        "new",
        "Second support unit acquired: Neeko (cat), named after the champion. Prepare for trouble, and make it double!",
      ],
      ["buff", "Window surveillance coverage +100%"],
      ["buff", "Delegation +50. The engine is Rust. The Rust is mostly Claude's. Tested and verified by yours truly"],
      ["nerf", "Sleep. Search depth went up; bedtime went down"],
    ],
    dev: "Built with Claude Code, Codex and T3 Code running on my home server: I plan, agents implement, and nothing merges without review and passing tests. Currently a user base of one (me).",
    pics: [
      { file: "2026-neeko.jpg", cap: "Neeko, desk inspector", shape: "square" },
      {
        file: "2026-cats-duo.jpg",
        cap: "Duo queue. The reference photo for the art up top",
        shape: "tall",
      },
    ],
  },
  {
    year: 2025,
    title: "Glacier Season",
    entries: [
      ["new", "Support unit acquired: Sebastian (cat)"],
      ["new", "Visited Alaska"],
      ["fix", "Fixed an issue where I had never seen a glacier"],
    ],
    pics: [
      {
        file: "2025-sebastian.jpg",
        cap: "Sebastian, always busting out the biggest of stretches",
        shape: "tall",
      },
      {
        file: "2025-alaska-coffee.jpg",
        cap: "Coffee break in Alaska. Mountains always come included",
      },
    ],
  },
  {
    year: 2024,
    title: "Enterprise Grade",
    entries: [
      ["new", "Launched IPA's capital-project estimation tool"],
      ["new", "Visited San Francisco"],
      ["buff", "Translating research models into production Python +30"],
    ],
    dev: "It benchmarks capital-project cost and schedule for dozens of enterprise clients, including Fortune 500 companies. To date, it has processed hundreds of billions of dollars' worth of capital projects. Also introduced Grafana observability across the monorepo's 5 apps and its RabbitMQ/Celery workers.",
    pics: [
      {
        file: "2024-sf-friends.jpg",
        cap: "San Francisco, with friends and a foggy skyline",
      },
    ],
  },
  {
    year: 2023,
    title: "Two Rewrites",
    entries: [
      ["new", "Started First Pick (then “Draft Simulator”): a real-time League of Legends draft tool"],
      ["new", "Led the ground-up rewrite of IPA's client data portal"],
      ["buff", "Socket.io: no longer scary. Leadership +1"],
      ["nerf", "Weekends"],
    ],
    dev: "First Pick: SolidJS, Node, PostgreSQL, Socket.io. The portal is where clients submit project data for IPA's analysts to assess; rebuilt in React + Django with a 4-person team.",
  },
  {
    year: 2021,
    title: "Gainfully Employed",
    entries: [
      ["new", "Graduated UMBC with a B.A. in Computer Science"],
      ["new", "Joined Independent Project Analysis as a full-stack web developer"],
      ["new", "Started head-coaching Tier 3 amateur League of Legends teams"],
      ["nerf", "Student discount (removed)"],
      ["fix", "Fixed an issue where the user had no income"],
    ],
    dev: "At IPA, migrated two legacy apps (an estimation tool and a long-form data-collection tool) into a unified React + Django monorepo.",
  },
  {
    year: 2020,
    title: "Maintenance Mode",
    entries: [
      ["new", "Reached Challenger in League of Legends"],
      ["nerf", "Leaving the house (server-side change, applied globally)"],
      ["buff", "Time spent indoors. This one wasn't really a choice"],
    ],
    dev: "The pandemic patch. Fewer places to be, more ranked games.",
  },
  {
    year: 2018,
    title: "Summer Job II",
    entries: [
      ["new", "Junior web developer at August Schell"],
      ["buff", "PHP (temporary; has since worn off)"],
    ],
    dev: "Built Drupal pages with PHP, JavaScript, and CSS; improved input validation and front-end code.",
  },
  {
    year: 2017,
    title: "The Big One",
    big: true,
    entries: [
      ["new", "Earned the rank of Eagle Scout"],
      ["new", "Graduated Montgomery Blair (science, math & CS magnet)"],
      ["new", "Played at volleyball nationals"],
      ["new", "Traveled to Korea"],
      ["new", "Junior web developer at Social & Scientific Systems"],
      ["new", "Started at UMBC"],
      ["fix", "Fixed an issue where I would rotate the wrong direction in volleyball. Mostly"],
    ],
    dev: "At S&SS, converted published research papers from HTML to BITS XML for PubMed.",
    pics: [{ file: "2017-korea-volleyball.jpg", cap: "Beach volleyball in Korea" }],
  },
  {
    year: 2016,
    title: "Sea Base",
    entries: [
      [
        "honor",
        "Awarded the Boy Scouts of America Honor Medal, which recognizes unusual heroism in saving or attempting to save a life",
      ],
      ["new", "High adventure: Sea Base"],
      ["new", "Research intern at NOAA"],
    ],
    dev: "At NOAA, built a program converting SMAP satellite data into polar sea-ice thickness, shown on an interactive map. The maps below compare my SMAP output against SMOS's published dataset.",
    pics: [
      {
        file: "2016-noaa-map-1.jpg",
        cap: "SMAP sea-ice thickness (m), after my algorithm",
        fit: "contain",
      },
      {
        file: "2016-noaa-map-3.jpg",
        cap: "SMOS sea-ice thickness (m), from their dataset",
        fit: "contain",
      },
      {
        file: "2016-noaa-map-2.jpg",
        cap: "Difference (m): SMAP vs. SMOS",
        fit: "contain",
      },
    ],
  },
  {
    year: 2015,
    title: "Northern Tier",
    entries: [
      ["new", "High adventure: Northern Tier"],
      ["buff", "Paddling"],
      ["nerf", "Mosquito resistance"],
    ],
  },
  {
    year: 2013,
    title: "Philmont",
    entries: [
      ["new", "First high adventure trip: Philmont"],
      ["buff", "Calves"],
      ["nerf", "Feet"],
    ],
  },
  {
    year: 2012,
    title: "Rank Up",
    entries: [["new", "Crossed over from Cub Scouts to Boy Scouts"]],
  },
  {
    year: 2006,
    title: "Tutorial",
    entries: [["new", "Joined Cub Scouts"]],
  },
  {
    year: 1999,
    title: "Initial Release",
    entries: [
      ["new", "Rourke Smith v0.1 deployed"],
      ["fix", "Known issues: many. See all subsequent patches"],
    ],
  },
];

/** The year of the oldest patch (the initial release). */
export const FIRST_YEAR = PATCHES[PATCHES.length - 1].year;

export const LABEL: Record<Tag, string> = {
  new: "New",
  buff: "Buff",
  nerf: "Nerf",
  fix: "Fixed",
  honor: "Honor",
};
