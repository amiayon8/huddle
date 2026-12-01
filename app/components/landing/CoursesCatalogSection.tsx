"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  Clock,
  Layers,
  X,
  Play,
  Flag,
  Trophy,
  Video,
  CheckSquare,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { HorizontalStickyTrack } from "./MotionPrimitives";
import {
  COURSE_CATEGORIES,
  CourseCategoryFilter,
  HUDDLE_COURSES,
  HuddleCourse,
} from "./landingData";
import { MathText } from "../MarkdownRenderer";

interface CoursesCatalogSectionProps {
  activeCategory: CourseCategoryFilter;
  onCategoryChange: (cat: CourseCategoryFilter) => void;
  selectedCourse: HuddleCourse | null;
  onSelectCourseModal: (course: HuddleCourse | null) => void;
  isAuthenticated: boolean;
  onTryDemo: () => void;
}

export const CoursesCatalogSection: React.FC<CoursesCatalogSectionProps> = ({
  activeCategory,
  onCategoryChange,
  selectedCourse,
  onSelectCourseModal,
  isAuthenticated,
  onTryDemo,
}) => {
  const filteredCourses =
    activeCategory === "All Courses"
      ? HUDDLE_COURSES
      : HUDDLE_COURSES.filter((c) => c.category === activeCategory);

  const sectionTitle = (
    <a href="#browse-courses" className="inline-block group">
      <span className="inline-flex flex-col items-start gap-2">
        <span>Browse the</span>
        <span className="font-serif italic text-[#2BA29D] inline-flex items-center gap-3 md:gap-4">
          Courses
          <ArrowUpRight className="w-10 h-10 md:w-14 md:h-14 lg:w-16 lg:h-16 transition-transform duration-300 group-hover:translate-x-2 group-hover:-translate-y-2" />
        </span>
      </span>
    </a>
  );

  const desktopCategoryBar = (
    <div className="flex gap-2.5 flex-wrap max-w-2xl justify-end pb-2">
      {COURSE_CATEGORIES.map((category) => {
        const active = activeCategory === category;
        return (
          <button
            key={category}
            type="button"
            onClick={() => onCategoryChange(category)}
            className={`px-5 py-2.5 rounded-full border-[3px] text-sm md:text-base font-bold transition-all hover:-translate-y-1 hover:shadow-md cursor-pointer ${
              active
                ? "bg-[#1A1A1A] border-[#1A1A1A] text-white dark:bg-[#FAFAF9] dark:border-[#FAFAF9] dark:text-[#1A1A1A]"
                : "bg-white dark:bg-[#1A1A1A] border-black/10 dark:border-white/15 text-[#1A1A1A] dark:text-[#FAFAF9]"
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );

  const mobileCategoryBar = (
    <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 px-section">
      {COURSE_CATEGORIES.map((category) => {
        const active = activeCategory === category;
        return (
          <button
            key={category}
            type="button"
            onClick={() => onCategoryChange(category)}
            className={`px-4 py-2 rounded-full border-2 text-xs sm:text-sm font-bold whitespace-nowrap transition-colors cursor-pointer ${
              active
                ? "bg-[#1A1A1A] border-[#1A1A1A] text-white dark:bg-[#FAFAF9] dark:border-[#FAFAF9] dark:text-[#1A1A1A]"
                : "bg-white dark:bg-[#1A1A1A] border-black/10 dark:border-white/15 text-[#1A1A1A] dark:text-[#FAFAF9]"
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );

  const handleLaunchDemoCourse = (courseId: string) => {
    if (typeof window !== "undefined") {
      localStorage.setItem("huddle_active_course", courseId);
    }
    onSelectCourseModal(null);
    onTryDemo();
  };

  return (
    <>
      <HorizontalStickyTrack
        id="browse-courses"
        title={sectionTitle}
        headerActions={desktopCategoryBar}
        mobileHeaderActions={mobileCategoryBar}
        className="text-[#1A1A1A] dark:text-[#FAFAF9]"
        stickyBackground="bg-[#FAFAF9] dark:bg-[#111111]"
        gap={32}
      >
        {filteredCourses.map((course) => (
          <CourseBookCard
            key={course.id}
            course={course}
            onClick={() => onSelectCourseModal(course)}
          />
        ))}
      </HorizontalStickyTrack>

      <AnimatePresence>
        {selectedCourse && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ type: "spring", stiffness: 280, damping: 24 }}
              className="w-full max-w-2xl bg-white dark:bg-[#1A1A1A] rounded-[32px] border-[3px] border-black/12 dark:border-white/15 p-6 sm:p-8 shadow-soft-lg relative max-h-[90vh] overflow-y-auto"
            >
              <button
                type="button"
                onClick={() => onSelectCourseModal(null)}
                aria-label="Close course preview"
                className="absolute top-5 right-5 w-10 h-10 rounded-full bg-[#F2F0E9] dark:bg-[#222222] flex items-center justify-center text-[#1A1A1A] dark:text-[#FAFAF9] hover:bg-black/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-5">
                <div className="flex flex-wrap items-center gap-2.5 pr-10">
                  <span
                    className="px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider text-white"
                    style={{ backgroundColor: selectedCourse.accentHex }}
                  >
                    {selectedCourse.category}
                  </span>
                  <span className="text-xs font-bold text-[#6A7282] dark:text-[#99A1AF] flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {selectedCourse.totalDays} days · {selectedCourse.totalVideos} videos ·{" "}
                    {selectedCourse.totalWatchTime}
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-[#1A1A1A] dark:text-[#FAFAF9]">
                    {selectedCourse.title}
                  </h3>
                  <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                    <div className="p-3 rounded-2xl bg-[#F2F0E9] dark:bg-[#222222] border border-black/8 dark:border-white/10">
                      <span className="ds-eyebrow text-[9px] text-[#6A7282] dark:text-[#99A1AF] block mb-1">
                        Pacing
                      </span>
                      <p className="font-bold text-[#1A1A1A] dark:text-[#FAFAF9]">
                        {selectedCourse.courseMetadata.pedagogicalDesign.pacing}
                      </p>
                    </div>
                    <div className="p-3 rounded-2xl bg-[#F2F0E9] dark:bg-[#222222] border border-black/8 dark:border-white/10">
                      <span className="ds-eyebrow text-[9px] text-[#6A7282] dark:text-[#99A1AF] block mb-1">
                        Assessments
                      </span>
                      <p className="font-bold text-[#1A1A1A] dark:text-[#FAFAF9]">
                        {selectedCourse.courseMetadata.pedagogicalDesign.assessments}
                      </p>
                    </div>
                    <div className="p-3 rounded-2xl bg-[#F2F0E9] dark:bg-[#222222] border border-black/8 dark:border-white/10">
                      <span className="ds-eyebrow text-[9px] text-[#6A7282] dark:text-[#99A1AF] block mb-1">
                        Milestones
                      </span>
                      <p className="font-bold text-[#1A1A1A] dark:text-[#FAFAF9]">
                        {selectedCourse.courseMetadata.pedagogicalDesign.milestones}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <div className="ds-eyebrow text-[10px] text-[#6A7282] dark:text-[#99A1AF]">
                    Complete {selectedCourse.totalDays}-Day Roadmap Syllabus
                  </div>
                  <div className="space-y-2 max-h-[42vh] overflow-y-auto pr-1">
                    {selectedCourse.schedule.map((day) => (
                      <div
                        key={day.day}
                        className="p-3.5 rounded-2xl border-2 border-black/8 dark:border-white/10 bg-[#FAFAF9] dark:bg-[#222222]/60 space-y-2"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-start gap-3 min-w-0">
                            <span
                              className="w-7 h-7 rounded-full text-white text-xs font-black flex items-center justify-center shrink-0 mt-0.5"
                              style={{ backgroundColor: selectedCourse.accentHex }}
                            >
                              D{day.day}
                            </span>
                            <div className="min-w-0">
                              <div className="text-xs sm:text-sm font-extrabold text-[#1A1A1A] dark:text-[#FAFAF9]">
                                {day.title}
                              </div>
                              <div className="flex flex-wrap items-center gap-2 text-[11px] font-medium text-[#6A7282] dark:text-[#99A1AF] mt-0.5">
                                <span className="inline-flex items-center gap-1">
                                  <Video className="w-3 h-3" /> {day.videos.length} video
                                  {day.videos.length === 1 ? "" : "s"} ({day.totalWatchTime})
                                </span>
                                <span className="inline-flex items-center gap-1">
                                  <CheckSquare className="w-3 h-3" /> {day.quiz.length} MCQs
                                </span>
                              </div>
                            </div>
                          </div>
                          {day.challenge && (
                            <span
                              className={`text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full shrink-0 inline-flex items-center gap-1 ${
                                day.challenge.type === "capstone"
                                  ? "bg-[#FFFAE9] text-[#884B00] border border-[#FFE2A9]"
                                  : "bg-[#EDFEFF] text-[#0088C5] border border-[#0088C5]/20"
                              }`}
                            >
                              {day.challenge.type === "capstone" ? (
                                <Trophy className="w-3 h-3" />
                              ) : (
                                <Flag className="w-3 h-3" />
                              )}
                              {day.challenge.type}
                            </span>
                          )}
                        </div>
                        {day.challenge && (
                          <div className="text-[11px] font-semibold text-[#4A5565] dark:text-[#D1D5DC] pl-10">
                            <MathText text={day.challenge.title} />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <Link
                    href={
                      isAuthenticated
                        ? `/app?course=${selectedCourse.id}`
                        : "/auth/signup"
                    }
                    className="duo-button-primary flex-1 py-3.5 text-center text-sm flex items-center justify-center gap-2"
                  >
                    <span>
                      {isAuthenticated
                        ? "Open Course in Workspace"
                        : "Sign Up to Save Progress"}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  {!isAuthenticated && (
                    <button
                      type="button"
                      onClick={() => handleLaunchDemoCourse(selectedCourse.id)}
                      className="duo-button-secondary px-5 py-3.5 text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5 fill-[#2BA29D] text-[#2BA29D]" />
                      <span>Preview {selectedCourse.shortTitle} in Demo</span>
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

interface CourseBookCardProps {
  course: HuddleCourse;
  isActive?: boolean;
  onClick?: () => void;
}

const CourseBookCard: React.FC<CourseBookCardProps> = ({
  course,
  isActive = false,
  onClick,
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="relative group flex-shrink-0 cursor-pointer h-full text-left focus:outline-none"
    >
      <div
        className={`relative w-[270px] sm:w-[310px] md:w-[340px] h-[400px] sm:h-[430px] md:h-[460px] ${course.bgClass} ${course.darkBgClass} rounded-r-[2rem] rounded-l-xl shadow-[2px_8px_20px_rgba(0,0,0,0.14)] transition-all duration-500 transform-gpu ring-1 ring-black/8 dark:ring-white/12 overflow-hidden flex flex-col justify-between p-6 pl-8 lg:group-hover:-translate-y-4 lg:group-hover:shadow-[10px_20px_40px_rgba(0,0,0,0.24)] lg:group-hover:rotate-[1deg] ${
          isActive
            ? "-translate-y-4 shadow-[10px_20px_40px_rgba(0,0,0,0.24)] rotate-[1deg]"
            : ""
        }`}
      >
        <div className="absolute left-0 top-0 bottom-0 w-[5%] bg-gradient-to-r from-black/30 via-black/10 to-transparent z-10 pointer-events-none rounded-l-xl" />
        <div className="absolute left-[5%] top-0 bottom-0 w-[1px] bg-black/15 z-20 pointer-events-none" />
        <div className="absolute left-[5.6%] top-0 bottom-0 w-[1px] bg-white/30 z-20 pointer-events-none" />

        <div
          className={`absolute inset-0 bg-gradient-to-tr from-white/0 via-white/10 to-white/0 transition-opacity duration-500 pointer-events-none z-30 ${
            isActive ? "opacity-100" : "opacity-0 lg:group-hover:opacity-100"
          }`}
        />

        <div className="relative z-20 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider text-white shadow-xs"
              style={{ backgroundColor: course.accentHex }}
            >
              <Layers className="w-3 h-3" />
              {course.badge}
            </span>
            <span className="text-[11px] font-bold text-[#6A7282] dark:text-[#99A1AF]">
              {course.totalWatchTime}
            </span>
          </div>

          <h3 className="text-2xl md:text-3xl font-black tracking-tighter text-[#1A1A1A] dark:text-[#FAFAF9] leading-[1.0]">
            {course.title}
          </h3>
          <p className="text-xs sm:text-sm font-semibold text-[#4A5565] dark:text-[#D1D5DC] leading-snug line-clamp-2">
            {course.subtitle}
          </p>
        </div>

        <div className="relative z-20 space-y-1.5 my-3">
          {course.modules.slice(0, 4).map((m) => (
            <div
              key={m.day}
              className="px-3 py-2 rounded-xl bg-white/85 dark:bg-[#1A1A1A]/85 border border-black/8 dark:border-white/10 text-[11px] font-bold text-[#1A1A1A] dark:text-[#FAFAF9] flex items-center gap-2 truncate"
            >
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: course.accentHex }}
              />
              <span className="truncate">
                D{m.day}: {m.title}
              </span>
            </div>
          ))}
        </div>

        <div className="relative z-20 pt-3 border-t border-black/10 dark:border-white/10 flex items-center justify-between gap-2">
          <span className="text-[11px] font-bold text-[#6A7282] dark:text-[#99A1AF]">
            {course.totalDays} days · {course.totalVideos} videos
          </span>
          <span
            className="text-[11px] font-extrabold flex items-center gap-0.5 shrink-0"
            style={{ color: course.accentHex }}
          >
            Inspect <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </button>
  );
};
