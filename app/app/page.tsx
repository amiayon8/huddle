"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useHuddle } from "../context/HuddleContext";
import { Navbar } from "../components/Navbar";
import { Sidebar } from "../components/Sidebar";
import { MobileNav } from "../components/MobileNav";
import { DashboardView } from "../components/DashboardView";
import { CreatorView } from "../components/CreatorView";
import { LandingQuestionnaire } from "../components/LandingQuestionnaire";
import { GrowthMapView } from "../components/GrowthMapView";
import { SquadView } from "../components/SquadView";
import { CommunityView } from "../components/CommunityView";
import { ProfileView } from "../components/ProfileView";
import { AuthModal } from "../components/AuthModal";
import { MascotDrawer } from "../components/MascotDrawer";
import { SearchModal } from "../components/SearchModal";
import { SettingsModal } from "../components/SettingsModal";
import { ResetDemoModal } from "../components/ResetDemoModal";
import { FloatingMascotBadge } from "../components/FloatingMascotBadge";
import { DailyNudgeModal } from "../components/DailyNudgeModal";
import { SprintTaskModal } from "../components/SprintTaskModal";

export default function AppPage() {
  const router = useRouter();
  const {
    activeTab,
    setActiveTab,
    user,
    onboardingActive,
    setOnboardingActive,
    hasSkippedToPreview,
    isAuthenticated,
    authLoading,
    closeAuthModal,
    selectedPracticeTask,
    isPracticeSessionOpen,
    closePracticeSession,
  } = useHuddle();

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push("/auth/login");
    }
  }, [isAuthenticated, authLoading, router]);

  useEffect(() => {
    closeAuthModal();
  }, [closeAuthModal]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const searchParams = new URLSearchParams(window.location.search);
    const tabParam = searchParams.get("tab");
    if (tabParam === "explore") {
      setActiveTab("explore");
    } else if (tabParam === "growth_map") {
      setActiveTab("growth_map");
    } else if (tabParam === "squad") {
      setActiveTab("squad");
    } else if (tabParam === "community" || tabParam === "macro_squad") {
      setActiveTab("community");
    } else if (tabParam === "profile") {
      setActiveTab("profile");
    } else {
      setActiveTab("dashboard");
    }
  }, [setActiveTab]);

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#FAFAF9] dark:bg-[#111111] flex items-center justify-center">
        <div className="w-6 h-6 border-[3px] border-[#2BA29D] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  if ((!user.onboardingCompleted && !hasSkippedToPreview) || onboardingActive) {
    return (
      <div className="min-h-screen bg-[#FAFAF9] dark:bg-[#111111] text-[#1A1A1A] dark:text-[#FAFAF9] font-sans transition-colors">
        <LandingQuestionnaire />
        <AuthModal />
        <SearchModal />
        <SettingsModal />
        <MascotDrawer />
        <ResetDemoModal />
        <DailyNudgeModal />
      </div>
    );
  }

  const renderActiveView = () => {
    switch (activeTab) {
      case "dashboard":
      case "sprint":
      case "overview":
        return <DashboardView />;
      case "explore":
      case "creators":
        return <CreatorView />;
      case "growth_map":
      case "journey":
        return <GrowthMapView />;
      case "squad":
        return <SquadView />;
      case "community":
      case "macro_squad":
        return <CommunityView />;
      case "profile":
        return <ProfileView />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAF9] dark:bg-[#111111] text-[#1A1A1A] dark:text-[#FAFAF9] flex flex-col font-sans transition-colors md:pl-60 lg:pl-64 pb-16 md:pb-0">
      <Navbar />

      {!user.onboardingCompleted && (
        <div className="bg-[#FFFAE9] dark:bg-[#EBAB23]/12 border-b-2 border-[#FFE2A9] dark:border-[#EBAB23]/25 px-4 py-3 sm:px-6">
          <div className="max-w-[1600px] w-full mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-3 text-[#672C00] dark:text-[#FEC96B]">
              <div className="w-7 h-7 rounded-xl bg-white dark:bg-[#1A1A1A] border-2 border-[#FFE2A9] dark:border-[#EBAB23]/30 flex items-center justify-center shrink-0 shadow-xs">
                <img
                  src="/mascot_planning.svg"
                  alt="Spark"
                  className="w-4 h-4 object-contain"
                />
              </div>
              <span className="font-semibold">
                Your skill profile has not been customized yet. Personalize your topics and schedule whenever you are ready.
              </span>
            </div>
            <button
              onClick={() => setOnboardingActive(true)}
              className="duo-button-primary px-4 py-1.5 text-xs uppercase tracking-wider shrink-0 cursor-pointer"
            >
              Personalize (1 min)
            </button>
          </div>
        </div>
      )}

      <main className="flex-1 max-w-[1600px] w-full mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12 pt-6 sm:pt-8 pb-12 sm:pb-16">
        {renderActiveView()}
      </main>

      <Sidebar />
      <MobileNav />
      <FloatingMascotBadge />

      <AuthModal />
      <MascotDrawer />
      <SearchModal />
      <SettingsModal />
      <ResetDemoModal />
      <DailyNudgeModal />
      <SprintTaskModal
        task={selectedPracticeTask}
        isOpen={isPracticeSessionOpen}
        onClose={closePracticeSession}
      />
    </div>
  );
}
