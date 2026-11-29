"use client";

import React from "react";
import { MessageSquare, ChevronRight } from "lucide-react";
import { useHuddle } from "../context/HuddleContext";
import { MarkdownRenderer } from "./MarkdownRenderer";

interface DuolingoMascotProps {
  emotion?:
    | "idle"
    | "encouragement"
    | "thinking"
    | "deep_thinking"
    | "planning"
    | "success"
    | "error";
  speechText?: string;
  size?: "sm" | "md" | "lg" | "hero";
  showQuickActions?: boolean;
  className?: string;
}

export const DuolingoMascot: React.FC<DuolingoMascotProps> = ({
  emotion = "encouragement",
  speechText,
  size = "md",
  showQuickActions = true,
  className = "",
}) => {
  const { setMascotOpen, sprint, user } = useHuddle();

  const mascotMap: Record<string, string> = {
    idle: "/mascot_idle.svg",
    encouragement: "/mascot_encouragement.svg",
    thinking: "/mascot_thinking.svg",
    deep_thinking: "/mascot_deep_thinking.svg",
    planning: "/mascot_planning.svg",
    success: "/mascot_success.svg",
    error: "/mascot_error.svg",
  };

  const currentSvg = mascotMap[emotion] || "/mascot_idle.svg";
  const completedTasksCount = sprint.tasks
    ? sprint.tasks.filter((t) => t.completed).length
    : 0;
  const totalTasksCount = sprint.tasks?.length || 4;
  const progressPercent = Math.round(
    (completedTasksCount / totalTasksCount) * 100,
  );
  const defaultSpeech =
    speechText ||
    sprint.mascotNarration ||
    `**${progressPercent}% sprint progress**. 20 minutes today advances your deliberate practice.`;

  const survey = user?.surveyData;
  const primaryHobby = survey?.hobbies?.[0] || "Architecture";
  const targetProfession =
    survey?.targetProfession || user?.careerMilestone || "Senior Engineer";

  return (
    <div
      className={`rounded-[24px] border-2 border-black/10 dark:border-white/10 bg-white dark:bg-[#1A1A1A] shadow-soft p-5 sm:p-6 transition-colors ${className}`}
    >
      <div className="flex flex-col sm:flex-row items-start gap-4">
        <div className="flex items-center gap-3 sm:block shrink-0">
          <div className="w-11 h-11 sm:w-13 sm:h-13 rounded-2xl bg-[#EEF8F7] dark:bg-[#2BA29D]/15 p-1.5 flex items-center justify-center border-2 border-[#C5E3E3] dark:border-[#2BA29D]/30">
            <img
              src={currentSvg}
              alt="Spark"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="sm:hidden">
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-black text-[#1A1A1A] dark:text-[#FAFAF9]">
                Spark
              </span>
              <span className="text-[10px] text-[#2BA29D] font-bold uppercase tracking-wider">
                AI Companion
              </span>
            </div>
          </div>
        </div>

        <div className="flex-1 min-w-0 space-y-2.5">
          <div className="hidden sm:flex items-center justify-between gap-2 pb-1.5 border-b-2 border-black/8 dark:border-white/10">
            <div className="flex items-center gap-2">
              <span className="text-xs font-black text-[#1A1A1A] dark:text-[#FAFAF9]">
                Spark
              </span>
              <span className="text-[10px] text-[#2BA29D] font-extrabold uppercase tracking-wider">
                Your AI Companion
              </span>
            </div>
            <span className="text-[11px] font-bold text-[#6A7282] dark:text-[#99A1AF]">
              Lesson {sprint.currentDay || 1} • {progressPercent}% progress
            </span>
          </div>

          <div className="text-xs sm:text-[13px] text-[#364153] dark:text-[#D1D5DC] leading-relaxed">
            <MarkdownRenderer content={defaultSpeech} />
          </div>

          {showQuickActions && (
            <div className="pt-2 flex flex-wrap items-center gap-2">
              <button
                onClick={() => setMascotOpen(true)}
                className="duo-button-primary inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-extrabold cursor-pointer"
              >
                <MessageSquare className="w-3 h-3" />
                <span>Ask Spark</span>
              </button>

              <button
                onClick={() => setMascotOpen(true)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border-2 border-black/10 dark:border-white/10 bg-[#FAFAF9] dark:bg-[#222222] text-[#1A1A1A] dark:text-[#FAFAF9] hover:border-[#2BA29D] text-xs font-bold transition-colors cursor-pointer"
              >
                <span>{primaryHobby} analogy</span>
                <ChevronRight className="w-3 h-3 opacity-60" />
              </button>

              <button
                onClick={() => setMascotOpen(true)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border-2 border-black/10 dark:border-white/10 bg-[#FAFAF9] dark:bg-[#222222] text-[#1A1A1A] dark:text-[#FAFAF9] hover:border-[#2BA29D] text-xs font-bold transition-colors cursor-pointer"
              >
                <span>{targetProfession} context</span>
                <ChevronRight className="w-3 h-3 opacity-60" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
