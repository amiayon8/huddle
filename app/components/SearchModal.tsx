"use client";

import React, { useState, useMemo } from "react";
import { Search, X, ArrowRight, Play, Layers } from "lucide-react";
import { useHuddle } from "../context/HuddleContext";
import {
  buildSearchableCourseItems,
  COURSES,
  type SearchableCourseEntry,
} from "../lib/courseCatalog";
import { MathText } from "./MarkdownRenderer";

export const SearchModal: React.FC = () => {
  const {
    searchOpen,
    setSearchOpen,
    setActiveTab,
    switchCourse,
    openCourseDaySession,
  } = useHuddle();
  const [query, setQuery] = useState("");

  const allEntries = useMemo(() => buildSearchableCourseItems(), []);

  const filteredEntries = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return allEntries
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.courseTitle.toLowerCase().includes(q)
      )
      .slice(0, 20);
  }, [allEntries, query]);

  if (!searchOpen) return null;

  const quickQueries = [
    "Basic HTML",
    "Essence of Calculus",
    "ByteBurger",
    "The Space-Bar Trap",
    "Chain Rule",
    "Taylor",
  ];

  const handleSelectEntry = async (item: SearchableCourseEntry) => {
    setSearchOpen(false);
    if (item.dayNumber) {
      await openCourseDaySession(item.courseId, item.dayNumber);
    } else {
      await switchCourse(item.courseId);
      setActiveTab("dashboard");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="w-full max-w-2xl bg-white dark:bg-[#1A1A1A] border-[3px] border-black/15 dark:border-white/15 rounded-[28px] shadow-soft-lg overflow-hidden flex flex-col max-h-[80vh]">
        <div className="p-4 sm:p-5 border-b-2 border-black/8 dark:border-white/10 bg-[#FAFAF9] dark:bg-[#222222] flex items-center gap-3">
          <Search className="w-4 h-4 text-[#F46653] shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search courses, days, videos, or challenges..."
            className="w-full bg-transparent text-xs sm:text-sm font-semibold text-[#1A1A1A] dark:text-[#FAFAF9] placeholder-[#99A1AF] focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            className="p-1.5 rounded-full text-[#6A7282] hover:text-[#1A1A1A] dark:hover:text-white hover:bg-[#F2F0E9] dark:hover:bg-[#2D2D2D] cursor-pointer"
            aria-label="Close search"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-6">
          {!query.trim() ? (
            <>
              <div className="space-y-2.5">
                <span className="ds-eyebrow text-[10px] text-[#6A7282] dark:text-[#99A1AF] block">
                  Available Courses
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {COURSES.map((course) => (
                    <button
                      key={course.id}
                      type="button"
                      onClick={() => {
                        setSearchOpen(false);
                        switchCourse(course.id);
                        setActiveTab("dashboard");
                      }}
                      className="p-4 rounded-2xl border-2 border-black/10 dark:border-white/10 bg-[#FAFAF9] dark:bg-[#222222] hover:border-[#F46653] text-left transition-colors cursor-pointer space-y-1"
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full text-white"
                          style={{ backgroundColor: course.accentColor }}
                        >
                          {course.badge}
                        </span>
                        <Layers className="w-3.5 h-3.5 text-[#6A7282]" />
                      </div>
                      <div className="text-sm font-black text-[#1A1A1A] dark:text-[#FAFAF9]">
                        {course.courseMetadata.courseTitle}
                      </div>
                      <div className="text-[11px] font-medium text-[#6A7282] dark:text-[#99A1AF]">
                        {course.courseMetadata.totalVideos} videos ·{" "}
                        {course.courseMetadata.totalWatchTime}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5">
                <span className="ds-eyebrow text-[10px] text-[#6A7282] dark:text-[#99A1AF] block">
                  Quick Keywords
                </span>
                <div className="flex flex-wrap gap-2">
                  {quickQueries.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => setQuery(q)}
                      className="px-3.5 py-1.5 rounded-full border-2 border-black/10 dark:border-white/10 bg-[#FAFAF9] dark:bg-[#222222] text-xs font-bold text-[#1A1A1A] dark:text-[#FAFAF9] hover:border-[#F46653] transition-colors cursor-pointer"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            </>
          ) : filteredEntries.length === 0 ? (
            <div className="text-center py-8 space-y-2">
              <p className="text-sm font-bold text-[#6A7282] dark:text-[#99A1AF]">
                No modules or videos matched &ldquo;{query}&rdquo;.
              </p>
            </div>
          ) : (
            <div className="space-y-2.5">
              <span className="ds-eyebrow text-[10px] text-[#6A7282] dark:text-[#99A1AF] block">
                Matching Curriculum ({filteredEntries.length})
              </span>
              {filteredEntries.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectEntry(item)}
                  className="w-full p-3.5 rounded-2xl border-2 border-black/10 dark:border-white/10 bg-[#FAFAF9] dark:bg-[#222222] hover:border-[#F46653] text-left flex items-center justify-between gap-3 transition-colors cursor-pointer"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-white dark:bg-[#1A1A1A] border border-black/10 dark:border-white/10 text-[#F46653]">
                        {item.badge}
                      </span>
                      <span className="text-[11px] font-bold text-[#6A7282] dark:text-[#99A1AF] truncate">
                        {item.courseTitle}
                      </span>
                    </div>
                    <div className="text-xs sm:text-sm font-extrabold text-[#1A1A1A] dark:text-[#FAFAF9] truncate">
                      <MathText text={item.title} />
                    </div>
                    <div className="text-[11px] text-[#6A7282] dark:text-[#99A1AF] line-clamp-1">
                      <MathText text={item.subtitle} />
                    </div>
                  </div>
                  <span className="shrink-0 w-8 h-8 rounded-full bg-[#F46653] text-white flex items-center justify-center">
                    {item.dayNumber ? (
                      <Play className="w-3.5 h-3.5 fill-white" />
                    ) : (
                      <ArrowRight className="w-4 h-4" />
                    )}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
