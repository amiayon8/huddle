import {
  CALCULUS_COURSE,
  COURSES,
  CourseChallenge,
  CourseId,
  CourseMetadata,
  CourseScheduleDay,
  HTML_COURSE,
} from "../../lib/courseCatalog";

export interface CourseDayModule {
  day: number;
  title: string;
  taskType: "learn" | "checkpoint" | "capstone";
  totalWatchTime: string;
  videoCount: number;
  quizCount: number;
  challenge: CourseChallenge | null;
}

export interface HuddleCourse {
  id: CourseId;
  title: string;
  shortTitle: string;
  subtitle: string;
  category: "Web Foundations" | "Visual Mathematics";
  badge: string;
  totalDays: number;
  totalVideos: number;
  totalWatchTime: string;
  bgClass: string;
  darkBgClass: string;
  accentHex: string;
  tintHex: string;
  darkTintHex: string;
  courseMetadata: CourseMetadata;
  summary: string;
  modules: CourseDayModule[];
  schedule: CourseScheduleDay[];
}

export const COURSE_CATEGORIES = [
  "All Courses",
  "Web Foundations",
  "Visual Mathematics",
] as const;

export type CourseCategoryFilter = (typeof COURSE_CATEGORIES)[number];

const COURSE_THEME: Record<
  CourseId,
  {
    bgClass: string;
    darkBgClass: string;
    accentHex: string;
    tintHex: string;
    darkTintHex: string;
  }
> = {
  "basic-html": {
    bgClass: "bg-[#FFF6F2]",
    darkBgClass: "dark:bg-[#241614]",
    accentHex: "#F46653",
    tintHex: "#FFD8CD",
    darkTintHex: "#D73525",
  },
  "essence-of-calculus": {
    bgClass: "bg-[#ECFFF5]",
    darkBgClass: "dark:bg-[#12241B]",
    accentHex: "#00B875",
    tintHex: "#C7F9DF",
    darkTintHex: "#007438",
  },
};

export const HUDDLE_COURSES: HuddleCourse[] = COURSES.map((course) => {
  const palette = COURSE_THEME[course.id];
  return {
    id: course.id,
    title: course.courseMetadata.courseTitle,
    shortTitle: course.shortTitle,
    subtitle: course.courseMetadata.pedagogicalDesign.pacing,
    category: course.category,
    badge: course.badge,
    totalDays: course.courseMetadata.totalDays,
    totalVideos: course.courseMetadata.totalVideos,
    totalWatchTime: course.courseMetadata.totalWatchTime,
    ...palette,
    courseMetadata: course.courseMetadata,
    summary: `${course.courseMetadata.pedagogicalDesign.assessments}. ${course.courseMetadata.pedagogicalDesign.milestones}.`,
    modules: course.schedule.map((d) => ({
      day: d.day,
      title: d.title,
      taskType: d.challenge
        ? d.challenge.type === "capstone"
          ? "capstone"
          : "checkpoint"
        : "learn",
      totalWatchTime: d.totalWatchTime,
      videoCount: d.videos.length,
      quizCount: d.quiz.length,
      challenge: d.challenge,
    })),
    schedule: course.schedule,
  };
});

export interface LandingFaqItem {
  question: string;
  answer: string;
}

export const HUDDLE_FAQ_ITEMS: LandingFaqItem[] = [
  {
    question: "Which courses are available on Huddle?",
    answer: `Huddle currently offers two complete, structured roadmaps: "${HTML_COURSE.courseMetadata.courseTitle}" (${HTML_COURSE.courseMetadata.totalDays} days, ${HTML_COURSE.courseMetadata.totalVideos} videos, ${HTML_COURSE.courseMetadata.totalWatchTime}) and "${CALCULUS_COURSE.courseMetadata.courseTitle}" (${CALCULUS_COURSE.courseMetadata.totalDays} days, ${CALCULUS_COURSE.courseMetadata.totalVideos} videos, ${CALCULUS_COURSE.courseMetadata.totalWatchTime}).`,
  },
  {
    question: "How does Basic HTML: 7-Day Interactive Sprint work?",
    answer: `${HTML_COURSE.courseMetadata.pedagogicalDesign.pacing}, paired with ${HTML_COURSE.courseMetadata.pedagogicalDesign.assessments.toLowerCase()}, plus ${HTML_COURSE.courseMetadata.pedagogicalDesign.milestones}.`,
  },
  {
    question: "How is Essence of Calculus structured?",
    answer: `${CALCULUS_COURSE.courseMetadata.pedagogicalDesign.pacing}, with ${CALCULUS_COURSE.courseMetadata.pedagogicalDesign.assessments.toLowerCase()}, plus ${CALCULUS_COURSE.courseMetadata.pedagogicalDesign.milestones}. All mathematical expressions render cleanly with KaTeX.`,
  },
  {
    question: "What happens if I need to pause or switch between courses?",
    answer:
      "You can switch freely between Basic HTML (7 days) and Essence of Calculus (12 days) at any time from your dashboard, or reshuffle sprint tasks without losing completed days or quiz scores.",
  },
  {
    question: "Can I preview the courses before creating an account?",
    answer:
      "Yes. Click Try Demo to jump directly into the interactive workspace and open either course's daily video playlists, multiple-choice quizzes, checkpoints, and final capstone.",
  },
];

export const ECOSYSTEM_COLUMNS = [
  {
    title: "Courses",
    rotateClass: "md:rotate-[-1deg]",
    links: [
      {
        label: HTML_COURSE.courseMetadata.courseTitle,
        href: "/app?course=basic-html",
      },
      {
        label: CALCULUS_COURSE.courseMetadata.courseTitle,
        href: "/app?course=essence-of-calculus",
      },
      { label: "Course Browser", href: "/app?tab=explore" },
    ],
  },
  {
    title: "Workspaces",
    rotateClass: "md:rotate-[1.5deg]",
    links: [
      { label: "Sprint Pathway", href: "/app?tab=dashboard" },
      { label: "Growth Map & Radar", href: "/app?tab=growth_map" },
      { label: "Study Groups", href: "/app?tab=squad" },
      { label: "Discussions", href: "/app?tab=community" },
      { label: "Progress Profile", href: "/app?tab=profile" },
    ],
  },
  {
    title: "Quick Actions",
    rotateClass: "md:rotate-[-0.75deg]",
    links: [
      { label: "Create Free Account", href: "/auth/signup" },
      { label: "Sign in to Workspace", href: "/auth/login" },
      { label: "Explore All Modules", href: "/app?tab=explore" },
      { label: "Reset Password", href: "/auth/forgot-password" },
      { label: "Admin Console", href: "/admin" },
    ],
  },
];
