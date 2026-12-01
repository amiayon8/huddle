"use client";

import React, { useState, useMemo } from "react";
import {
  Search,
  Video,
  CheckCircle2,
  Play,
  Flag,
  Trophy,
  Clock,
  CheckSquare,
  Layers,
  Zap,
} from "lucide-react";
import { useHuddle } from "../context/HuddleContext";
import { COURSES, CourseId } from "../lib/courseCatalog";
import { MathText } from "./MarkdownRenderer";

export const CreatorView: React.FC = () => {
  const {
    activeCourseId,
    courseCompletedDays,
    switchCourse,
    openCourseDaySession,
    setActiveTab,
    setMascotOpen,
  } = useHuddle();

  const [selectedCourseFilter, setSelectedCourseFilter] = useState<
    "all" | CourseId
  >("all");
  const [searchQuery, setSearchQuery] = useState("");

  const visibleCourses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return COURSES.filter(
      (c) => selectedCourseFilter === "all" || c.id === selectedCourseFilter
    ).map((course) => {
      const filteredDays = course.schedule.filter((day) => {
        if (!q) return true;
        if (course.courseMetadata.courseTitle.toLowerCase().includes(q)) return true;
        if (day.title.toLowerCase().includes(q)) return true;
        if (day.videos.some((v) => v.title.toLowerCase().includes(q))) return true;
        if (
          day.challenge &&
          (day.challenge.title.toLowerCase().includes(q) ||
            day.challenge.description.toLowerCase().includes(q))
        ) {
          return true;
        }
        return false;
      });
      return { course, days: filteredDays };
    });
  }, [selectedCourseFilter, searchQuery]);

  return (
    <div className="space-y-8 pb-12 animate-in fade-in duration-150">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b-2 border-black/8 dark:border-white/10 pb-6">
        <div>
          <span className="ds-eyebrow text-[#2BA29D] block mb-1">
            Full Curriculum Catalog
          </span>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tighter text-[#1A1A1A] dark:text-[#FAFAF9] leading-none">
            Explore{" "}
            <span className="font-serif italic text-[#2BA29D] font-bold">
              Courses
            </span>
          </h1>
          <p className="text-xs sm:text-sm font-medium text-[#4A5565] dark:text-[#D1D5DC] mt-2">
            Browse every day, video lesson, quiz check, and challenge across
            Basic HTML (7 days) and Essence of Calculus (12 days).
          </p>
        </div>

        <button
          type="button"
          onClick={() => setMascotOpen(true)}
          className="duo-button-primary flex items-center gap-2 px-5 py-2.5 text-xs self-start sm:self-auto cursor-pointer shrink-0"
        >
          <Zap className="w-3.5 h-3.5 fill-white" />
          <span>Ask Spark about lessons</span>
        </button>
      </div>

      {/* 2 Canonical Course Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {COURSES.map((course) => {
          const completedDays = courseCompletedDays[course.id] || [];
          const pct = Math.round(
            (completedDays.length / Math.max(1, course.courseMetadata.totalDays)) * 100
          );
          const isActive = course.id === activeCourseId;

          return (
            <div
              key={course.id}
              className={`p-6 rounded-[28px] bg-white dark:bg-[#1A1A1A] border-[3px] shadow-soft flex flex-col justify-between gap-5 ${
                isActive
                  ? "border-[#1A1A1A] dark:border-[#FAFAF9]"
                  : "border-black/10 dark:border-white/10"
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider text-white"
                    style={{ backgroundColor: course.accentColor }}
                  >
                    {course.category} · {course.badge}
                  </span>
                  {isActive && (
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-[#ECFFF5] dark:bg-[#00B875]/15 text-[#007438] dark:text-[#6EE7B7] border border-[#00B875]/25">
                      Active Course
                    </span>
                  )}
                </div>

                <h2 className="text-xl sm:text-2xl font-black tracking-tight text-[#1A1A1A] dark:text-[#FAFAF9]">
                  {course.courseMetadata.courseTitle}
                </h2>

                <div className="flex flex-wrap gap-3 text-xs font-bold text-[#6A7282] dark:text-[#99A1AF]">
                  <span className="inline-flex items-center gap-1">
                    <Layers className="w-3.5 h-3.5 text-[#2BA29D]" />
                    {course.courseMetadata.totalDays} days
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Video className="w-3.5 h-3.5 text-[#0088C5]" />
                    {course.courseMetadata.totalVideos} videos
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#00B875]" />
                    {course.courseMetadata.totalWatchTime}
                  </span>
                </div>

                <p className="text-xs font-medium text-[#4A5565] dark:text-[#D1D5DC] leading-relaxed">
                  {course.courseMetadata.pedagogicalDesign.pacing} ·{" "}
                  {course.courseMetadata.pedagogicalDesign.milestones}
                </p>
              </div>

              <div className="space-y-3 pt-3 border-t-2 border-black/8 dark:border-white/10">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-[#6A7282] dark:text-[#99A1AF]">
                    Course Progress
                  </span>
                  <span className="font-black text-[#1A1A1A] dark:text-[#FAFAF9]">
                    {completedDays.length} / {course.courseMetadata.totalDays} days ({pct}%)
                  </span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-[#F2F0E9] dark:bg-[#222222] overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${pct}%`,
                      backgroundColor: course.accentColor,
                    }}
                  />
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      switchCourse(course.id);
                      setActiveTab("dashboard");
                    }}
                    className="duo-button-primary px-4 py-2 text-xs uppercase tracking-wider cursor-pointer"
                  >
                    {isActive ? "Open Pathway" : "Switch to Course"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedCourseFilter(course.id)}
                    className="duo-button-secondary px-4 py-2 text-xs font-extrabold cursor-pointer"
                  >
                    Filter Syllabus Below
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {[
            { id: "all" as const, label: "All Courses" },
            ...COURSES.map((c) => ({ id: c.id, label: c.shortTitle })),
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSelectedCourseFilter(tab.id)}
              className={`px-4 py-2 rounded-full border-2 text-xs font-extrabold transition-colors cursor-pointer ${
                selectedCourseFilter === tab.id
                  ? "bg-[#1A1A1A] border-[#1A1A1A] text-white dark:bg-[#FAFAF9] dark:border-[#FAFAF9] dark:text-[#1A1A1A]"
                  : "bg-white dark:bg-[#1A1A1A] border-black/10 dark:border-white/10 text-[#1A1A1A] dark:text-[#FAFAF9]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative sm:w-80">
          <Search className="w-4 h-4 text-[#6A7282] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search days, videos, challenges..."
            className="w-full pl-10 pr-4 py-2 rounded-full bg-white dark:bg-[#1A1A1A] border-2 border-black/10 dark:border-white/10 text-xs font-semibold text-[#1A1A1A] dark:text-[#FAFAF9] focus:outline-none focus:border-[#2BA29D]"
          />
        </div>
      </div>

      {/* Day-by-Day Module Breakdown */}
      <div className="space-y-8">
        {visibleCourses.map(({ course, days }) => {
          const completedSet = new Set(courseCompletedDays[course.id] || []);
          if (days.length === 0) return null;

          return (
            <section key={course.id} className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg sm:text-xl font-black tracking-tight text-[#1A1A1A] dark:text-[#FAFAF9]">
                  {course.courseMetadata.courseTitle} ({days.length} days shown)
                </h3>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {days.map((day) => {
                  const isDone = completedSet.has(day.day);
                  return (
                    <div
                      key={`${course.id}-${day.day}`}
                      className="p-5 rounded-[24px] bg-white dark:bg-[#1A1A1A] border-2 border-black/10 dark:border-white/10 shadow-soft flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-3">
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-2.5">
                            <span
                              className="w-8 h-8 rounded-xl text-white text-xs font-black flex items-center justify-center shrink-0"
                              style={{ backgroundColor: course.accentColor }}
                            >
                              D{day.day}
                            </span>
                            <div>
                              <h4 className="text-sm sm:text-base font-black text-[#1A1A1A] dark:text-[#FAFAF9] leading-snug">
                                {day.title}
                              </h4>
                              <span className="text-[11px] font-bold text-[#6A7282] dark:text-[#99A1AF]">
                                {day.totalWatchTime} · {day.videos.length} video(s) · {day.quiz.length} MCQs
                              </span>
                            </div>
                          </div>

                          {isDone && (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#ECFFF5] dark:bg-[#00B875]/15 text-[#007438] dark:text-[#6EE7B7] text-[10px] font-extrabold shrink-0">
                              <CheckCircle2 className="w-3 h-3" /> Done
                            </span>
                          )}
                        </div>

                        {/* Video Playlist List */}
                        <div className="space-y-1.5">
                          {day.videos.map((v) => (
                            <div
                              key={v.videoId}
                              className="px-3 py-2 rounded-xl bg-[#FAFAF9] dark:bg-[#222222] border border-black/6 dark:border-white/8 flex items-center justify-between gap-2 text-xs"
                            >
                              <span className="font-semibold text-[#1A1A1A] dark:text-[#FAFAF9] flex items-center gap-2 min-w-0">
                                <Video className="w-3.5 h-3.5 text-[#2BA29D] shrink-0" />
                                <span className="truncate">
                                  #{v.videoId} {v.title}
                                </span>
                              </span>
                              <span className="text-[11px] text-[#6A7282] dark:text-[#99A1AF] shrink-0">
                                {v.duration}
                              </span>
                            </div>
                          ))}
                        </div>

                        {day.challenge && (
                          <div className="p-3 rounded-xl bg-[#FFFAE9] dark:bg-[#241E11] border border-[#FFE2A9] dark:border-[#EBAB23]/30 space-y-1">
                            <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-[#884B00] dark:text-[#FEC96B]">
                              {day.challenge.type === "capstone" ? (
                                <Trophy className="w-3.5 h-3.5" />
                              ) : (
                                <Flag className="w-3.5 h-3.5" />
                              )}
                              <span>
                                {day.challenge.challengeId} ·{" "}
                                {day.challenge.type === "capstone"
                                  ? "Final Boss Capstone"
                                  : "Checkpoint Challenge"}
                              </span>
                            </div>
                            <div className="text-xs font-extrabold text-[#1A1A1A] dark:text-[#FAFAF9]">
                              <MathText text={day.challenge.title} />
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-black/8 dark:border-white/10">
                        <span className="text-[11px] font-bold text-[#6A7282] dark:text-[#99A1AF] flex items-center gap-1">
                          <CheckSquare className="w-3.5 h-3.5 text-[#00B875]" />
                          {day.quiz.length} concept check questions
                        </span>
                        <button
                          type="button"
                          onClick={() => openCourseDaySession(course.id, day.day)}
                          className="duo-button-primary px-4 py-2 text-xs flex items-center gap-1.5 cursor-pointer"
                        >
                          <Play className="w-3.5 h-3.5 fill-white" />
                          <span>{isDone ? "Review Day" : "Open Day"}</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
