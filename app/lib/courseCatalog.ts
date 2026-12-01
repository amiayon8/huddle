import htmlRoadmapRaw from "../data/html_course_roadmap.json";
import calculusRoadmapRaw from "../data/essence_of_calculus_roadmap.json";
import type {
  CourseChallenge,
  CourseId,
  CourseMetadata,
  CourseQuizItem,
  CourseScheduleDay,
  CourseVideoItem,
  JourneyStep,
  SkillRoadmap,
  SprintChecklist,
  SprintTask,
} from "../types/huddle";

export const HTML_COURSE_ID: CourseId = "basic-html";
export const CALCULUS_COURSE_ID: CourseId = "essence-of-calculus";

export interface CourseRoadmapJson {
  courseMetadata: CourseMetadata;
  schedule: CourseScheduleDay[];
}

export interface CourseRoadmap {
  id: CourseId;
  shortTitle: string;
  category: "Web Foundations" | "Visual Mathematics";
  badge: string;
  accentColor: string;
  courseMetadata: CourseMetadata;
  schedule: CourseScheduleDay[];
}

const htmlData = htmlRoadmapRaw as CourseRoadmapJson;
const calculusData = calculusRoadmapRaw as CourseRoadmapJson;

export const HTML_COURSE: CourseRoadmap = {
  id: HTML_COURSE_ID,
  shortTitle: "Basic HTML",
  category: "Web Foundations",
  badge: "7-Day Sprint",
  accentColor: "#F46653",
  courseMetadata: htmlData.courseMetadata,
  schedule: htmlData.schedule,
};

export const CALCULUS_COURSE: CourseRoadmap = {
  id: CALCULUS_COURSE_ID,
  shortTitle: "Essence of Calculus",
  category: "Visual Mathematics",
  badge: "12-Day Deep-Dive",
  accentColor: "#00B875",
  courseMetadata: calculusData.courseMetadata,
  schedule: calculusData.schedule,
};

export const COURSES: CourseRoadmap[] = [HTML_COURSE, CALCULUS_COURSE];

export const COURSE_BY_ID: Record<CourseId, CourseRoadmap> = {
  "basic-html": HTML_COURSE,
  "essence-of-calculus": CALCULUS_COURSE,
};

export const DEFAULT_COURSE_ID: CourseId = HTML_COURSE_ID;

/**
 * Resolve any course identifier or course title string to one of the two
 * canonical courses defined by the user's JSON roadmaps.
 */
export function resolveCourseId(input?: string | null): CourseId {
  if (!input) return DEFAULT_COURSE_ID;
  const normalized = input.trim().toLowerCase();
  if (
    normalized === CALCULUS_COURSE_ID ||
    normalized === calculusData.courseMetadata.courseTitle.toLowerCase() ||
    normalized.includes("calculus")
  ) {
    return CALCULUS_COURSE_ID;
  }
  return HTML_COURSE_ID;
}

/**
 * Returns true only when a string corresponds to one of the two canonical JSON courses.
 */
export function isCanonicalCourseTitle(input?: string | null): boolean {
  if (!input) return false;
  const normalized = input.trim().toLowerCase();
  return (
    normalized === HTML_COURSE_ID ||
    normalized === CALCULUS_COURSE_ID ||
    normalized === htmlData.courseMetadata.courseTitle.toLowerCase() ||
    normalized === calculusData.courseMetadata.courseTitle.toLowerCase() ||
    normalized === HTML_COURSE.shortTitle.toLowerCase() ||
    normalized === CALCULUS_COURSE.shortTitle.toLowerCase()
  );
}

export function getCourseById(courseId?: string | null): CourseRoadmap {
  return COURSE_BY_ID[resolveCourseId(courseId)];
}

export function parseDurationToSeconds(duration: string): number {
  const parts = duration
    .trim()
    .split(":")
    .map((p) => Number.parseInt(p, 10))
    .filter((n) => !Number.isNaN(n));
  if (parts.length === 2) {
    return parts[0] * 60 + parts[1];
  }
  if (parts.length === 3) {
    return parts[0] * 3600 + parts[1] * 60 + parts[2];
  }
  return 0;
}

export function parseWatchTimeToMinutes(watchTime: string): number {
  let totalSeconds = 0;
  const hours = watchTime.match(/(\d+)\s*h/i);
  const mins = watchTime.match(/(\d+)\s*m/i);
  const secs = watchTime.match(/(\d+)\s*s/i);
  if (hours) totalSeconds += Number.parseInt(hours[1], 10) * 3600;
  if (mins) totalSeconds += Number.parseInt(mins[1], 10) * 60;
  if (secs) totalSeconds += Number.parseInt(secs[1], 10);
  if (totalSeconds <= 0) return 5;
  return Math.max(1, Math.round(totalSeconds / 60));
}

const HUDDLE_VIDEO_CDN_BASE = "https://cdn.thenicedev.xyz/public/huddle";

export function getCourseVideoUrl(courseId: CourseId, videoId: number): string {
  const folder = courseId === HTML_COURSE_ID ? "html" : "calculus";
  return `${HUDDLE_VIDEO_CDN_BASE}/${folder}/${videoId}.mp4`;
}

export function getCourseTaskId(
  courseId: CourseId,
  dayNumber: number,
  sprintId?: string
): string {
  return sprintId ? `${sprintId}-${courseId}-day-${dayNumber}` : `${courseId}-day-${dayNumber}`;
}

export function getCourseDay(
  courseIdInput: string | null | undefined,
  dayNumber: number
): CourseScheduleDay | undefined {
  const course = getCourseById(courseIdInput);
  return course.schedule.find((d) => d.day === dayNumber);
}

export function getCourseDayByTaskId(
  taskId: string,
  fallbackCourseId?: string | null,
  fallbackDayNumber?: number
): { course: CourseRoadmap; day: CourseScheduleDay } {
  for (const course of COURSES) {
    const match = taskId.match(new RegExp(`${course.id}-day-(\\d+)$`));
    if (match) {
      const parsedDay = Number.parseInt(match[1], 10);
      const found = course.schedule.find((d) => d.day === parsedDay);
      if (found) return { course, day: found };
    }
  }
  const course = getCourseById(fallbackCourseId);
  const day =
    (fallbackDayNumber
      ? course.schedule.find((d) => d.day === fallbackDayNumber)
      : undefined) || course.schedule[0];
  return { course, day };
}

export function buildSprintTaskFromCourseDay(
  course: CourseRoadmap,
  day: CourseScheduleDay,
  options?: {
    sprintId?: string;
    completed?: boolean;
    completedAt?: string;
    submittedEvidence?: string;
    evidenceVerified?: boolean;
  }
): SprintTask {
  const challenge: CourseChallenge | null = day.challenge;
  const videoSummary = `${day.videos.length} video${day.videos.length === 1 ? "" : "s"} (${day.totalWatchTime}) & ${day.quiz.length} concept check question${day.quiz.length === 1 ? "" : "s"}`;

  const description = challenge ? challenge.description : videoSummary;

  const taskType: SprintTask["type"] =
    challenge?.type === "capstone"
      ? "real_world_proof"
      : challenge?.type === "checkpoint"
      ? "build"
      : "learn";

  const subtasks =
    challenge?.type === "checkpoint"
      ? challenge.requirements.map((req, idx) => ({
          id: `${course.id}-d${day.day}-req-${idx + 1}`,
          title: req,
          completed: Boolean(options?.completed),
        }))
      : challenge?.type === "capstone"
      ? challenge.sections.map((sec, idx) => ({
          id: `${course.id}-d${day.day}-sec-${idx + 1}`,
          title: `${sec.sectionName} (${sec.tasks.length} tasks)`,
          completed: Boolean(options?.completed),
        }))
      : day.videos.map((v) => ({
          id: `${course.id}-d${day.day}-v${v.videoId}`,
          title: `${v.title} (${v.duration})`,
          completed: Boolean(options?.completed),
        }));

  return {
    id: getCourseTaskId(course.id, day.day, options?.sprintId),
    dayNumber: day.day,
    title: day.title,
    description,
    type: taskType,
    creatorName: course.shortTitle,
    creatorHandle: course.courseMetadata.targetShowcase,
    creatorAvatar: "",
    estimatedMinutes: parseWatchTimeToMinutes(day.totalWatchTime),
    completed: Boolean(options?.completed),
    completedAt: options?.completedAt,
    producesArtifact: Boolean(challenge),
    artifactTitle: challenge?.title,
    artifactType:
      course.id === HTML_COURSE_ID
        ? challenge?.type === "capstone"
          ? "live_demo"
          : "code"
        : "summary",
    realWorldActionDescription: challenge?.description,
    subtasks,
    submittedEvidence: options?.submittedEvidence,
    evidenceVerified: options?.evidenceVerified,
    courseId: course.id,
    totalWatchTime: day.totalWatchTime,
    videos: day.videos.map((v) => ({
      ...v,
      url: getCourseVideoUrl(course.id, v.videoId),
    })),
    quiz: day.quiz,
    challenge,
  };
}

export function buildSprintFromCourse(
  courseIdInput?: string | null,
  sprintId = "sprint-1",
  completedDayNumbers: number[] = [],
  existingTasksById: Record<
    string,
    { completed?: boolean; completedAt?: string; submittedEvidence?: string; evidenceVerified?: boolean }
  > = {}
): SprintChecklist {
  const course = getCourseById(courseIdInput);
  const completedSet = new Set(completedDayNumbers);

  const tasks: SprintTask[] = course.schedule.map((day) => {
    const taskId = getCourseTaskId(course.id, day.day, sprintId);
    const shortId = getCourseTaskId(course.id, day.day);
    const prev = existingTasksById[taskId] || existingTasksById[shortId];
    const isCompleted = Boolean(prev?.completed) || completedSet.has(day.day);
    return buildSprintTaskFromCourseDay(course, day, {
      sprintId,
      completed: isCompleted,
      completedAt: prev?.completedAt,
      submittedEvidence: prev?.submittedEvidence,
      evidenceVerified: prev?.evidenceVerified,
    });
  });

  const firstIncomplete = tasks.find((t) => !t.completed);
  const currentDay = firstIncomplete
    ? firstIncomplete.dayNumber
    : course.courseMetadata.totalDays;

  return {
    id: sprintId,
    skillTitle: course.courseMetadata.courseTitle,
    careerMilestone: course.courseMetadata.pedagogicalDesign.milestones,
    durationDays: course.courseMetadata.totalDays,
    currentDay,
    tasks,
    mascotNarration: `${course.courseMetadata.courseTitle} — ${course.courseMetadata.pedagogicalDesign.pacing}.`,
    reshuffleCount: 0,
    courseId: course.id,
    courseMetadata: course.courseMetadata,
  };
}

export function getCourseMilestones(courseIdInput?: string | null): Array<{
  day: number;
  taskId: string;
  dayTitle: string;
  challenge: CourseChallenge;
  totalItems: number;
}> {
  const course = getCourseById(courseIdInput);
  return course.schedule
    .filter((d): d is CourseScheduleDay & { challenge: CourseChallenge } => Boolean(d.challenge))
    .map((d) => ({
      day: d.day,
      taskId: getCourseTaskId(course.id, d.day),
      dayTitle: d.title,
      challenge: d.challenge,
      totalItems:
        d.challenge.type === "checkpoint"
          ? d.challenge.requirements.length
          : d.challenge.sections.reduce((acc, s) => acc + s.tasks.length, 0),
    }));
}

export interface SearchableCourseEntry {
  id: string;
  kind: "course" | "day" | "video" | "challenge";
  courseId: CourseId;
  courseTitle: string;
  dayNumber?: number;
  title: string;
  subtitle: string;
  badge: string;
}

export function buildSearchableCourseItems(): SearchableCourseEntry[] {
  const items: SearchableCourseEntry[] = [];
  for (const course of COURSES) {
    items.push({
      id: course.id,
      kind: "course",
      courseId: course.id,
      courseTitle: course.courseMetadata.courseTitle,
      title: course.courseMetadata.courseTitle,
      subtitle: `${course.courseMetadata.totalDays} days · ${course.courseMetadata.totalVideos} videos · ${course.courseMetadata.totalWatchTime}`,
      badge: course.badge,
    });
    for (const day of course.schedule) {
      items.push({
        id: getCourseTaskId(course.id, day.day),
        kind: "day",
        courseId: course.id,
        courseTitle: course.shortTitle,
        dayNumber: day.day,
        title: `Day ${day.day}: ${day.title}`,
        subtitle: `${day.videos.length} video${day.videos.length === 1 ? "" : "s"} (${day.totalWatchTime}) · ${day.quiz.length} quiz questions`,
        badge: course.shortTitle,
      });
      if (day.challenge) {
        items.push({
          id: `${course.id}-challenge-${day.challenge.challengeId}`,
          kind: "challenge",
          courseId: course.id,
          courseTitle: course.shortTitle,
          dayNumber: day.day,
          title: day.challenge.title,
          subtitle: day.challenge.description,
          badge: day.challenge.type === "capstone" ? "Final Capstone" : `Day ${day.day} Checkpoint`,
        });
      }
      for (const video of day.videos) {
        items.push({
          id: `${course.id}-video-${day.day}-${video.videoId}`,
          kind: "video",
          courseId: course.id,
          courseTitle: course.shortTitle,
          dayNumber: day.day,
          title: video.title,
          subtitle: `Day ${day.day} (${day.title}) · ${video.duration}`,
          badge: "Video Lesson",
        });
      }
    }
  }
  return items;
}

export function getCourseTotalQuizCount(courseIdInput?: string | null): number {
  const course = getCourseById(courseIdInput);
  return course.schedule.reduce((acc, day) => acc + day.quiz.length, 0);
}

export function getCourseHighlightCards(): Array<{
  id: string;
  courseId: CourseId;
  courseShortTitle: string;
  dayNumber: number;
  badge: string;
  title: string;
  description: string;
  metrics: string;
  accentColor: string;
}> {
  const cards: Array<{
    id: string;
    courseId: CourseId;
    courseShortTitle: string;
    dayNumber: number;
    badge: string;
    title: string;
    description: string;
    metrics: string;
    accentColor: string;
  }> = [];

  for (const course of COURSES) {
    for (const day of course.schedule) {
      if (day.challenge) {
        const countLabel =
          day.challenge.type === "checkpoint"
            ? `${day.challenge.requirements.length} requirements`
            : `${day.challenge.sections.length} build sections`;
        cards.push({
          id: `${course.id}-${day.challenge.challengeId}`,
          courseId: course.id,
          courseShortTitle: course.shortTitle,
          dayNumber: day.day,
          badge:
            day.challenge.type === "capstone"
              ? "Final Boss Capstone"
              : `Day ${day.day} Checkpoint`,
          title: day.challenge.title,
          description: day.challenge.description,
          metrics: `${day.totalWatchTime} · ${day.quiz.length} MCQs · ${countLabel}`,
          accentColor: course.accentColor,
        });
      }
    }
  }
  return cards;
}

export function buildSkillRoadmapFromCourse(
  courseIdInput?: string | null,
  completedDayNumbers: number[] = []
): SkillRoadmap {
  const course = getCourseById(courseIdInput);
  const completedSet = new Set(completedDayNumbers);
  const firstIncompleteDay =
    course.schedule.find((d) => !completedSet.has(d.day))?.day ||
    course.courseMetadata.totalDays;

  const steps: JourneyStep[] = course.schedule.map((d) => {
    const done = completedSet.has(d.day);
    return {
      id: `${course.id}-step-${d.day}`,
      skillId: course.id,
      stepNumber: d.day,
      title: `Day ${d.day}: ${d.title}`,
      description: d.challenge
        ? d.challenge.description
        : `${d.videos.length} video(s) (${d.totalWatchTime}) · ${d.quiz.length} MCQs`,
      estimatedMinutes: parseWatchTimeToMinutes(d.totalWatchTime),
      type: d.challenge ? "checklist" : "video",
      creatorName: course.shortTitle,
      creatorHandle: course.courseMetadata.targetShowcase,
      creatorAvatar: "",
      status: done ? "completed" : d.day === firstIncompleteDay ? "current" : "upcoming",
    };
  });

  const milestones = course.schedule
    .filter((d) => Boolean(d.challenge))
    .map((d) => ({
      id: `${course.id}-${d.challenge!.challengeId}`,
      title: d.challenge!.title,
      stepNumber: d.day,
      reached: completedSet.has(d.day),
    }));

  return {
    skillId: course.id,
    skillTitle: course.courseMetadata.courseTitle,
    skillIcon: course.id === "basic-html" ? "globe" : "sigma",
    currentStepIndex: firstIncompleteDay,
    totalSteps: course.courseMetadata.totalDays,
    steps,
    milestones,
  };
}

export type {
  CourseId,
  CourseVideoItem,
  CourseQuizItem,
  CourseChallenge,
  CourseScheduleDay,
  CourseMetadata,
};
