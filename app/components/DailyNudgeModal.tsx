"use client";

import React, { useState } from "react";
import {
  X,
  Bell,
  Clock,
  CheckCircle2,
} from "lucide-react";
import { useHuddle } from "../context/HuddleContext";

export const DailyNudgeModal: React.FC = () => {
  const {
    dailyNudgeModalOpen,
    setDailyNudgeModalOpen,
    dailyNudgeSettings,
    updateDailyNudgeSettings,
    triggerInstantNudge,
  } = useHuddle();

  const [testSent, setTestSent] = useState(false);

  if (!dailyNudgeModalOpen) return null;

  const timeOptions: {
    id: "morning" | "lunch" | "evening" | "night";
    label: string;
    time: string;
  }[] = [
    { id: "morning", label: "Morning", time: "09:00 AM" },
    { id: "lunch", label: "Midday", time: "01:00 PM" },
    { id: "evening", label: "Evening", time: "07:00 PM" },
    { id: "night", label: "Late evening", time: "10:00 PM" },
  ];

  const vibeOptions: {
    id: "encouraging" | "witty" | "minimal";
    title: string;
    desc: string;
    sample: string;
  }[] = [
    {
      id: "encouraging",
      title: "Supportive",
      desc: "Thoughtful and encouraging, celebrating steady progress.",
      sample:
        "15 minutes today keeps your momentum going and builds on what you practiced yesterday.",
    },
    {
      id: "witty",
      title: "Casual",
      desc: "Friendly and relaxed, with zero pressure.",
      sample:
        "Whenever you have a break today, there is a short exercise waiting for you.",
    },
    {
      id: "minimal",
      title: "Concise",
      desc: "Direct and simple, straight to today's focus.",
      sample:
        "Day 2 lesson is ready whenever you have 15 minutes.",
    },
  ];

  const handleTestTrigger = () => {
    triggerInstantNudge();
    setTestSent(true);
    setTimeout(() => setTestSent(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="relative w-full max-w-lg rounded-[28px] border-[3px] border-black/15 dark:border-white/15 bg-white dark:bg-[#1A1A1A] p-6 sm:p-7 shadow-soft-lg space-y-6 animate-in zoom-in-95 duration-150">
        <div className="flex items-start justify-between gap-4 border-b-2 border-black/8 dark:border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#FFF6F2] dark:bg-[#F46653]/15 border-2 border-[#FFD8CD] dark:border-[#F46653]/30 flex items-center justify-center text-[#F46653]">
              <Bell className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-lg font-black tracking-tight text-[#1A1A1A] dark:text-[#FAFAF9]">
                Daily reminders
              </h2>
              <p className="text-xs font-medium text-[#6A7282] dark:text-[#99A1AF] mt-0.5">
                A gentle check-in timed to when you prefer to focus.
              </p>
            </div>
          </div>

          <button
            onClick={() => setDailyNudgeModalOpen(false)}
            className="p-1.5 rounded-full text-[#6A7282] hover:text-[#1A1A1A] hover:bg-[#F2F0E9] dark:hover:text-white dark:hover:bg-[#2D2D2D] transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center justify-between p-4 rounded-2xl bg-[#FAFAF9] dark:bg-[#222222] border-2 border-black/8 dark:border-white/10">
          <div className="space-y-0.5">
            <span className="text-xs font-extrabold text-[#1A1A1A] dark:text-[#FAFAF9]">
              Enable reminders
            </span>
            <p className="text-xs font-medium text-[#6A7282] dark:text-[#99A1AF]">
              At most one notification per day, timed to your schedule.
            </p>
          </div>

          <button
            onClick={() =>
              updateDailyNudgeSettings({ enabled: !dailyNudgeSettings.enabled })
            }
            className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer ${
              dailyNudgeSettings.enabled
                ? "bg-[#F46653]"
                : "bg-[#D1D5DC] dark:bg-[#2D2D2D]"
            }`}
          >
            <span
              className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform ${
                dailyNudgeSettings.enabled ? "translate-x-5" : ""
              }`}
            />
          </button>
        </div>

        {dailyNudgeSettings.enabled && (
          <div className="space-y-5 animate-in fade-in duration-150">
            <div className="space-y-2.5">
              <label className="text-xs font-extrabold text-[#1A1A1A] dark:text-[#FAFAF9] flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#F46653]" />
                <span>Preferred time of day</span>
              </label>

              <div className="grid grid-cols-2 gap-2.5">
                {timeOptions.map((opt) => {
                  const isSelected = dailyNudgeSettings.timeOfDay === opt.id;
                  return (
                    <button
                      key={opt.id}
                      onClick={() =>
                        updateDailyNudgeSettings({ timeOfDay: opt.id })
                      }
                      className={`p-3.5 rounded-2xl border-2 text-left transition-colors cursor-pointer ${
                        isSelected
                          ? "border-[#F46653] bg-[#FFF6F2] dark:bg-[#F46653]/15 text-[#D73525] dark:text-[#FFBAAB] font-extrabold"
                          : "border-black/10 dark:border-white/10 bg-white dark:bg-[#222222] text-[#1A1A1A] dark:text-[#FAFAF9] hover:border-[#F46653]"
                      }`}
                    >
                      <div className="font-extrabold text-xs">{opt.label}</div>
                      <div className="text-[11px] font-medium text-[#6A7282] dark:text-[#99A1AF] mt-0.5">
                        {opt.time}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2.5">
              <label className="text-xs font-extrabold text-[#1A1A1A] dark:text-[#FAFAF9]">
                Reminder tone
              </label>

              <div className="space-y-2">
                {vibeOptions.map((vibe) => {
                  const isSelected = dailyNudgeSettings.vibe === vibe.id;
                  return (
                    <div
                      key={vibe.id}
                      onClick={() =>
                        updateDailyNudgeSettings({ vibe: vibe.id })
                      }
                      className={`p-4 rounded-2xl border-2 cursor-pointer transition-colors ${
                        isSelected
                          ? "border-[#F46653] bg-[#FFF6F2] dark:bg-[#F46653]/15"
                          : "border-black/10 dark:border-white/10 bg-white dark:bg-[#222222] hover:border-[#F46653]"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-extrabold text-xs text-[#1A1A1A] dark:text-[#FAFAF9]">
                          {vibe.title}
                        </span>
                        {isSelected && (
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#F46653]" />
                        )}
                      </div>
                      <p className="text-[11px] font-medium text-[#6A7282] dark:text-[#99A1AF] mt-0.5">
                        {vibe.desc}
                      </p>
                      <p className="text-[11px] font-serif text-[#4A5565] dark:text-[#D1D5DC] mt-1.5 italic">
                        "{vibe.sample}"
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                onClick={handleTestTrigger}
                className="text-xs text-[#F46653] hover:text-[#D73525] hover:underline font-extrabold cursor-pointer"
              >
                {testSent ? "Sample reminder triggered" : "Preview sample reminder"}
              </button>

              <button
                onClick={() => setDailyNudgeModalOpen(false)}
                className="duo-button-primary px-6 py-2 text-xs font-extrabold cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
