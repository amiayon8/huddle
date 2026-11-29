"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  X,
  Sun,
  Moon,
  Bell,
  User as UserIcon,
  Bot,
  Check,
  LogOut,
  RotateCcw,
} from "lucide-react";
import { useHuddle } from "../context/HuddleContext";

export const SettingsModal: React.FC = () => {
  const router = useRouter();
  const {
    settingsOpen,
    setSettingsOpen,
    user,
    updateUserProfile,
    theme,
    setTheme,
    isDemo,
    logout,
    setResetDemoModalOpen,
  } = useHuddle();

  const [activeTab, setActiveTab] = useState<
    "account" | "appearance" | "notifications" | "assistant" | "demo"
  >("account");
  const [name, setName] = useState(user.name);
  const [bio, setBio] = useState(user.bio);
  const [careerMilestone, setCareerMilestone] = useState(user.careerMilestone);
  const [primaryGoal, setPrimaryGoal] = useState(user.primaryGoal);
  const [saved, setSaved] = useState(false);
  const [isSparkDismissed, setIsSparkDismissed] = useState(false);

  useEffect(() => {
    const syncDismissed = () => {
      if (typeof window !== "undefined") {
        setIsSparkDismissed(
          Boolean(localStorage.getItem("huddle_spark_dismissed")),
        );
      }
    };
    syncDismissed();
    window.addEventListener("storage", syncDismissed);
    window.addEventListener("huddle_spark_visibility_change", syncDismissed);
    return () => {
      window.removeEventListener("storage", syncDismissed);
      window.removeEventListener(
        "huddle_spark_visibility_change",
        syncDismissed,
      );
    };
  }, []);

  const toggleSparkDismissal = () => {
    if (typeof window === "undefined") return;
    if (isSparkDismissed) {
      localStorage.removeItem("huddle_spark_dismissed");
      setIsSparkDismissed(false);
    } else {
      localStorage.setItem("huddle_spark_dismissed", "true");
      setIsSparkDismissed(true);
    }
    window.dispatchEvent(new Event("huddle_spark_visibility_change"));
  };

  if (!settingsOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile({ name, bio, careerMilestone, primaryGoal });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleSignOut = async () => {
    await logout();
    setSettingsOpen(false);
    router.push("/auth/login");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="w-full max-w-xl bg-white dark:bg-[#1A1A1A] border-[3px] border-black/15 dark:border-white/15 rounded-[28px] shadow-soft-lg overflow-hidden flex flex-col md:flex-row max-h-[85vh]">
        <div className="w-full md:w-52 p-4 border-b-2 md:border-b-0 md:border-r-2 border-black/8 dark:border-white/10 bg-[#FAFAF9] dark:bg-[#222222] space-y-1.5 shrink-0">
          <div className="flex items-center justify-between pb-3 px-2">
            <span className="ds-eyebrow text-[#1A1A1A] dark:text-[#FAFAF9]">
              Settings
            </span>
            <button
              onClick={() => setSettingsOpen(false)}
              className="md:hidden p-1.5 rounded-full text-[#6A7282] hover:text-[#1A1A1A] dark:hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={() => setActiveTab("account")}
            className={`w-full flex items-center gap-2.5 px-3.5 py-2 rounded-full text-xs font-extrabold text-left transition-colors cursor-pointer ${
              activeTab === "account"
                ? "bg-[#1A1A1A] dark:bg-[#2BA29D] text-white shadow-xs"
                : "text-[#4A5565] dark:text-[#D1D5DC] hover:bg-[#F2F0E9] dark:hover:bg-[#2D2D2D]"
            }`}
          >
            <UserIcon className="w-3.5 h-3.5" />
            <span>Profile and goals</span>
          </button>

          <button
            onClick={() => setActiveTab("appearance")}
            className={`w-full flex items-center gap-2.5 px-3.5 py-2 rounded-full text-xs font-extrabold text-left transition-colors cursor-pointer ${
              activeTab === "appearance"
                ? "bg-[#1A1A1A] dark:bg-[#2BA29D] text-white shadow-xs"
                : "text-[#4A5565] dark:text-[#D1D5DC] hover:bg-[#F2F0E9] dark:hover:bg-[#2D2D2D]"
            }`}
          >
            <Sun className="w-3.5 h-3.5" />
            <span>Appearance</span>
          </button>

          <button
            onClick={() => setActiveTab("assistant")}
            className={`w-full flex items-center gap-2.5 px-3.5 py-2 rounded-full text-xs font-extrabold text-left transition-colors cursor-pointer ${
              activeTab === "assistant"
                ? "bg-[#1A1A1A] dark:bg-[#2BA29D] text-white shadow-xs"
                : "text-[#4A5565] dark:text-[#D1D5DC] hover:bg-[#F2F0E9] dark:hover:bg-[#2D2D2D]"
            }`}
          >
            <Bot className="w-3.5 h-3.5" />
            <span>Spark - AI Companion</span>
          </button>

          {isDemo && (
            <button
              onClick={() => setActiveTab("demo")}
              className={`w-full flex items-center gap-2.5 px-3.5 py-2 rounded-full text-xs font-extrabold text-left transition-colors cursor-pointer ${
                activeTab === "demo"
                  ? "bg-[#1A1A1A] dark:bg-[#2BA29D] text-white shadow-xs"
                  : "text-[#4A5565] dark:text-[#D1D5DC] hover:bg-[#F2F0E9] dark:hover:bg-[#2D2D2D]"
              }`}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Sample data</span>
            </button>
          )}

          <div className="pt-2 border-t-2 border-black/8 dark:border-white/10">
            <button
              onClick={handleSignOut}
              className="w-full flex items-center gap-2.5 px-3.5 py-2 rounded-full text-xs font-bold text-[#1D7F7B] dark:text-[#8FD0CC] hover:bg-[#EEF8F7] dark:hover:bg-[#2BA29D]/15 text-left transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign out</span>
            </button>
          </div>
        </div>

        <div className="flex-1 p-6 overflow-y-auto">
          <div className="flex items-center justify-between pb-4 mb-4 border-b-2 border-black/8 dark:border-white/10">
            <h3 className="text-base font-black tracking-tight text-[#1A1A1A] dark:text-[#FAFAF9]">
              {activeTab === "account" && "Profile and learning goals"}
              {activeTab === "appearance" && "Appearance and theme"}
              {activeTab === "assistant" && "Spark - AI Companion preferences"}
              {activeTab === "demo" && "Sample data options"}
            </h3>
            <button
              onClick={() => setSettingsOpen(false)}
              className="hidden md:block p-1.5 rounded-full text-[#6A7282] hover:text-[#1A1A1A] hover:bg-[#F2F0E9] dark:hover:text-white dark:hover:bg-[#2D2D2D] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {activeTab === "account" && (
            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div className="space-y-1.5">
                <label className="font-bold text-[#1A1A1A] dark:text-[#FAFAF9]">
                  Full name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="ds-input w-full px-3.5 py-2.5 bg-[#FAFAF9] dark:bg-[#222222] text-xs font-medium"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-[#1A1A1A] dark:text-[#FAFAF9]">
                  Short bio
                </label>
                <textarea
                  rows={2}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Share a brief overview of your background and what you are learning."
                  className="ds-input w-full px-3.5 py-2.5 bg-[#FAFAF9] dark:bg-[#222222] text-xs font-medium placeholder:text-[#99A1AF]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-[#1A1A1A] dark:text-[#FAFAF9]">
                  Target role or milestone
                </label>
                <input
                  type="text"
                  value={careerMilestone}
                  onChange={(e) => setCareerMilestone(e.target.value)}
                  placeholder="e.g. Senior Frontend Engineer, Architect"
                  className="ds-input w-full px-3.5 py-2.5 bg-[#FAFAF9] dark:bg-[#222222] text-xs font-medium placeholder:text-[#99A1AF]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-[#1A1A1A] dark:text-[#FAFAF9]">
                  Primary focus
                </label>
                <input
                  type="text"
                  value={primaryGoal}
                  onChange={(e) => setPrimaryGoal(e.target.value)}
                  placeholder="e.g. Build production architectures, master concurrency"
                  className="ds-input w-full px-3.5 py-2.5 bg-[#FAFAF9] dark:bg-[#222222] text-xs font-medium placeholder:text-[#99A1AF]"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                {saved && (
                  <span className="text-[#007438] dark:text-[#6EE7B7] text-xs font-bold flex items-center gap-1">
                    <Check className="w-3.5 h-3.5" />
                    <span>Saved</span>
                  </span>
                )}
                <button
                  type="submit"
                  className="duo-button-primary px-5 py-2 text-xs font-extrabold cursor-pointer"
                >
                  Save changes
                </button>
              </div>
            </form>
          )}

          {activeTab === "appearance" && (
            <div className="space-y-4 text-xs">
              <p className="font-medium text-[#6A7282] dark:text-[#99A1AF]">
                Choose the interface theme that is easiest on your eyes.
              </p>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setTheme("light")}
                  className={`p-4 rounded-2xl border-2 text-left flex flex-col gap-2 transition-colors cursor-pointer ${
                    theme === "light"
                      ? "border-[#2BA29D] bg-[#EEF8F7] dark:bg-[#2BA29D]/15"
                      : "border-black/10 dark:border-white/10 hover:border-[#2BA29D]"
                  }`}
                >
                  <Sun className="w-5 h-5 text-[#EBAB23]" />
                  <div>
                    <span className="font-black block text-[#1A1A1A] dark:text-[#FAFAF9]">
                      Light
                    </span>
                    <span className="text-[11px] font-medium text-[#6A7282] dark:text-[#99A1AF]">
                      Clean warm paper surfaces with high contrast
                    </span>
                  </div>
                </button>

                <button
                  onClick={() => setTheme("dark")}
                  className={`p-4 rounded-2xl border-2 text-left flex flex-col gap-2 transition-colors cursor-pointer ${
                    theme === "dark"
                      ? "border-[#2BA29D] bg-[#EEF8F7] dark:bg-[#2BA29D]/15"
                      : "border-black/10 dark:border-white/10 hover:border-[#2BA29D]"
                  }`}
                >
                  <Moon className="w-5 h-5 text-[#2BA29D]" />
                  <div>
                    <span className="font-black block text-[#1A1A1A] dark:text-[#FAFAF9]">
                      Dark
                    </span>
                    <span className="text-[11px] font-medium text-[#6A7282] dark:text-[#99A1AF]">
                      Calm charcoal surfaces for night sessions
                    </span>
                  </div>
                </button>
              </div>
            </div>
          )}

          {activeTab === "assistant" && (
            <div className="space-y-4 text-xs">
              <div className="flex items-center justify-between p-4 rounded-2xl bg-[#FAFAF9] dark:bg-[#222222] border-2 border-black/8 dark:border-white/10">
                <div>
                  <span className="font-extrabold block text-[#1A1A1A] dark:text-[#FAFAF9]">
                    Floating Spark companion button
                  </span>
                  <p className="text-[#6A7282] dark:text-[#99A1AF] text-[11px] mt-0.5 font-medium">
                    Show the floating Spark companion button in the bottom right
                    corner for quick access.
                  </p>
                </div>

                <button
                  onClick={toggleSparkDismissal}
                  className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer ${
                    !isSparkDismissed
                      ? "bg-[#2BA29D]"
                      : "bg-[#D1D5DC] dark:bg-[#2D2D2D]"
                  }`}
                >
                  <span
                    className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform ${
                      !isSparkDismissed ? "translate-x-5" : ""
                    }`}
                  />
                </button>
              </div>
            </div>
          )}

          {activeTab === "demo" && isDemo && (
            <div className="space-y-4 text-xs">
              <p className="font-medium text-[#6A7282] dark:text-[#99A1AF] leading-relaxed">
                You are currently exploring a demo account. You can reset your
                practice history, sample deliverables, and progress back to
                their initial state at any time.
              </p>

              <button
                onClick={() => {
                  setSettingsOpen(false);
                  setResetDemoModalOpen(true);
                }}
                className="duo-button-secondary px-5 py-2.5 font-extrabold cursor-pointer"
              >
                Reset demo workspace
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
