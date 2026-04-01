// ─── now reference ───────────────────────────────────────────────────────────
//
//  lastUpdated:  "YYYY-MM-DD"   required  shown in the page header
//
//  workingOn:    array          each item:
//    { title: string }          required  one-line description of active work
//
//  reading:      string[]       plain list of book / article titles
//
//  recentlyDone: array          each item:
//    { title: string            required
//      date:   "YYYY-MM-DD" }  required  shown as a relative date ("2 days ago")
//
//  upcoming:     array          each item:
//    { title:     string        required
//      date:      "YYYY-MM-DD" required  MUST be a future date or it won't render
//      tentative: boolean       required  true adds a "?" marker to the date
//      url:       string        optional  link shown next to the item; use ""
//                                         to leave blank }
//
// ─────────────────────────────────────────────────────────────────────────────

export const now = {
  lastUpdated: "2026-03-30",
  workingOn: [
    { title: "Turning my phone into a game controller (gyro-based steering)" },
    { title: "Learning Websockets" },
  ],
  reading: ["Designing Data-Intensive Applications"],
  // Small wins: learning goals, finished habits, quick experiments
  recentlyDone: [] as { title: string; date: string }[],
  upcoming: [
    {
      title: "Prototyping the driving game to react to mobile gyro inputs.",
      date: "2026-04-11",
      tentative: true,
      url: "",
    },
    {
      title:
        "Sprite generation from video, for hover preview and thumbnail hover preview",
      date: "2026-04-25",
      tentative: false,
      url: "",
    },
  ],
};
