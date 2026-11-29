"use client";

import React from "react";
import {
  CheckCircle2,
  FolderGit2,
  Calendar,
  ArrowRight,
  Award,
  Check,
} from "lucide-react";
import { useHuddle } from "../context/HuddleContext";
import { getUserAvatarUrl } from "../lib/gravatar";

export const ProfileView: React.FC = () => {
  const { user, sprint, setActiveTab } = useHuddle();

  const completedTasks = sprint?.tasks?.filter((t) => t.completed) || [];
  const currentSkill =
    sprint?.skillTitle || user.surveyData?.skill || "Modern Web Architecture";
  const userLevel = user.surveyData?.level || "Intermediate";

  const skills = [
    {
      id: "skill-current",
      name: currentSkill,
      level: userLevel,
      status:
        completedTasks.length === (sprint?.tasks?.length || 6)
          ? "Completed"
          : "In progress",
      progress: Math.round(
        (completedTasks.length / Math.max(1, sprint?.tasks?.length || 6)) * 100,
      ),
      completedTasksCount: completedTasks.length,
      totalTasksCount: sprint?.tasks?.length || 6,
      category: "Active focus",
      verifiedDate: "Active today",
    },
    {
      id: "skill-foundation",
      name: "JavaScript Event Loop and Concurrency",
      level: "Intermediate",
      status: "Completed",
      progress: 100,
      completedTasksCount: 6,
      totalTasksCount: 6,
      category: "Web fundamentals",
      verifiedDate: "Completed 2 weeks ago",
    },
    {
      id: "skill-react-patterns",
      name: "React Component Composition and Hooks",
      level: "Intermediate",
      status: "Completed",
      progress: 100,
      completedTasksCount: 7,
      totalTasksCount: 7,
      category: "Frontend engineering",
      verifiedDate: "Completed last month",
    },
  ];

  const completedProjects = [
    ...completedTasks.map((t) => ({
      id: `proj-${t.id}`,
      title: t.artifactTitle || t.title,
      summary: t.realWorldActionDescription || t.description,
      skillTag: currentSkill,
      completedAt: t.completedAt
        ? `Completed on ${new Date(t.completedAt).toLocaleDateString()}`
        : "Completed during current sprint",
      type: "Practical exercise",
      criteria: [
        "Type-safe implementation",
        "Clean architecture and error boundaries",
      ],
    })),
    {
      id: "proj-prev-1",
      title: "Optimistic State Mutation Pipeline",
      summary:
        "Built a zero-latency UI update system with rollbacks and conflict resolution for asynchronous actions.",
      skillTag: "React Component Composition and Hooks",
      completedAt: "Completed Oct 24",
      type: "Architecture project",
      criteria: [
        "Instant UI feedback",
        "Network failure rollback",
        "Deterministic state guards",
      ],
    },
    {
      id: "proj-prev-2",
      title: "Async Task Queue Profiler",
      summary:
        "Implemented an in-browser task scheduler measuring event loop delays under heavy DOM mutations.",
      skillTag: "JavaScript Event Loop and Concurrency",
      completedAt: "Completed Sep 12",
      type: "Performance benchmark",
      criteria: [
        "High-resolution timing",
        "Memory allocation monitoring",
        "Smooth rendering",
      ],
    },
  ];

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
                  {userLevel}
                </span>
              </div>
              <p className="text-xs sm:text-sm font-medium text-[#6A7282] dark:text-[#99A1AF] mt-1">
                {user.handle} • Currently focusing on{" "}
                <strong className="font-serif italic text-[#2BA29D] font-bold">
                  {currentSkill}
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
              Skills ({skills.length})
            </h2>
          </div>
          <span className="ds-eyebrow text-[10px] text-[#6A7282] dark:text-[#99A1AF]">
            Active and completed topics
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {skills.map((skill) => (
            <div
              key={skill.id}
              className="p-6 rounded-[28px] bg-white dark:bg-[#1A1A1A] border-2 border-black/10 dark:border-white/10 shadow-soft flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="ds-eyebrow text-[10px] text-[#6A7282] dark:text-[#99A1AF]">
                    {skill.category}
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
                  Level: {skill.level}
                </p>
              </div>

              <div className="space-y-2 pt-3 border-t-2 border-black/8 dark:border-white/10">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#6A7282] dark:text-[#99A1AF]">Progress</span>
                  <span className="font-extrabold text-[#1A1A1A] dark:text-[#FAFAF9]">
                    {skill.completedTasksCount} of {skill.totalTasksCount} lessons
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-[#F2F0E9] dark:bg-[#222222] overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      skill.status === "Completed"
                        ? "bg-[#00B875]"
                        : "bg-[#2BA29D]"
                    }`}
                    style={{ width: `${skill.progress}%` }}
                  />
                </div>
                <div className="text-[11px] font-semibold text-[#6A7282] dark:text-[#99A1AF] flex items-center gap-1.5 pt-0.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#00B875]" />
                  <span>{skill.verifiedDate}</span>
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
              Completed exercises ({completedProjects.length})
            </h2>
          </div>
          <span className="ds-eyebrow text-[10px] text-[#6A7282] dark:text-[#99A1AF]">
            Code and architecture projects you have built
          </span>
        </div>

        <div className="space-y-3.5">
          {completedProjects.map((proj) => (
            <div
              key={proj.id}
              className="p-6 rounded-[28px] bg-white dark:bg-[#1A1A1A] border-2 border-black/10 dark:border-white/10 hover:border-[#2BA29D] shadow-soft transition-all"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <h3 className="text-base font-black tracking-tight text-[#1A1A1A] dark:text-[#FAFAF9]">
                    {proj.title}
                  </h3>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#EDFEFF] dark:bg-[#2CC8FF]/15 text-[#0088C5] dark:text-[#2CC8FF] text-[11px] font-extrabold border border-[#DEFAFF] dark:border-[#2CC8FF]/30">
                    {proj.type}
                  </span>
                </div>
                <span className="text-xs font-mono font-bold text-[#6A7282] dark:text-[#99A1AF]">
                  {proj.completedAt}
                </span>
              </div>

              <p className="text-xs sm:text-sm font-medium text-[#4A5565] dark:text-[#D1D5DC] leading-relaxed">
                {proj.summary}
              </p>

              <div className="flex flex-wrap items-center gap-2 mt-4 pt-3 border-t-2 border-black/8 dark:border-white/10 text-xs">
                <span className="font-medium text-[#6A7282] dark:text-[#99A1AF]">
                  Topic:{" "}
                  <strong className="text-[#1A1A1A] dark:text-[#FAFAF9] font-extrabold">
                    {proj.skillTag}
                  </strong>
                </span>
                <span className="text-black/20 dark:text-white/20">•</span>
                <div className="flex flex-wrap gap-1.5">
                  {proj.criteria?.map((c: string, i: number) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#FAFAF9] dark:bg-[#222222] text-[#1A1A1A] dark:text-[#FAFAF9] border border-black/10 dark:border-white/10"
                    >
                      <Check className="w-3 h-3 text-[#00B875]" />
                      <span>{c}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
