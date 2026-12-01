"use client";

import React from "react";
import {
  CheckCircle2,
  FolderGit2,
  Calendar,
  ArrowRight,
  Award,
} from "lucide-react";
import { useHuddle } from "../context/HuddleContext";
import { getUserAvatarUrl } from "../lib/gravatar";
import { COURSES } from "../lib/courseCatalog";
import { MathText } from "./MarkdownRenderer";

export const ProfileView: React.FC = () => {
  const { user, activeCourseId, courseCompletedDays, switchCourse, setActiveTab } =
    useHuddle();

  const courseCards = COURSES.map((course) => {
    const doneDays = courseCompletedDays[course.id] || [];
    const totalDays = course.courseMetadata.totalDays;
    return {
      id: course.id,
      name: course.courseMetadata.courseTitle,
      category: course.category,
      badge: course.badge,
      status: doneDays.length >= totalDays ? "Completed" : course.id === activeCourseId ? "Active" : "Available",
      progress: Math.round((doneDays.length / Math.max(1, totalDays)) * 100),
      completedTasksCount: doneDays.length,
      totalTasksCount: totalDays,
      watchTime: course.courseMetadata.totalWatchTime,
      accentColor: course.accentColor,
      isActiveCourse: course.id === activeCourseId,
    };
  });

  const completedExercises = COURSES.flatMap((course) => {
    const doneSet = new Set(courseCompletedDays[course.id] || []);
    return course.schedule
      .filter((day) => doneSet.has(day.day))
      .map((day) => ({
        id: `${course.id}-day-${day.day}`,
        courseId: course.id,
        title: day.challenge ? day.challenge.title : `Day ${day.day}: ${day.title}`,
        summary: day.challenge
          ? day.challenge.description
          : `${day.videos.length} video(s) (${day.totalWatchTime}) · ${day.quiz.length} MCQs`,
        courseTitle: course.shortTitle,
        type: day.challenge
          ? day.challenge.type === "capstone"
            ? "Final Capstone"
            : `Checkpoint ${day.challenge.challengeId}`
          : `Day ${day.day} Lesson`,
      }));
  });

  return (
    <div className="space-y-8 pb-12 animate-in fade-in duration-150 select-none">
      <div className="p-6 sm:p-8 rounded-[32px] bg-white dark:bg-[#1A1A1A] border-[3px] border-black/10 dark:border-white/10 shadow-soft-lg">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <img
              src={getUserAvatarUrl(user, 160)}
              alt={user.name}
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover ring-2 ring-black/10 dark:ring-white/15"
            />
            <div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <h1 className="text-2xl sm:text-3xl font-black text-[#1A1A1A] dark:text-[#FAFAF9] tracking-tighter">
                  {user.name}
                </h1>
                <span className="px-3 py-0.5 rounded-full bg-[#EEF8F7] dark:bg-[#2BA29D]/15 border border-[#C5E3E3] dark:border-[#2BA29D]/30 text-[#1D7F7B] dark:text-[#8FD0CC] text-xs font-extrabold uppercase tracking-wider">
                  {courseCards.find((c) => c.isActiveCourse)?.badge || courseCards[0].badge}
                </span>
              </div>
              <p className="text-xs sm:text-sm font-medium text-[#6A7282] dark:text-[#99A1AF] mt-1">
                {user.handle} • Currently focusing on{" "}
                <strong className="font-serif italic text-[#2BA29D] font-bold">
                  {courseCards.find((c) => c.isActiveCourse)?.name || courseCards[0].name}
                </strong>
              </p>
              <div className="flex items-center gap-3 mt-2 text-xs font-semibold text-[#6A7282] dark:text-[#99A1AF]">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#2BA29D]" />
                  <span>Member since {user.joinedDate || "recently"}</span>
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={() => setActiveTab("dashboard")}
            className="duo-button-secondary px-5 py-2.5 text-xs flex items-center gap-2 cursor-pointer shrink-0"
          >
            <span>Return to dashboard</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#2BA29D]" />
          </button>
        </div>
      </div>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-[#2BA29D]" />
            <h2 className="text-lg font-black tracking-tight text-[#1A1A1A] dark:text-[#FAFAF9]">
              Courses ({courseCards.length})
            </h2>
          </div>
          <span className="ds-eyebrow text-[10px] text-[#6A7282] dark:text-[#99A1AF]">
            Active and completed topics
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {courseCards.map((skill) => (
            <div
              key={skill.id}
              className="p-6 rounded-[28px] bg-white dark:bg-[#1A1A1A] border-2 border-black/10 dark:border-white/10 shadow-soft flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="ds-eyebrow text-[10px] text-[#6A7282] dark:text-[#99A1AF]">
                    {skill.category} · {skill.badge}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider ${
                      skill.status === "Completed"
                        ? "bg-[#ECFFF5] dark:bg-[#00B875]/15 text-[#007438] dark:text-[#6EE7B7] border border-[#00B875]/25"
                        : "bg-[#EEF8F7] dark:bg-[#2BA29D]/15 text-[#1D7F7B] dark:text-[#8FD0CC] border border-[#C5E3E3] dark:border-[#2BA29D]/30"
                    }`}
                  >
                    {skill.status}
                  </span>
                </div>

                <h3 className="text-base font-black tracking-tight text-[#1A1A1A] dark:text-[#FAFAF9] leading-snug">
                  {skill.name}
                </h3>
                <p className="text-xs font-medium text-[#6A7282] dark:text-[#99A1AF] mt-1">
                  Total watch time: {skill.watchTime}
                </p>
              </div>

              <div className="space-y-2 pt-3 border-t-2 border-black/8 dark:border-white/10">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#6A7282] dark:text-[#99A1AF]">Progress</span>
                  <span className="font-extrabold text-[#1A1A1A] dark:text-[#FAFAF9]">
                    {skill.completedTasksCount} of {skill.totalTasksCount} days
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-[#F2F0E9] dark:bg-[#222222] overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${skill.progress}%`,
                      backgroundColor: skill.accentColor,
                    }}
                  />
                </div>
                <div className="flex items-center justify-between pt-1">
                  <span className="text-[11px] font-semibold text-[#6A7282] dark:text-[#99A1AF] flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#00B875]" />
                    <span>{skill.progress}% complete</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      switchCourse(skill.id);
                      setActiveTab("dashboard");
                    }}
                    className="text-xs font-extrabold text-[#2BA29D] hover:underline cursor-pointer"
                  >
                    {skill.isActiveCourse ? "Open Sprint" : "Switch to Course"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FolderGit2 className="w-4 h-4 text-[#2BA29D]" />
            <h2 className="text-lg font-black tracking-tight text-[#1A1A1A] dark:text-[#FAFAF9]">
              Completed lessons &amp; challenges ({completedExercises.length})
            </h2>
          </div>
          <span className="ds-eyebrow text-[10px] text-[#6A7282] dark:text-[#99A1AF]">
            Verified lessons across Basic HTML &amp; Essence of Calculus
          </span>
        </div>

        {completedExercises.length === 0 ? (
          <div className="p-6 rounded-[28px] bg-white dark:bg-[#1A1A1A] border-2 border-black/10 dark:border-white/10 text-center space-y-3">
            <p className="text-xs sm:text-sm font-medium text-[#6A7282] dark:text-[#99A1AF]">
              No lessons completed yet. Start a day on your Dashboard to record real course progress here.
            </p>
            <button
              type="button"
              onClick={() => setActiveTab("dashboard")}
              className="duo-button-primary px-5 py-2.5 text-xs uppercase tracking-wider cursor-pointer"
            >
              Go to Sprint Pathway
            </button>
          </div>
        ) : (
          <div className="space-y-3.5">
            {completedExercises.map((proj) => (
              <div
                key={proj.id}
                className="p-6 rounded-[28px] bg-white dark:bg-[#1A1A1A] border-2 border-black/10 dark:border-white/10 hover:border-[#2BA29D] shadow-soft transition-all"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <h3 className="text-base font-black tracking-tight text-[#1A1A1A] dark:text-[#FAFAF9]">
                      <MathText text={proj.title} />
                    </h3>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#EDFEFF] dark:bg-[#2CC8FF]/15 text-[#0088C5] dark:text-[#2CC8FF] text-[11px] font-extrabold border border-[#DEFAFF] dark:border-[#2CC8FF]/30">
                      {proj.type}
                    </span>
                  </div>
                  <span className="text-xs font-bold text-[#007438] dark:text-[#6EE7B7]">
                    {proj.courseTitle}
                  </span>
                </div>

                <p className="text-xs sm:text-sm font-medium text-[#4A5565] dark:text-[#D1D5DC] leading-relaxed">
                  <MathText text={proj.summary} />
                </p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
