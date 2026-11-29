import { createClient } from "@supabase/supabase-js";
import {
  COURSES,
  HTML_COURSE,
  buildSprintFromCourse,
  buildSprintTaskFromCourseDay,
} from "../app/lib/courseCatalog";
import { getGravatarUrl } from "../app/lib/gravatar";

const supabaseUrl =
  process.env.NEXT_PUBLIC_SUPABASE_URL ||
  "https://puusreiewwibbegrznli.supabase.co";
const supabaseAnonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InB1dXNyZWlld3dpYmJlZ3J6bmxpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODgyNDYyNzEsImV4cCI6MjEwMzgyMjI3MX0.Bm13Uz3Pxt2Jrd_BufqC4Wx7g6mai4-dZ872VCibvm8";

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function clearLegacyMockCatalog() {
  await supabase.from("creator_posts").delete().neq("id", "");
  await supabase.from("creators").delete().neq("id", "");
  await supabase.from("binge_quizzes").delete().neq("skill_id", "");
  await supabase.from("macro_squad_updates").delete().neq("id", "");
  await supabase.from("skills_health").delete().neq("id", "");
  await supabase.from("roadmaps").delete().neq("skill_id", "");
  await supabase.from("career_timeline").delete().eq("user_id", "user-1");
  await supabase.from("portfolio_items").delete().eq("user_id", "user-1");
  await supabase.from("real_world_proofs").delete().eq("user_id", "user-1");
  await supabase.from("squad_activity_pings").delete().neq("id", "");
  await supabase.from("squad_members").delete().neq("id", "");
  await supabase.from("squads").delete().neq("id", "");
  await supabase.from("community_posts").delete().neq("id", "");
  await supabase.from("task_templates").delete().neq("id", "");
  await supabase.from("practice_curriculum").delete().neq("id", "");
  await supabase.from("questionnaire_config").delete().neq("id", "");
  await supabase.from("search_suggestions").delete().neq("id", "");
}

async function seedTaskTemplates() {
  const templates = COURSES.flatMap((course) =>
    course.schedule.map((day) => {
      const task = buildSprintTaskFromCourseDay(course, day);
      return {
        id: `template-${course.id}-day-${day.day}`,
        skill_category: course.courseMetadata.courseTitle,
        day_number: day.day,
        title: task.title,
        description: task.description,
        task_type: task.type,
        creator_name: course.shortTitle,
        creator_handle: course.courseMetadata.targetShowcase,
        creator_avatar: "",
        estimated_minutes: task.estimatedMinutes,
        produces_artifact: task.producesArtifact,
        artifact_title: task.artifactTitle || null,
        artifact_type: task.artifactType || null,
        real_world_action_description: task.realWorldActionDescription || null,
      };
    })
  );

  await supabase.from("task_templates").upsert(templates, { onConflict: "id" });
}

async function seedPracticeCurriculum() {
  for (const course of COURSES) {
    for (const day of course.schedule) {
      const record = {
        id: `${course.id}_day_${day.day}`,
        skill_id: course.id,
        day_number: day.day,
        video_lesson: {
          title: day.title,
          totalWatchTime: day.totalWatchTime,
          videos: day.videos,
        },
        course_sections: day.videos.map((v) => ({
          id: `v-${v.videoId}`,
          title: v.title,
          duration: v.duration,
        })),
        knowledge_check: day.quiz,
        briefing: {
          courseTitle: course.courseMetadata.courseTitle,
          pacing: course.courseMetadata.pedagogicalDesign.pacing,
        },
        exercise: day.challenge || {},
        artifact_draft: day.challenge?.title || day.title,
      };

      await supabase
        .from("practice_curriculum")
        .upsert(record, { onConflict: "id" });
    }
  }
}

async function seedQuestionnaireConfig() {
  const configs = [
    {
      id: "subj-html",
      category: "subjects",
      label: "Web Foundations & HTML",
      description:
        "Document structure, tags, forms, semantic markup & interactive web pages",
      badge: "Basic HTML (7d)",
      sort_order: 1,
    },
    {
      id: "subj-calc",
      category: "subjects",
      label: "Visual Mathematics & Calculus",
      description:
        "Derivatives, chain rule, integrals & geometric intuition",
      badge: "Calculus (12d)",
      sort_order: 2,
    },
    ...COURSES.map((course, idx) => ({
      id: `course-${course.id}`,
      category: "starting_skill",
      label: course.courseMetadata.courseTitle,
      description: `${course.courseMetadata.pedagogicalDesign.pacing} · ${course.courseMetadata.pedagogicalDesign.milestones}`,
      badge: course.badge,
      sort_order: idx + 1,
    })),
  ];

  await supabase
    .from("questionnaire_config")
    .upsert(configs, { onConflict: "id" });
}

async function seedSearchSuggestions() {
  const suggestions = [
    {
      id: "search-html",
      title: HTML_COURSE.courseMetadata.courseTitle,
      category: "Track",
      type: "skill",
      target_id: HTML_COURSE.id,
      description: `${HTML_COURSE.courseMetadata.totalDays} days · ${HTML_COURSE.courseMetadata.totalVideos} videos · ${HTML_COURSE.courseMetadata.totalWatchTime}`,
      is_trending: true,
    },
    {
      id: "search-calc",
      title: COURSES[1].courseMetadata.courseTitle,
      category: "Track",
      type: "skill",
      target_id: COURSES[1].id,
      description: `${COURSES[1].courseMetadata.totalDays} days · ${COURSES[1].courseMetadata.totalVideos} videos · ${COURSES[1].courseMetadata.totalWatchTime}`,
      is_trending: true,
    },
  ];

  await supabase
    .from("search_suggestions")
    .upsert(suggestions, { onConflict: "id" });
}

async function resetDemoUserBaseline() {
  const sprintModel = buildSprintFromCourse(HTML_COURSE.id, "sprint-1");

  await supabase
    .from("profiles")
    .update({
      name: "Demo Learner",
      handle: "@demo",
      email: "demo@huddle.local",
      avatar: getGravatarUrl("demo@huddle.local"),
      bio: `${HTML_COURSE.courseMetadata.courseTitle} learner`,
      streak: 0,
      max_streak: 0,
      reputation: 0,
      squad_id: null,
      macro_squad_id: null,
      primary_goal: HTML_COURSE.courseMetadata.courseTitle,
      career_milestone: HTML_COURSE.courseMetadata.pedagogicalDesign.milestones,
      onboarding_completed: true,
      survey_data: null,
      focus_seconds_today: 0,
      is_timer_running: false,
      total_focus_seconds: 0,
    })
    .eq("id", "user-1");

  await supabase
    .from("sprints")
    .upsert(
      {
        id: "sprint-1",
        user_id: "user-1",
        skill_title: sprintModel.skillTitle,
        career_milestone: sprintModel.careerMilestone,
        duration_days: sprintModel.durationDays,
        current_day: 1,
        mascot_narration: sprintModel.mascotNarration,
        reshuffle_count: 0,
      },
      { onConflict: "id" }
    );

  await supabase.from("sprint_tasks").delete().eq("sprint_id", "sprint-1");
  await supabase.from("sprint_tasks").insert(
    sprintModel.tasks.map((t) => ({
      id: t.id,
      sprint_id: "sprint-1",
      day_number: t.dayNumber,
      title: t.title,
      description: t.description,
      task_type: t.type,
      creator_name: t.creatorName,
      creator_handle: t.creatorHandle,
      creator_avatar: t.creatorAvatar,
      estimated_minutes: t.estimatedMinutes,
      completed: false,
      produces_artifact: t.producesArtifact,
      artifact_title: t.artifactTitle || null,
      artifact_type: t.artifactType || null,
    }))
  );
}

async function run() {
  await clearLegacyMockCatalog();
  await seedTaskTemplates();
  await seedPracticeCurriculum();
  await seedQuestionnaireConfig();
  await seedSearchSuggestions();
  await resetDemoUserBaseline();
  console.log("Database reset and seeded strictly with Basic HTML and Essence of Calculus.");
  process.exit(0);
}

run().catch((err) => {
  console.error("Seed script failed:", err);
  process.exit(1);
});
