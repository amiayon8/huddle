"use client";

import React, { useState } from "react";
import {
  Check,
  RotateCcw,
  CheckCircle2,
  Users,
  BookOpen,
  FileCode,
  Award,
  Lock,
  Trophy,
  Play,
  Sparkles,
  Star,
  Zap,
  Target,
  ArrowRight,
  BookMarked,
  X,
  Clock,
  Layers,
  Activity,
  Flame,
  ChevronRight,
  Flag,
} from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useHuddle } from "../context/HuddleContext";
import { SprintTaskModal } from "./SprintTaskModal";
import { SprintTask } from "../types/huddle";
import { COURSES, getCourseById } from "../lib/courseCatalog";
import { MathText } from "./MarkdownRenderer";

export const DashboardView: React.FC = () => {
  const {
    user,
    sprint,
    activeCourseId,
    switchCourse,
    reshuffleSprint,
    setActiveTab,
    squad,
    checkInSquad,
    setMascotOpen,
  } = useHuddle();

  const shouldReduceMotion = useReducedMotion();

  const [activeModalTask, setActiveModalTask] = useState<SprintTask | null>(
    null,
  );
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [selectedNodeTask, setSelectedNodeTask] = useState<SprintTask | null>(
    null,
  );
  const [isGuidebookOpen, setIsGuidebookOpen] = useState(false);
  const [isReshuffling, setIsReshuffling] = useState(false);

  const activeCourse = getCourseById(activeCourseId || sprint?.skillTitle);
  const tasks = sprint?.tasks || [];
  const completedCount = tasks.filter((task) => task.completed).length;
  const totalTasks = tasks.length || activeCourse.courseMetadata.totalDays;
  const isSprintComplete = totalTasks > 0 && completedCount === totalTasks;

  const activeTask =
    tasks.find((task) => !task.completed) ||
    (tasks.length > 0 ? tasks[tasks.length - 1] : null);

  const userSkill = activeCourse.courseMetadata.courseTitle;
  const targetShowcase = activeCourse.courseMetadata.targetShowcase;
  const totalWatchTime = activeCourse.courseMetadata.totalWatchTime;

  const squadMembersCount = squad?.members?.length ?? 0;
  const squadCheckedIn =
    squad?.members?.filter((member) => member.checkedInToday).length ?? 0;

  const isLessonCompleted = activeTask ? activeTask.completed : false;
  const isUserCheckedIn =
    squad?.members?.find((m) => m.id === user.id)?.checkedInToday || false;
  const isArtifactVerified = completedCount > 0;

  const completedProtocolsCount =
    (isLessonCompleted ? 1 : 0) +
    (isUserCheckedIn ? 1 : 0) +
    (isArtifactVerified ? 1 : 0);

  const openTaskRunner = (task: SprintTask) => {
    setActiveModalTask(task);
    setIsTaskModalOpen(true);
  };

  const handleNodeClick = (task: SprintTask) => {
    if (selectedNodeTask?.id === task.id) {
      openTaskRunner(task);
    } else {
      setSelectedNodeTask(task);
    }
  };

  const getNodeHorizontalOffset = (index: number) => {
    const pattern = [0, 48, 68, 12, -48, -68, -12];
    return pattern[index % pattern.length];
  };

  const getTaskIcon = (task: SprintTask, isBossNode: boolean) => {
    if (isBossNode) {
      return <Trophy className="w-8 h-8 text-amber-900" />;
    }
    if (task.completed) {
      return <Check className="w-8 h-8 stroke-[3.5] text-white" />;
    }
    if (task.challenge?.type === "checkpoint" || task.type === "build") {
      return <Flag className="w-7 h-7 text-white" />;
    }
    if (task.type === "real_world_proof") {
      return <Award className="w-7 h-7 text-white" />;
    }
    return <BookOpen className="w-7 h-7 text-white" />;
  };

  const progressPercentage = Math.round(
    (completedCount / Math.max(1, totalTasks)) * 100,
  );

  const handleReshuffleClick = async () => {
    setIsReshuffling(true);
    await reshuffleSprint();
    setTimeout(() => setIsReshuffling(false), 600);
  };

  // Real 7-day cadence derived from active completions/streak (no fabricated history)
  const dayNames = ["M", "T", "W", "T", "F", "S", "S"];
  const todayDow = (new Date().getDay() + 6) % 7; // Mon=0 .. Sun=6
  const activeDaySpan = Math.min(todayDow + 1, user.streak || (completedCount > 0 ? 1 : 0));
  const cadenceDays = dayNames.map((label, idx) => ({
    label,
    today: idx === todayDow,
    active: idx <= todayDow && idx > todayDow - activeDaySpan,
  }));

  return (
    <div className="space-y-6 sm:space-y-8 w-full pb-16">
      {/* ========================================================= */}
      {/* 1. EDITORIAL COMMAND CENTER & ARCHITECTURAL MASTHEAD       */}
      {/*    Expanded asymmetric layout utilizing horizontal space   */}
      {/* ========================================================= */}
      <motion.section
        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="relative overflow-hidden rounded-[32px] bg-white dark:bg-[#1A1A1A] border-[3px] border-black/10 dark:border-white/10 shadow-soft-lg p-6 sm:p-8 lg:p-9"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 xl:gap-10 pl-1 sm:pl-2 items-center">
          {/* Left Wing (lg:col-span-7 xl:col-span-7): Heading, Thesis, Progress Telemetry */}
          <div className="lg:col-span-7 xl:col-span-7 space-y-4">
            {/* 2-Course Switcher */}
            <div className="flex flex-wrap gap-2">
              {COURSES.map((courseOption) => {
                const isSelectedCourse = courseOption.id === activeCourse.id;
                return (
                  <button
                    key={courseOption.id}
                    type="button"
                    onClick={() => {
                      setSelectedNodeTask(null);
                      switchCourse(courseOption.id);
                    }}
                    className={`px-3.5 py-2 rounded-2xl border-2 text-left transition-all cursor-pointer flex items-center gap-2 ${
                      isSelectedCourse
                        ? "bg-[#1A1A1A] border-[#1A1A1A] text-white dark:bg-[#FAFAF9] dark:border-[#FAFAF9] dark:text-[#1A1A1A] shadow-sm"
                        : "bg-[#FAFAF9] dark:bg-[#222222] border-black/10 dark:border-white/10 text-[#1A1A1A] dark:text-[#FAFAF9] hover:border-[#2BA29D]"
                    }`}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: courseOption.accentColor }}
                    />
                    <span className="text-xs font-extrabold">
                      {courseOption.shortTitle}
                    </span>
                    <span className="text-[10px] opacity-75">
                      ({courseOption.courseMetadata.totalDays}d · {courseOption.courseMetadata.totalVideos}v)
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="space-y-2">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tighter text-[#1A1A1A] dark:text-[#FAFAF9] leading-[1.02]">
                {activeCourse.courseMetadata.courseTitle}
              </h1>
              <p className="text-xs sm:text-sm font-medium text-[#4A5565] dark:text-[#D1D5DC] leading-relaxed max-w-2xl">
                {activeCourse.courseMetadata.pedagogicalDesign.pacing} ·{" "}
                {activeCourse.courseMetadata.pedagogicalDesign.assessments}
              </p>
            </div>

            {/* Linear Progress Telemetry */}
            <div className="space-y-1.5 pt-1">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[11px] uppercase tracking-wider font-bold text-[#1A1A1A] dark:text-[#FAFAF9]">
                  Unit Mastery Telemetry
                </span>
                <span className="text-[11px] font-black text-[#2BA29D]">
                  [{progressPercentage}% COMPLETE]
                </span>
              </div>

              <div className="relative w-full h-3.5 rounded-full bg-[#F2F0E9] dark:bg-[#222222] border border-black/8 dark:border-white/10 p-0.5 overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#2BA29D] transition-all duration-700 ease-out"
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>

              <div className="flex justify-between items-center text-[10px] font-bold text-[#6A7282] dark:text-[#99A1AF] pt-0.5">
                <span>Start Unit</span>
                <span>Milestone {completedCount} / {totalTasks}</span>
                <span>Unit Capstone</span>
              </div>
            </div>
          </div>

          {/* Right Wing (lg:col-span-5 xl:col-span-5): Actions, 2x2 Telemetry Matrix & Primary CTA */}
          <div className="lg:col-span-5 xl:col-span-5 flex flex-col justify-between gap-4 lg:border-l-2 lg:border-black/8 lg:dark:border-white/10 lg:pl-6 xl:pl-8">
            {/* Top Action buttons */}
            <div className="flex items-center justify-between sm:justify-end gap-2.5">
              <button
                onClick={handleReshuffleClick}
                disabled={isReshuffling}
                className="duo-button-secondary px-3.5 py-1.5 text-xs flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
                title="Reshuffle schedule without penalty"
              >
                <RotateCcw
                  className={`w-3.5 h-3.5 transition-transform ${isReshuffling ? "animate-spin" : ""}`}
                />
                <span>Reshuffle Plan</span>
              </button>

              <button
                onClick={() => setIsGuidebookOpen(true)}
                className="px-4 py-1.5 rounded-full bg-[#FFFAE9] dark:bg-[#EBAB23]/15 hover:bg-[#FFF3D3] dark:hover:bg-[#EBAB23]/25 border-2 border-[#FFE2A9] dark:border-[#EBAB23]/30 text-[#AA6B00] dark:text-[#FEC96B] text-xs font-extrabold tracking-tight flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <BookMarked className="w-3.5 h-3.5" />
                <span>Sprint Dossier</span>
              </button>
            </div>

            {/* 2x2 Deepstash Pastel Stat Matrix */}
            <div className="grid grid-cols-2 gap-2.5">
              <div className="p-3.5 rounded-2xl bg-[#EEF8F7] dark:bg-[#2BA29D]/12 border-2 border-[#C5E3E3] dark:border-[#2BA29D]/25">
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#1D7F7B] dark:text-[#8FD0CC] flex items-center gap-1">
                  <Target className="w-3 h-3" />
                  <span>Showcase</span>
                </div>
                <div className="text-xs sm:text-sm font-black text-[#1A1A1A] dark:text-[#FAFAF9] mt-0.5 truncate">
                  {targetShowcase}
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#FFFAE9] dark:bg-[#EBAB23]/12 border-2 border-[#FFE2A9] dark:border-[#EBAB23]/25">
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#AA6B00] dark:text-[#FEC96B] flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  <span>Watch Time</span>
                </div>
                <div className="text-xs sm:text-sm font-black text-[#672C00] dark:text-[#FAFAF9] mt-0.5 truncate">
                  {totalWatchTime} ({activeCourse.courseMetadata.totalVideos} videos)
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#EDFEFF] dark:bg-[#2CC8FF]/12 border-2 border-[#DEFAFF] dark:border-[#2CC8FF]/25">
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#0088C5] dark:text-[#2CC8FF] flex items-center gap-1">
                  <Layers className="w-3 h-3" />
                  <span>Proofs</span>
                </div>
                <div className="text-xs sm:text-sm font-black text-[#1A1A1A] dark:text-[#FAFAF9] mt-0.5 truncate">
                  {completedCount} of {totalTasks} Verified
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#ECFFF5] dark:bg-[#00B875]/12 border-2 border-[#00B875]/20">
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#007438] dark:text-[#6EE7B7] flex items-center gap-1">
                  <Activity className="w-3 h-3" />
                  <span>Status</span>
                </div>
                <div className="text-xs sm:text-sm font-black text-[#007438] dark:text-[#6EE7B7] mt-0.5 truncate">
                  {isSprintComplete ? "Mastered" : "Active Focus"}
                </div>
              </div>
            </div>

            {/* Primary Action Button */}
            {activeTask && (
              <button
                onClick={() => openTaskRunner(activeTask)}
                className="duo-button-primary relative overflow-hidden group w-full py-3.5 px-6 text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
              >
                <div className="absolute top-0 -inset-full h-full w-1/2 z-0 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-20 group-hover:animate-shine" />
                <Play className="w-4 h-4 fill-white relative z-10" />
                <span className="relative z-10">
                  Resume Lesson {activeTask.dayNumber} (+20 XP)
                </span>
              </button>
            )}
          </div>
        </div>
      </motion.section>

      {/* ========================================================= */}
      {/* 2. ASYMMETRIC MAIN DASHBOARD COMPOSITION                   */}
      {/*    Left: Roadmap Guidepost + Roadmap (100% UNCHANGED)     */}
      {/*    Right: Multi-Column Deliberate Practice Ledger         */}
      {/* ========================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 xl:gap-10 items-start">
        {/* LEFT WING: Stepping-Stone Pathway (Roadmap Area) */}
        <div className="lg:col-span-7 xl:col-span-7 space-y-4">
          {/* Editorial Section Anchor for Roadmap */}
          <div className="flex items-center justify-between px-2 pt-2 pb-2 border-b-2 border-black/8 dark:border-white/10">
            <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-[#4A5565] dark:text-[#99A1AF]">
              <Layers className="w-3.5 h-3.5 text-[#2BA29D]" />
              <span>Pathway</span>
            </div>
            <span className="text-[11px] font-semibold text-[#6A7282] dark:text-[#99A1AF] hidden sm:inline">
              Select node to practice
            </span>
          </div>

          {/* ======================================================== */}
          {/* STRICT ROADMAP PRESERVATION: KEPT EXACTLY AS ORIGINAL    */}
          {/* DO NOT ALTER SIZING, NODES, OFFSETS, OR ANIMATIONS HERE  */}
          {/* ======================================================== */}
          <div className="relative py-6 flex flex-col items-center overflow-visible">
            <div
              className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 opacity-35 dark:opacity-15"
              style={{
                width: "400px",
                height: "400px",
                filter: "blur(70px)",
                backgroundImage: "linear-gradient(#2BA29D, #FFE2A9)",
                animation: "rotate 5s linear infinite",
                borderRadius: "30% 70% 70% 30%/30% 30% 70% 70%",
              }}
            />

            <div className="w-full max-w-md space-y-14 relative z-10">
              {tasks.map((task, index) => {
                const isCompleted = task.completed;
                const isActive =
                  task.id === activeTask?.id &&
                  !isCompleted &&
                  !isSprintComplete;
                const isBossNode =
                  task.challenge?.type === "capstone" || index === tasks.length - 1;
                const horizontalOffset = getNodeHorizontalOffset(index);
                const isSelected = selectedNodeTask?.id === task.id;

                return (
                  <div
                    key={task.id}
                    className="relative flex flex-col items-center"
                    style={{
                      transform: `translateX(${horizontalOffset}px)`,
                    }}
                  >
                    {isActive && (
                      <div className="absolute -top-11 z-20 animate-bounce flex flex-col items-center pointer-events-none">
                        <div className="px-3.5 py-1 rounded-full bg-[#1A1A1A] dark:bg-[#FAFAF9] text-white dark:text-[#1A1A1A] font-black text-[11px] uppercase tracking-wider shadow-lg border border-black/20">
                          Start
                        </div>
                        <div className="w-2.5 h-2.5 bg-[#1A1A1A] dark:bg-[#FAFAF9] rotate-45 -mt-1" />
                      </div>
                    )}

                    {isCompleted && (
                      <div className="absolute -top-5 z-10 flex items-center gap-0.5">
                        <Star className="w-3.5 h-3.5 fill-[#EBAB23] text-[#AA6B00] drop-shadow-xs" />
                        <Star className="w-4 h-4 fill-[#EBAB23] text-[#AA6B00] -translate-y-1 drop-shadow-xs" />
                        <Star className="w-3.5 h-3.5 fill-[#EBAB23] text-[#AA6B00] drop-shadow-xs" />
                      </div>
                    )}

                    <button
                      onClick={() => handleNodeClick(task)}
                      aria-label={`Day ${task.dayNumber}: ${task.title}`}
                      className={`duo-node-base cursor-pointer ${
                        isBossNode
                          ? "w-24 h-24 duo-node-trophy"
                          : isCompleted
                            ? "w-20 h-20 duo-node-completed"
                            : isActive
                              ? "w-22 h-22 duo-node-active animate-pulse-ripple"
                              : "w-20 h-20 duo-node-active opacity-90"
                      }`}
                    >
                      {getTaskIcon(task, isBossNode && !isCompleted)}
                    </button>

                    <div className="mt-2.5 text-center max-w-[140px]">
                      <span className="block text-xs font-extrabold text-[#1A1A1A] dark:text-[#FAFAF9] truncate">
                        Lesson {task.dayNumber}
                      </span>
                      <span className="block text-[11px] font-medium text-[#6A7282] dark:text-[#99A1AF] line-clamp-1">
                        {task.title}
                      </span>
                    </div>

                    {isActive && (
                      <div
                        className={`hidden md:flex absolute top-0 w-56 items-center gap-2.5 animate-float-gentle z-20 ${horizontalOffset < 0
                          ? "left-full ml-3 flex-row-reverse"
                          : "right-full mr-3"
                          }`}
                        style={{ pointerEvents: "auto" }}
                      >
                        <div
                          onClick={() => setMascotOpen(true)}
                          className="relative p-3.5 rounded-2xl bg-white dark:bg-[#1A1A1A] border-2 border-black/15 dark:border-white/15 shadow-soft-lg cursor-pointer group"
                        >
                          {horizontalOffset < 0 ? (
                            <div className="absolute top-6 -left-2 w-3 h-3 bg-white dark:bg-[#1A1A1A] border-b-2 border-l-2 border-black/15 dark:border-white/15 rotate-45" />
                          ) : (
                            <div className="absolute top-6 -right-2 w-3 h-3 bg-white dark:bg-[#1A1A1A] border-t-2 border-r-2 border-black/15 dark:border-white/15 rotate-45" />
                          )}
                          <p className="text-xs font-semibold text-[#1A1A1A] dark:text-[#FAFAF9] leading-snug">
                            Ready for Lesson {task.dayNumber}? Complete this
                            deliberate exercise to preserve your streak.
                          </p>
                          <span className="mt-1.5 inline-block text-[10px] font-extrabold text-[#2BA29D] group-hover:underline">
                            Ask Spark advice →
                          </span>
                        </div>
                        <img
                          src="/mascot_encouragement.svg"
                          alt="Spark"
                          className="w-14 h-14 object-contain shrink-0 drop-shadow-sm cursor-pointer"
                          onClick={() => setMascotOpen(true)}
                        />
                      </div>
                    )}

                    {isSelected && (
                      <div className="relative z-30 mt-4 w-72 sm:w-80 rounded-[24px] bg-white dark:bg-[#1A1A1A] border-[3px] border-[#1A1A1A] dark:border-[#2BA29D] shadow-[6px_6px_0px_0px_rgba(26,26,26,0.14)] p-5 animate-in fade-in zoom-in-95 duration-150">
                        <div className="flex items-start justify-between gap-3 pb-3 border-b-2 border-black/8 dark:border-white/10">
                          <div>
                            <span className="ds-eyebrow text-[10px] text-[#2BA29D]">
                              Lesson {task.dayNumber} •{" "}
                              {task.type.replace("_", " ")}
                            </span>
                            <h3 className="text-sm font-black tracking-tight text-[#1A1A1A] dark:text-[#FAFAF9] leading-snug mt-0.5">
                              {task.title}
                            </h3>
                          </div>
                          <button
                            onClick={() => setSelectedNodeTask(null)}
                            className="p-1 rounded-full text-[#6A7282] hover:text-[#1A1A1A] dark:hover:text-white cursor-pointer"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>

                        <p className="text-xs font-medium text-[#4A5565] dark:text-[#D1D5DC] mt-3 leading-relaxed">
                          <MathText text={task.description} />
                        </p>

                        <div className="mt-3 py-2.5 px-3 rounded-2xl bg-[#FAFAF9] dark:bg-[#222222] border border-black/8 dark:border-white/10 text-[11px] text-[#6A7282] dark:text-[#99A1AF] space-y-1">
                          <div className="flex justify-between">
                            <span>Watch time:</span>
                            <span className="font-bold text-[#1A1A1A] dark:text-[#FAFAF9]">
                              {task.totalWatchTime || `${task.estimatedMinutes} mins`}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span>Includes:</span>
                            <span className="font-bold text-[#2BA29D]">
                              {task.videos?.length || 1} video{(task.videos?.length || 1) === 1 ? "" : "s"} ·{" "}
                              {task.quiz?.length || 0} MCQs
                              {task.challenge ? ` · ${task.challenge.challengeId}` : ""}
                            </span>
                          </div>
                        </div>

                        <div className="mt-4">
                          <button
                            onClick={() => {
                              setSelectedNodeTask(null);
                              openTaskRunner(task);
                            }}
                            className={`w-full py-3 font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer ${
                              isCompleted
                                ? "duo-button-success"
                                : "duo-button-primary"
                            }`}
                          >
                            {isCompleted ? (
                              <>
                                <CheckCircle2 className="w-4 h-4" />
                                <span>Review Day {task.dayNumber}</span>
                              </>
                            ) : (
                              <>
                                <Play className="w-4 h-4 fill-white" />
                                <span>Start Day {task.dayNumber} (+20 XP)</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
          {/* ======================================================== */}
          {/* END ROADMAP PRESERVATION                                 */}
          {/* ======================================================== */}
        </div>

        {/* RIGHT WING: The Deliberate Practice Ledger (Multi-Column Asymmetric Hub) */}
        <div className="lg:col-span-5 xl:col-span-5 space-y-6 lg:sticky lg:top-20 self-start">
          {/* ROW 1: Side-by-Side Accountability Pair (streak + Micro Squad) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4.5 items-stretch">
            {/* 1. streak (STREAK ANCHOR) */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.05 }}
              className="rounded-[28px] border-2 border-black/10 dark:border-white/10 bg-white dark:bg-[#1A1A1A] p-5 sm:p-6 shadow-soft flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between pb-3 border-b-2 border-black/8 dark:border-white/10">
                  <h2 className="text-sm font-black tracking-tight text-[#1A1A1A] dark:text-[#FAFAF9] flex items-center gap-2">
                    <img
                      src="/icons/meteor-svgrepo-com.svg"
                      alt="Streak"
                      className="w-4 h-4 object-contain"
                    />
                    <span>Streak</span>
                  </h2>
                </div>

                <div className="flex items-baseline justify-between">
                  <div>
                    <div className="text-3xl sm:text-4xl font-black tracking-tight text-[#672C00] dark:text-[#FEC96B]">
                      {String(user.streak || 1).padStart(2, "0")}
                    </div>
                    <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#AA6B00] dark:text-[#EBAB23] mt-0.5">
                      Day Deliberate Streak
                    </div>
                  </div>

                  <div className="w-11 h-11 rounded-2xl bg-[#FFFAE9] dark:bg-[#EBAB23]/15 border-2 border-[#FFE2A9] dark:border-[#EBAB23]/30 flex items-center justify-center shrink-0">
                    <img
                      src="/icons/meteor-svgrepo-com.svg"
                      alt="Streak"
                      className="w-5 h-5 object-contain"
                    />
                  </div>
                </div>

                {/* 7-Day Consistency Cadence */}
                <div className="pt-1">
                  <div className="text-[10px] font-bold text-[#6A7282] dark:text-[#99A1AF] mb-1.5">
                    Last 7 Days Execution:
                  </div>
                  <div className="grid grid-cols-7 gap-1">
                    {cadenceDays.map((day, i) => (
                      <div key={i} className="flex flex-col items-center gap-1">
                        <div
                          className={`w-full aspect-square rounded-lg flex items-center justify-center text-[10px] font-black ${day.active
                            ? "bg-[#EBAB23] text-white"
                            : day.today
                              ? "border-2 border-[#EBAB23] bg-[#FFFAE9] dark:bg-[#EBAB23]/15 text-[#AA6B00] dark:text-[#FEC96B]"
                              : "bg-[#F2F0E9] dark:bg-[#222222] border border-black/8 dark:border-white/10 text-[#6A7282]/70 dark:text-[#99A1AF]/50"
                            }`}
                        >
                          {day.active ? "✓" : ""}
                        </div>
                        <span className="text-[9px] font-bold text-[#6A7282] dark:text-[#99A1AF]">
                          {day.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <p className="text-[11px] font-medium text-[#6A7282] dark:text-[#99A1AF] leading-relaxed border-t-2 border-black/8 dark:border-white/10 pt-2.5">
                Complete today's milestone before midnight to safeguard your streak.
              </p>
            </motion.div>

            {/* 2. ACCOUNTABILITY COLLECTIVE (MICRO SQUAD NEXUS) */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="rounded-[28px] border-2 border-black/10 dark:border-white/10 bg-white dark:bg-[#1A1A1A] p-5 sm:p-6 shadow-soft flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between pb-3 border-b-2 border-black/8 dark:border-white/10">
                  <h2 className="text-sm font-black tracking-tight text-[#1A1A1A] dark:text-[#FAFAF9] flex items-center gap-2">
                    <Users className="w-4 h-4 text-[#2BA29D]" />
                    <span>Micro Squad</span>
                  </h2>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-[#ECFFF5] dark:bg-[#00B875]/15 text-[#007438] dark:text-[#6EE7B7] border border-[#00B875]/25">
                    {squadCheckedIn}/{squadMembersCount} Active
                  </span>
                </div>

                {/* Squad Members Roster Visualizer */}
                <div className="flex items-center justify-between p-3 rounded-2xl bg-[#FAFAF9] dark:bg-[#222222] border border-black/8 dark:border-white/10">
                  {squadMembersCount > 0 ? (
                    <>
                      <div className="flex items-center -space-x-2">
                        {Array.from({ length: squadMembersCount }).map((_, i) => (
                          <div
                            key={i}
                            className={`relative w-7 h-7 rounded-full border-2 border-white dark:border-[#1A1A1A] flex items-center justify-center text-[10px] font-extrabold ${
                              i < squadCheckedIn
                                ? "bg-[#2BA29D] text-white"
                                : "bg-[#F2F0E9] dark:bg-[#2D2D2D] text-[#4A5565] dark:text-[#D1D5DC]"
                            }`}
                          >
                            {String.fromCharCode(65 + i)}
                            {i < squadCheckedIn && (
                              <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#00B875] border border-white dark:border-[#1A1A1A]" />
                            )}
                          </div>
                        ))}
                      </div>
                      <div className="text-right">
                        <div className="text-xs font-extrabold text-[#1A1A1A] dark:text-[#FAFAF9]">
                          {squad?.name || "Study Group"}
                        </div>
                        <div className="text-[10px] text-[#6A7282] dark:text-[#99A1AF]">
                          {Math.round((squadCheckedIn / squadMembersCount) * 100)}% checked in
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="text-xs font-semibold text-[#6A7282] dark:text-[#99A1AF] w-full text-center py-1">
                      No study group members yet. Create or join a squad in Squad Room.
                    </div>
                  )}
                </div>

                <p className="text-[11px] font-medium text-[#6A7282] dark:text-[#99A1AF] leading-relaxed">
                  Study alongside peers working through {activeCourse.shortTitle}.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2 border-t-2 border-black/8 dark:border-white/10">
                <button
                  onClick={() => checkInSquad()}
                  className="duo-button-secondary py-2 px-2.5 text-[11px] font-extrabold uppercase tracking-wider text-center cursor-pointer"
                >
                  Check-in
                </button>
                <button
                  onClick={() => setActiveTab("squad")}
                  className="duo-button-primary py-2 px-2.5 text-[11px] font-extrabold uppercase tracking-wider flex items-center justify-center gap-1 text-center cursor-pointer"
                >
                  <span>Squad Room</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </motion.div>
          </div>

          {/* ROW 3: SPARK MENTOR DISPATCH */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="rounded-[28px] border-2 border-[#C5E3E3] dark:border-[#2BA29D]/30 bg-[#EEF8F7] dark:bg-[#2BA29D]/12 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-soft"
          >
            <div className="flex items-center gap-3.5">
              <img
                src="/mascot_planning.svg"
                alt="Spark"
                className="w-11 h-11 object-contain shrink-0 cursor-pointer drop-shadow-xs"
                onClick={() => setMascotOpen(true)}
              />
              <div>
                <h3 className="text-xs font-extrabold text-[#1A1A1A] dark:text-[#FAFAF9]">
                  Spark Architecture Nudge
                </h3>
                <p className="text-[11px] font-medium text-[#4A5565] dark:text-[#D1D5DC]">
                  Decompose Lesson {activeTask?.dayNumber || 1} with tailored AI guidance.
                </p>
              </div>
            </div>

            <button
              onClick={() => setMascotOpen(true)}
              className="duo-button-secondary px-4 py-2 text-xs font-extrabold uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
            >
              <span>Ask Spark Advice</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        </div>
      </div>

      {/* ========================================================= */}
      {/* 3. EXECUTIVE SPRINT DOSSIER (SPRINT BRIEF SPECIFICATION)   */}
      {/* ========================================================= */}
      <AnimatePresence>
        {isGuidebookOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-2xl rounded-[32px] bg-white dark:bg-[#1A1A1A] border-[3px] border-black/15 dark:border-white/15 shadow-soft-lg p-6 sm:p-8 space-y-6 max-h-[90vh] flex flex-col"
            >
              {/* Dossier Header */}
              <div className="flex items-start justify-between pb-4 border-b-2 border-black/8 dark:border-white/10 shrink-0">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#EEF8F7] dark:bg-[#2BA29D]/15 text-[#1D7F7B] dark:text-[#8FD0CC] text-[10px] font-bold uppercase tracking-widest border border-[#C5E3E3] dark:border-[#2BA29D]/30">
                      Huddle Spec // Dossier 1.0
                    </span>
                    <span className="text-[11px] font-bold text-[#6A7282] dark:text-[#99A1AF]">
                      Unit 01
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black tracking-tight text-[#1A1A1A] dark:text-[#FAFAF9]">
                    Unit 1 Sprint Brief:{" "}
                    <span className="font-serif italic text-[#2BA29D] font-bold">
                      {userSkill}
                    </span>
                  </h3>
                  <p className="text-xs font-medium text-[#6A7282] dark:text-[#99A1AF]">
                    Core mental models, curriculum deliverables, and evaluation benchmarks.
                  </p>
                </div>
                <button
                  onClick={() => setIsGuidebookOpen(false)}
                  className="p-2 rounded-full text-[#6A7282] hover:text-[#1A1A1A] hover:bg-[#F2F0E9] dark:hover:text-white dark:hover:bg-[#2D2D2D] cursor-pointer"
                  title="Close dossier"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Dossier Body */}
              <div className="space-y-5 overflow-y-auto pr-1 text-xs text-[#4A5565] dark:text-[#D1D5DC] leading-relaxed flex-1">
                {/* Methodological Foundation */}
                <div className="p-4 rounded-2xl bg-[#FFFAE9] dark:bg-[#EBAB23]/12 border-2 border-[#FFE2A9] dark:border-[#EBAB23]/30 space-y-1.5">
                  <h4 className="font-extrabold text-[#672C00] dark:text-[#FEC96B] flex items-center gap-1.5 text-xs uppercase tracking-wider">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Pedagogical Design · {activeCourse.courseMetadata.targetShowcase}</span>
                  </h4>
                  <p className="text-xs font-medium text-[#441600] dark:text-[#FAFAF9] leading-relaxed">
                    <strong>Pacing:</strong> {activeCourse.courseMetadata.pedagogicalDesign.pacing}
                    <br />
                    <strong>Assessments:</strong> {activeCourse.courseMetadata.pedagogicalDesign.assessments}
                  </p>
                </div>

                {/* Curriculum Milestones List */}
                <div className="space-y-2.5">
                  <h4 className="font-extrabold text-[#1A1A1A] dark:text-[#FAFAF9] text-xs uppercase tracking-wider flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-[#2BA29D]" />
                    <span>Course Syllabus ({tasks.length} Days · {activeCourse.courseMetadata.totalVideos} Videos)</span>
                  </h4>

                  <div className="space-y-2">
                    {tasks.map((task) => (
                      <div
                        key={task.id}
                        className="p-3.5 rounded-2xl border-2 border-black/8 dark:border-white/10 bg-[#FAFAF9] dark:bg-[#222222] flex items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3">
                          <span className="w-7 h-7 rounded-xl bg-[#EEF8F7] dark:bg-[#2BA29D]/15 border border-[#C5E3E3] dark:border-[#2BA29D]/30 text-[#1D7F7B] dark:text-[#8FD0CC] flex items-center justify-center font-bold text-xs shrink-0">
                            {task.dayNumber}
                          </span>
                          <div>
                            <div className="font-bold text-xs text-[#1A1A1A] dark:text-[#FAFAF9]">
                              {task.title}
                            </div>
                            <div className="text-[11px] text-[#6A7282] dark:text-[#99A1AF]">
                              {task.videos?.length || 1} video(s) · {task.totalWatchTime || `${task.estimatedMinutes}m`} · {task.quiz?.length || 0} MCQs
                              {task.challenge ? ` · ${task.challenge.challengeId}` : ""}
                            </div>
                          </div>
                        </div>

                        {task.completed ? (
                          <span className="text-[10px] font-extrabold text-[#007438] dark:text-[#6EE7B7] bg-[#ECFFF5] dark:bg-[#00B875]/15 border border-[#00B875]/25 px-2.5 py-1 rounded-full shrink-0">
                            Verified
                          </span>
                        ) : task.id === activeTask?.id ? (
                          <span className="text-[10px] font-extrabold text-[#1D7F7B] dark:text-[#8FD0CC] bg-[#EEF8F7] dark:bg-[#2BA29D]/15 border border-[#C5E3E3] dark:border-[#2BA29D]/30 px-2.5 py-1 rounded-full shrink-0">
                            Active
                          </span>
                        ) : (
                          <span className="text-[10px] text-[#6A7282] dark:text-[#99A1AF] shrink-0">
                            Queued
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Verification Criteria */}
                <div className="p-4 rounded-2xl bg-[#F2F0E9] dark:bg-[#222222] border-2 border-black/8 dark:border-white/10 text-[11px] space-y-1">
                  <span className="font-extrabold text-[#1A1A1A] dark:text-[#FAFAF9] uppercase tracking-wider">
                    Unit Capstone Benchmark:
                  </span>
                  <p className="font-medium text-[#4A5565] dark:text-[#D1D5DC]">
                    Complete all sequential exercises and pass the final boss
                    challenge to unlock verified certification in your portfolio.
                  </p>
                </div>
              </div>

              {/* Dossier Footer */}
              <div className="pt-4 border-t-2 border-black/8 dark:border-white/10 shrink-0">
                <button
                  onClick={() => setIsGuidebookOpen(false)}
                  className="duo-button-primary w-full py-3 font-extrabold text-xs uppercase tracking-wider cursor-pointer"
                >
                  Acknowledge & Continue
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Task Modal Runner */}
      <SprintTaskModal
        task={activeModalTask}
        isOpen={isTaskModalOpen}
        onClose={() => setIsTaskModalOpen(false)}
      />
    </div>
  );
};
