"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, ArrowRight, Clock, Layers, X, Play } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { HorizontalStickyTrack } from "./MotionPrimitives";
import {
  COURSE_CATEGORIES,
  CourseCategoryFilter,
  HUDDLE_COURSES,
  HuddleCourse,
} from "./landingData";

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
        <span>Browse all</span>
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

      {/* Course Detail Quick-Preview Modal */}
      <AnimatePresence>
        {selectedCourse && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ type: "spring", stiffness: 280, damping: 24 }}
              className="w-full max-w-xl bg-white dark:bg-[#1A1A1A] rounded-[32px] border-[3px] border-black/12 dark:border-white/15 p-6 sm:p-8 shadow-soft-lg relative max-h-[90vh] overflow-y-auto"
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
                <div className="flex items-center gap-3">
                  <span
                    className="px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider text-white"
                    style={{ backgroundColor: selectedCourse.accentHex }}
                  >
                    {selectedCourse.category}
                  </span>
                  <span className="text-xs font-bold text-[#6A7282] dark:text-[#99A1AF] flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {selectedCourse.totalDays} days • {selectedCourse.minutesPerDay}m/day
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-[#1A1A1A] dark:text-[#FAFAF9]">
                    {selectedCourse.title}
                  </h3>
                  <p className="text-sm font-medium text-[#4A5565] dark:text-[#D1D5DC] mt-2 leading-relaxed">
                    {selectedCourse.summary}
                  </p>
                </div>

                <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#F2F0E9] dark:bg-[#222222] border border-black/8 dark:border-white/10">
                  <img
                    src={selectedCourse.instructorAvatar}
                    alt={selectedCourse.instructor}
                    className="w-10 h-10 rounded-full object-cover border border-black/10"
                  />
                  <div>
                    <div className="text-xs font-extrabold text-[#1A1A1A] dark:text-[#FAFAF9]">
                      Led by {selectedCourse.instructor}
                    </div>
                    <div className="text-[11px] font-mono text-[#6A7282] dark:text-[#99A1AF]">
                      {selectedCourse.instructorHandle}
                    </div>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <div className="ds-eyebrow text-[10px] text-[#6A7282] dark:text-[#99A1AF]">
                    4-Day Deliberate Sprint Syllabus
                  </div>
                  {selectedCourse.modules.map((mod) => (
                    <div
                      key={mod.day}
                      className="p-3.5 rounded-2xl border-2 border-black/8 dark:border-white/10 bg-[#FAFAF9] dark:bg-[#222222]/60 flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-7 h-7 rounded-full bg-[#1A1A1A] dark:bg-[#FAFAF9] text-white dark:text-[#1A1A1A] text-xs font-black flex items-center justify-center shrink-0">
                          D{mod.day}
                        </span>
                        <div className="min-w-0">
                          <div className="text-xs sm:text-sm font-extrabold text-[#1A1A1A] dark:text-[#FAFAF9] truncate">
                            {mod.title}
                          </div>
                          <div className="text-[11px] font-medium text-[#6A7282] dark:text-[#99A1AF] truncate">
                            Deliverable: {mod.artifactTitle}
                          </div>
                        </div>
                      </div>
                      <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-white dark:bg-[#1A1A1A] border border-black/10 dark:border-white/10 text-[#4A5565] dark:text-[#D1D5DC] shrink-0">
                        {mod.taskType}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <Link
                    href={isAuthenticated ? "/app?tab=explore" : "/auth/signup"}
                    className="duo-button-primary flex-1 py-3.5 text-center text-sm flex items-center justify-center gap-2"
                  >
                    <span>
                      {isAuthenticated ? "Open in Explore" : "Start This Sprint Free"}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  {!isAuthenticated && (
                    <button
                      type="button"
                      onClick={() => {
                        onSelectCourseModal(null);
                        onTryDemo();
                      }}
                      className="duo-button-secondary px-5 py-3.5 text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5 fill-[#2BA29D] text-[#2BA29D]" />
                      <span>Preview in Demo</span>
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
  onClick: () => void;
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
      {/* Deepstash LibraryBook rounded-r-[2rem] rounded-l-xl cover with spine fold */}
      <div
        className={`relative w-[240px] sm:w-[260px] md:w-[290px] h-[360px] sm:h-[395px] md:h-[435px] ${course.bgClass} ${course.darkBgClass} rounded-r-[2rem] rounded-l-xl shadow-[2px_8px_20px_rgba(0,0,0,0.14)] transition-all duration-500 transform-gpu ring-1 ring-black/8 dark:ring-white/12 overflow-hidden flex flex-col justify-between p-6 pl-8 lg:group-hover:-translate-y-4 lg:group-hover:shadow-[10px_20px_40px_rgba(0,0,0,0.24)] lg:group-hover:rotate-[1deg] ${
          isActive
            ? "-translate-y-4 shadow-[10px_20px_40px_rgba(0,0,0,0.24)] rotate-[1deg]"
            : ""
        }`}
      >
        {/* Spine Shadow & Crease Highlights (Exact Deepstash Book Cover Depth) */}
        <div className="absolute left-0 top-0 bottom-0 w-[5%] bg-gradient-to-r from-black/30 via-black/10 to-transparent z-10 pointer-events-none rounded-l-xl" />
        <div className="absolute left-[5%] top-0 bottom-0 w-[1px] bg-black/15 z-20 pointer-events-none" />
        <div className="absolute left-[5.6%] top-0 bottom-0 w-[1px] bg-white/30 z-20 pointer-events-none" />

        {/* Gloss Overlay on Hover */}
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
            <span className="text-[11px] font-mono font-bold text-[#6A7282] dark:text-[#99A1AF]">
              {course.minutesPerDay}m/d
            </span>
          </div>

          <h3 className="text-2xl md:text-3xl font-black tracking-tighter text-[#1A1A1A] dark:text-[#FAFAF9] leading-[0.95]">
            {course.title}
          </h3>
          <p className="text-xs sm:text-sm font-semibold text-[#4A5565] dark:text-[#D1D5DC] leading-snug line-clamp-2">
            {course.subtitle}
          </p>
        </div>

        {/* Mini Syllabus Preview Stack */}
        <div className="relative z-20 space-y-1.5 my-3">
          {course.modules.slice(0, 3).map((m) => (
            <div
              key={m.day}
              className="px-3 py-2 rounded-xl bg-white/85 dark:bg-[#1A1A1A]/85 border border-black/8 dark:border-white/10 text-[11px] font-bold text-[#1A1A1A] dark:text-[#FAFAF9] flex items-center gap-2 truncate"
            >
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: course.accentHex }}
              />
              <span className="truncate">{m.title}</span>
            </div>
          ))}
        </div>

        <div className="relative z-20 pt-3 border-t border-black/10 dark:border-white/10 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <img
              src={course.instructorAvatar}
              alt={course.instructor}
              className="w-7 h-7 rounded-full object-cover border border-black/10 shrink-0"
            />
            <span className="text-[11px] font-bold text-[#1A1A1A] dark:text-[#FAFAF9] truncate">
              {course.instructor}
            </span>
          </div>
          <span className="text-[11px] font-extrabold text-[#2BA29D] flex items-center gap-0.5 shrink-0">
            Inspect <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </button>
  );
};
