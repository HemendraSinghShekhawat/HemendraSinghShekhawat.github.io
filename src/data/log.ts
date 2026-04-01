// ─── LogEntry reference ──────────────────────────────────────────────────────
//
//  {
//    date:        "YYYY-MM-DD"   required  start date
//    ended:       "YYYY-MM-DD"   optional  fill in when done; renders as a date
//                                          range and dims the row
//    type:        LogType        required  see allowed values below
//    title:       string         required
//    description: string         optional  shown in muted text below the title
//    url:         string         optional  external link (GitHub, demo…)
//                                          rendered as "github →"
//    blogSlug:    string         optional  slug of a post in src/content/blog/
//                                          rendered as "post →" → /blog/{slug}
//  }
//
//  LogType allowed values:
//    "shipped"  — finished, released work          (accent colour)
//    "started"  — in-progress experiment / project (muted)
//    "reading"  — book or article in progress      (muted)
//
// ─────────────────────────────────────────────────────────────────────────────

export type LogType = "shipped" | "started" | "reading";

export interface LogEntry {
  date: string; // YYYY-MM-DD — start date
  ended?: string; // YYYY-MM-DD — when present, marks the entry as finished
  type: LogType;
  title: string;
  description?: string;
  url?: string; // GitHub or external link
  blogSlug?: string; // slug of an internal /blog/[slug] post
}

// Changelog — newest first
export const log: LogEntry[] = [
  {
    date: "2026-03-26",
    type: "started",
    title: "Gyro-based driving game",
    description:
      "Phone as a game controller, streaming gyro data over WebSockets to steer in-browser.",
  },
  {
    date: "2026-03-11",
    type: "reading",
    title: "Designing Data-Intensive Applications",
  },
];
