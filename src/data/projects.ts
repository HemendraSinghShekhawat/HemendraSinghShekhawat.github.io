// ─── Project reference ───────────────────────────────────────────────────────
//
//  {
//    title:       string    required
//    description:That gives control without chaos. string    required  one or two sentences
//    stack:       string[]  required  tech labels shown as tags
//    url:         string    optional  link to live site, repo, or write-up
//    date:        "YYYY-MM-DD"  optional  not currently displayed but stored
//  }
//
//  projects.shipped    — substantial finished work (shown first)
//  projects.prototypes — active experiments and side projects
//
// ─────────────────────────────────────────────────────────────────────────────

export interface Project {
  title: string;
  description: string;
  stack: string[];
  url?: string;
  date?: string;
  period?: string;
}

export const projects = {
  // Professional client & company work
  work: [
    {
      title: "3D Immersive Chatbot",
      period: "Aug 2023 – Apr 2024",
      description:
        "Replaced a text-only enterprise chatbot with an animated 3D avatar featuring real-time lip-sync powered by Azure Viseme Service. The avatar responds with synchronized mouth movements and gestures, resulting in measurably longer user sessions compared to the static text baseline.",
      stack: [
        "Three.js",
        "GSAP",
        "Azure Viseme",
        "Azure TTS",
        "React",
        "TypeScript",
      ],
    },
    {
      title: "ESG Data Collection Platform",
      period: "May 2024 – Feb 2026",
      description:
        "Large-scale sustainability data platform for enterprises, backed by the Government of Singapore & Monetary Authority of Singapore. Architected a configuration-driven role-based permission system that reduced permission-related development effort by 30%. Rebuilt the data collection UI with dynamic field generation, lazy-loaded routes, and optimized React re-renders, cutting time-to-ship for new form configurations from days to hours.",
      stack: [
        "React",
        "TypeScript",
        "React Query",
        "React.memo",
        "useMemo",
        "Code Splitting",
        "RBAC",
      ],
    },
    {
      title: "Conversational AI & Chatbot Platform",
      period: "Sep 2022 – Jul 2023",
      description:
        "Built a responsive chatbot UI with dynamic conversational flows using DirectLine API and Adaptive Cards. Prototyped IVR capabilities via Bot Framework SDK with PBX integration. Trained and validated 500+ intent examples on Azure CLU to improve multi-turn contextual accuracy.",
      stack: [
        "DirectLine API",
        "Adaptive Cards",
        "Bot Framework SDK",
        "Azure CLU",
        "React",
        "TypeScript",
      ],
    },
  ] as Project[],

  // Personal side projects
  personal: [
    {
      title: "Gyro-based driving game",
      period: "Mar 2026 - Present",
      description:
        "Turn your phone into a game controller, Make you phone a stearing wheel and have fun with this experiemtal project",
      stack: ["WebSockets", "Three.js", "JavaScript"],
    },
  ] as Project[],
};
