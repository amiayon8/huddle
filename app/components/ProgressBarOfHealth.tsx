"use client";

import React, { useState } from "react";
import { CheckCircle2, ChevronDown, ChevronUp } from "lucide-react";
import { useHuddle } from "../context/HuddleContext";
import { getCourseById } from "../lib/courseCatalog";

export const ProgressBarOfHealth: React.FC = () => {
  const { sprint } = useHuddle();
  const [expanded, setExpanded] = useState(false);

  const tasks = sprint?.tasks || [];
  const totalTasks = tasks.length || 7;
  const completedTasks = tasks.filter((t) => t.completed).length;

  const progressPercent =
    totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const activeCourse = getCourseById(sprint?.courseId || sprint?.skillTitle);
  const userLevel = activeCourse.badge;
  const skillTitle = activeCourse.courseMetadata.courseTitle;
  const dailyTime = activeCourse.courseMetadata.totalWatchTime;

  return (
    <div className="rounded-[28px] border-2 border-black/10 dark:border-white/10 bg-white dark:bg-[#1A1A1A] shadow-soft p-6 space-y-5 transition-colors">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-base font-black tracking-tight text-[#1A1A1A] dark:text-[#FAFAF9]">
              Your progress
            </h2>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-[#FFF6F2] dark:bg-[#F46653]/15 text-[#D73525] dark:text-[#FFBAAB] border border-[#FFD8CD] dark:border-[#F46653]/30">
              {userLevel}
            </span>
            <span className="text-black/15 dark:text-white/15 hidden sm:inline">
              •
            </span>
            <span className="text-xs font-semibold text-[#6A7282] dark:text-[#99A1AF] hidden sm:inline">
              {dailyTime}
            </span>
          </div>
          <p className="text-xs font-medium text-[#6A7282] dark:text-[#99A1AF] mt-1">
            Current topic:{" "}
            <span className="text-[#1A1A1A] dark:text-[#FAFAF9] font-extrabold">
              {skillTitle}
            </span>
          </p>
        </div>

        <div className="text-right">
          <span className="text-3xl font-black tracking-tight tabular-nums text-[#F46653]">
            {progressPercent}%
          </span>
          <span className="block text-[11px] font-bold text-[#6A7282] dark:text-[#99A1AF]">
            {completedTasks} of {totalTasks} completed
          </span>
        </div>
      </div>

      <div className="space-y-2">
        <div className="w-full h-2.5 bg-[#F2F0E9] dark:bg-[#222222] rounded-full overflow-hidden">
          <div
            className="h-full rounded-full bg-[#F46653] transition-all duration-500 ease-out"
            style={{ width: `${Math.max(4, progressPercent)}%` }}
          />
        </div>

        <div className="flex items-center justify-between text-[11px] font-bold text-[#6A7282]/70 dark:text-[#99A1AF]/70">
          <span
            className={
              completedTasks >= 1
                ? "text-[#1A1A1A] dark:text-[#FAFAF9] font-extrabold"
                : ""
            }
          >
            Foundation
          </span>
          <span
            className={
              completedTasks >= Math.ceil(totalTasks / 2)
                ? "text-[#1A1A1A] dark:text-[#FAFAF9] font-extrabold"
                : ""
            }
          >
            Practice
          </span>
          <span
            className={
              completedTasks >= totalTasks
                ? "text-[#1A1A1A] dark:text-[#FAFAF9] font-extrabold"
                : ""
            }
          >
            Review
          </span>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-3 border-t-2 border-black/8 dark:border-white/10 text-xs">
        <p className="font-medium text-[#4A5565] dark:text-[#D1D5DC] leading-relaxed">
          {completedTasks === totalTasks
            ? "You have completed every milestone for this topic. Feel free to review your work or pick a new area to explore."
            : `You have completed ${completedTasks} of ${totalTasks} daily milestones. A short session today will keep you right on track.`}
        </p>

        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-1.5 text-xs font-extrabold text-[#F46653] hover:text-[#D73525] transition-colors cursor-pointer shrink-0 self-end sm:self-auto"
        >
          <span>{expanded ? "Hide details" : "View details"}</span>
          {expanded ? (
            <ChevronUp className="w-3.5 h-3.5" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5" />
          )}
        </button>
      </div>

      {expanded && (
        <div className="pt-3 border-t-2 border-black/8 dark:border-white/10 space-y-2.5 animate-in fade-in duration-100">
          <div className="ds-eyebrow text-[10px] text-[#6A7282] dark:text-[#99A1AF]">
            Milestones breakdown
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
            {tasks.map((t) => (
              <div
                key={t.id}
                className={`p-3 rounded-2xl border-2 text-xs flex items-center justify-between gap-2.5 ${
                  t.completed
                    ? "border-[#00B875]/30 bg-[#ECFFF5] dark:bg-[#00B875]/15 text-[#007438] dark:text-[#6EE7B7]"
                    : "border-black/10 dark:border-white/10 bg-[#FAFAF9] dark:bg-[#222222] text-[#4A5565] dark:text-[#D1D5DC]"
                }`}
              >
                <div className="min-w-0">
                  <span className="text-[10px] opacity-70 font-bold block">
                    Lesson {t.dayNumber}
                  </span>
                  <span className="truncate font-extrabold block">{t.title}</span>
                </div>
                {t.completed ? (
                  <CheckCircle2 className="w-4 h-4 text-[#00B875] shrink-0" />
                ) : (
                  <span className="w-2 h-2 rounded-full bg-black/15 dark:bg-white/20 shrink-0" />
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
