export interface CourseDayModule {
  day: number;
  title: string;
  taskType: "learn" | "build" | "audit";
  minutes: number;
  artifactTitle: string;
}

export interface HuddleCourse {
  id: string;
  title: string;
  subtitle: string;
  category: "Systems & Infra" | "Frontend & Typecraft" | "Design & Craft";
  badge: string;
  instructor: string;
  instructorHandle: string;
  instructorAvatar: string;
  minutesPerDay: number;
  totalDays: number;
  bgClass: string;
  darkBgClass: string;
  accentHex: string;
  tintHex: string;
  darkTintHex: string;
  summary: string;
  modules: CourseDayModule[];
}

export const COURSE_CATEGORIES = [
  "All Courses",
  "Systems & Infra",
  "Frontend & Typecraft",
  "Design & Craft",
] as const;

export type CourseCategoryFilter = (typeof COURSE_CATEGORIES)[number];

export const HUDDLE_COURSES: HuddleCourse[] = [
  {
    id: "system-architecture",
    title: "System Architecture",
    subtitle: "Distributed caching, outbox streams, Sagas & CRDTs",
    category: "Systems & Infra",
    badge: "4-Day Sprint",
    instructor: "Elena Rostova & Marcus Vance",
    instructorHandle: "@erostova.sys",
    instructorAvatar: "/avatars/avatar-2.svg",
    minutesPerDay: 20,
    totalDays: 4,
    bgClass: "bg-[#FFF6F2]",
    darkBgClass: "dark:bg-[#241614]",
    accentHex: "#F46653",
    tintHex: "#FFD8CD",
    darkTintHex: "#D73525",
    summary:
      "Design resilient read/write architectures with single-flight locking, transactional outbox pipelines, and Saga compensation workflows.",
    modules: [
      {
        day: 1,
        title: "Probabilistic Early Cache Expiration",
        taskType: "learn",
        minutes: 20,
        artifactTitle: "Probabilistic Cache Expiration Algorithm",
      },
      {
        day: 2,
        title: "Idempotent Event Stream Ingestion",
        taskType: "build",
        minutes: 25,
        artifactTitle: "Idempotent Message Handler Spec",
      },
      {
        day: 3,
        title: "Distributed Transaction Compensation",
        taskType: "audit",
        minutes: 20,
        artifactTitle: "Distributed Saga Orchestration Engine",
      },
      {
        day: 4,
        title: "Multi-Region Consistency RFC Audit",
        taskType: "audit",
        minutes: 30,
        artifactTitle: "Multi-Region Consistency RFC Audit",
      },
    ],
  },
  {
    id: "nextjs-app-router",
    title: "Next.js App Router",
    subtitle: "Streaming RSCs, optimistic mutations & edge cache tags",
    category: "Frontend & Typecraft",
    badge: "4-Day Sprint",
    instructor: "Carlos Mendez & Amina Diallo",
    instructorHandle: "@carlos.next",
    instructorAvatar: "/avatars/avatar-5.svg",
    minutesPerDay: 20,
    totalDays: 4,
    bgClass: "bg-[#EDFEFF]",
    darkBgClass: "dark:bg-[#122026]",
    accentHex: "#0088C5",
    tintHex: "#DEFAFF",
    darkTintHex: "#2CC8FF",
    summary:
      "Master server-first rendering boundaries, Suspense waterfalls, useOptimistic mutations, and tag-based edge invalidation.",
    modules: [
      {
        day: 1,
        title: "React Server Components & Streaming Architecture",
        taskType: "learn",
        minutes: 20,
        artifactTitle: "Streaming Next.js Layout Architecture",
      },
      {
        day: 2,
        title: "Optimistic UI Updates & Server Actions",
        taskType: "build",
        minutes: 25,
        artifactTitle: "Optimistic Mutation Hook Implementation",
      },
      {
        day: 3,
        title: "Edge Runtime Caching & Tag Invalidation",
        taskType: "audit",
        minutes: 20,
        artifactTitle: "Edge Cache Invalidation Matrix",
      },
      {
        day: 4,
        title: "Production Bundle & Route Handler Audit",
        taskType: "audit",
        minutes: 30,
        artifactTitle: "Production Route Handler Audit",
      },
    ],
  },
  {
    id: "typescript-core",
    title: "TypeScript Core",
    subtitle: "Template literal DSLs, conditional types & exhaustive unions",
    category: "Frontend & Typecraft",
    badge: "4-Day Sprint",
    instructor: "Rachel Rivera & Kenji Sato",
    instructorHandle: "@rrivera.types",
    instructorAvatar: "/avatars/avatar-8.svg",
    minutesPerDay: 20,
    totalDays: 4,
    bgClass: "bg-[#FAF0FF]",
    darkBgClass: "dark:bg-[#1E1626]",
    accentHex: "#8F53DD",
    tintHex: "#EAD6FF",
    darkTintHex: "#AC7BF6",
    summary:
      "Turn the TypeScript compiler into a domain safety net using template string route parsers, infer pattern matching, and typed RPC clients.",
    modules: [
      {
        day: 1,
        title: "Template Literal Types & URL Router DSLs",
        taskType: "learn",
        minutes: 20,
        artifactTitle: "Type-Safe Route Matcher DSL",
      },
      {
        day: 2,
        title: "Recursive Conditional Types & Deep Immutability",
        taskType: "build",
        minutes: 25,
        artifactTitle: "Deep Immutable Utility Types",
      },
      {
        day: 3,
        title: "Discriminated Unions & Pattern Matching",
        taskType: "audit",
        minutes: 20,
        artifactTitle: "Exhaustive Pattern Matcher Library",
      },
      {
        day: 4,
        title: "Type-Safe API Client SDK Generation",
        taskType: "audit",
        minutes: 30,
        artifactTitle: "Type-Safe RPC Client SDK",
      },
    ],
  },
  {
    id: "ui-engineering",
    title: "UI Engineering & Design Systems",
    subtitle: "Semantic tokens, 60fps GPU motion & accessible focus traps",
    category: "Design & Craft",
    badge: "4-Day Sprint",
    instructor: "Sarah Jenkins & David Kim",
    instructorHandle: "@sarah_j",
    instructorAvatar: "/avatars/avatar-4.svg",
    minutesPerDay: 20,
    totalDays: 4,
    bgClass: "bg-[#ECFFF5]",
    darkBgClass: "dark:bg-[#12241B]",
    accentHex: "#007438",
    tintHex: "#D1FAE5",
    darkTintHex: "#00B875",
    summary:
      "Architect multi-tier CSS custom properties, compositor-only micro-animations, WCAG modal dialogs, and automated visual regression.",
    modules: [
      {
        day: 1,
        title: "Semantic Design Tokens & CSS Custom Properties",
        taskType: "learn",
        minutes: 20,
        artifactTitle: "Semantic Token Theme Engine",
      },
      {
        day: 2,
        title: "High-Performance GPU Layouts & Micro-Animations",
        taskType: "build",
        minutes: 25,
        artifactTitle: "GPU Accelerated Motion Components",
      },
      {
        day: 3,
        title: "Accessible Dialogs & Focus Trap Primitives",
        taskType: "audit",
        minutes: 20,
        artifactTitle: "Accessible Dialog Primitive Spec",
      },
      {
        day: 4,
        title: "Design System Architecture & Visual Regression",
        taskType: "audit",
        minutes: 30,
        artifactTitle: "Component Regression Suite Spec",
      },
    ],
  },
  {
    id: "presentation-craft",
    title: "Presentation & Pitch Craft",
    subtitle: "Action titles, data callouts & 3-act executive narrative arcs",
    category: "Design & Craft",
    badge: "4-Day Sprint",
    instructor: "Sarah Lin",
    instructorHandle: "@sarah_design",
    instructorAvatar: "/avatars/avatar-6.svg",
    minutesPerDay: 20,
    totalDays: 4,
    bgClass: "bg-[#FFFAE9]",
    darkBgClass: "dark:bg-[#241E11]",
    accentHex: "#AA6B00",
    tintHex: "#FFE2A9",
    darkTintHex: "#EBAB23",
    summary:
      "Turn dense technical findings into crisp headline-driven slide decks, high-contrast metric callouts, and timed executive rehearsals.",
    modules: [
      {
        day: 1,
        title: "Create your first presentation slide",
        taskType: "build",
        minutes: 20,
        artifactTitle: "Headline & Hook Slide Deck",
      },
      {
        day: 2,
        title: "Visual Hierarchy and Data Callouts",
        taskType: "build",
        minutes: 20,
        artifactTitle: "Data Visualization Slide",
      },
      {
        day: 3,
        title: "Story Arc and Narrative Pacing",
        taskType: "learn",
        minutes: 20,
        artifactTitle: "3-Act Presentation Outline",
      },
      {
        day: 4,
        title: "Live Rehearsal & Delivery Timing",
        taskType: "audit",
        minutes: 20,
        artifactTitle: "Timed 3-Minute Delivery Review",
      },
    ],
  },
  {
    id: "distributed-data",
    title: "Database Internals & Storage",
    subtitle: "Outbox CDC, WAL pipelines, transactions & latency tuning",
    category: "Systems & Infra",
    badge: "Community Track",
    instructor: "Sumaiya Kabir & Tanvir Rahman",
    instructorHandle: "@sumaiya.arch",
    instructorAvatar: "/avatars/avatar-2.svg",
    minutesPerDay: 20,
    totalDays: 4,
    bgClass: "bg-[#FFF5F8]",
    darkBgClass: "dark:bg-[#24141C]",
    accentHex: "#D03075",
    tintHex: "#FFEBF5",
    darkTintHex: "#ED6295",
    summary:
      "Compare transactional outbox patterns with Debezium CDC, tune query plans, and eliminate dual-write race conditions across services.",
    modules: [
      {
        day: 1,
        title: "Transactional Outbox & WAL Streaming",
        taskType: "learn",
        minutes: 20,
        artifactTitle: "CDC Outbox Delivery Matrix",
      },
      {
        day: 2,
        title: "Connection Pooling & Failover Checklists",
        taskType: "build",
        minutes: 20,
        artifactTitle: "PgBouncer Failover Runbook",
      },
      {
        day: 3,
        title: "Bloom Filters & Edge Read Path Tuning",
        taskType: "audit",
        minutes: 20,
        artifactTitle: "Read Path Latency Profile",
      },
      {
        day: 4,
        title: "Consistency & Partition Tolerance Audit",
        taskType: "audit",
        minutes: 25,
        artifactTitle: "Storage Engine Benchmark Note",
      },
    ],
  },
];

export interface LandingFaqItem {
  question: string;
  answer: string;
}

export const HUDDLE_FAQ_ITEMS: LandingFaqItem[] = [
  {
    question: "What is Huddle and how does it work?",
    answer:
      "Huddle is a deliberate practice workspace built around focused 4-day sprints. Instead of watching long passive playlists, you complete one structured daily build, architecture decision, or code workbench audit in 15 to 25 minutes—turning every session into real technical proof.",
  },
  {
    question: "How does Spark personalize my learning roadmap?",
    answer:
      "Through our 5-step Technical Onboarding Survey, Spark maps your core disciplines, mental-model hobbies, career stage, and target role to generate a customized Roadmap and starting sprint calibrated to your available daily time.",
  },
  {
    question: "What happens if I miss a sprint day? Do streaks punish me?",
    answer:
      "Never. Huddle uses zero-penalty reshuffling: missed milestones shift forward smoothly without breaking your momentum or resetting your hard-earned progress, because consistent engineering growth beats streak anxiety.",
  },
  {
    question: "What is the Growth Map?",
    answer:
      "The Growth Map visualizes your skill health across disciplines with a 5-axis technical radar chart, a 12-week activity heatmap, your structured Roadmap milestones, and verified portfolio artifacts.",
  },
  {
    question: "How do Squads and Communities work?",
    answer:
      "Inside Huddle, you can join 4-person deliberate practice squads to share daily standups, clear technical blockers, and ship team blueprints—or exchange architecture RFCs and discussions inside domain-specific Communities.",
  },
  {
    question: "Is Huddle free to use?",
    answer:
      "Yes. You can launch Live Demo immediately with no sign-up required to explore the dashboard, Growth Map, Squads, and Code Workbench, or create a free Huddle account to save your personalized sprints and artifacts.",
  },
];

export const ECOSYSTEM_COLUMNS = [
  {
    title: "Trending Sprints",
    rotateClass: "md:rotate-[-1deg]",
    links: [
      { label: "System Architecture", href: "/app?tab=dashboard" },
      { label: "Next.js App Router", href: "/app?tab=explore" },
      { label: "TypeScript Core", href: "/app?tab=explore" },
      { label: "UI Engineering & Tokens", href: "/app?tab=explore" },
      { label: "Presentation & Pitch Craft", href: "/app?tab=explore" },
    ],
  },
  {
    title: "Workspaces",
    rotateClass: "md:rotate-[1.5deg]",
    links: [
      { label: "My 4-Day Sprint", href: "/app?tab=dashboard" },
      { label: "Growth Map & Radar", href: "/app?tab=growth_map" },
      { label: "Deliberate Squads", href: "/app?tab=squad" },
      { label: "Engineering Communities", href: "/app?tab=community" },
      { label: "Verified Proof Profile", href: "/app?tab=profile" },
    ],
  },
  {
    title: "Quick Actions",
    rotateClass: "md:rotate-[-0.75deg]",
    links: [
      { label: "Create Free Account", href: "/auth/signup" },
      { label: "Sign in to Workspace", href: "/auth/login" },
      { label: "Explore Topic Guides", href: "/app?tab=explore" },
      { label: "Reset Password", href: "/auth/forgot-password" },
      { label: "Admin Console", href: "/admin" },
    ],
  },
];
