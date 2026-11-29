"use client";

import React, { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import {
  Flame,
  Map as MapIcon,
  Users,
  Compass,
  User as UserIcon,
  Sun,
  Moon,
  Settings,
  LogOut,
  X,
  Shield,
  Zap,
  Globe,
} from "lucide-react";
import { useHuddle } from "../context/HuddleContext";
import { ActiveTab } from "../types/huddle";

export const Sidebar: React.FC = () => {
  const router = useRouter();
  const {
    sidebarOpen,
    setSidebarOpen,
    user,
    isAuthenticated,
    activeTab,
    setActiveTab,
    theme,
    toggleTheme,
    setSettingsOpen,
    setMascotOpen,
    logout,
  } = useHuddle();

  const mobileSidebarRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && sidebarOpen) {
        setSidebarOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [sidebarOpen, setSidebarOpen]);

  useEffect(() => {
    if (sidebarOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [sidebarOpen]);

  const navigationItems: {
    id: ActiveTab;
    label: string;
    icon: React.ElementType;
  }[] = [
    {
      id: "dashboard",
      label: "Sprint",
      icon: Flame,
    },
    {
      id: "growth_map",
      label: "Growth map",
      icon: MapIcon,
    },
    {
      id: "squad",
      label: "Micro Squad",
      icon: Users,
    },
    {
      id: "community",
      label: "Communities",
      icon: Globe,
    },
    {
      id: "explore",
      label: "Explore",
      icon: Compass,
    },
    {
      id: "profile",
      label: "Profile",
      icon: UserIcon,
    },
  ];

  const handleNavClick = (tabId: ActiveTab) => {
    setActiveTab(tabId);
    setSidebarOpen(false);
  };

  const isAdmin = user?.role?.toLowerCase() === "admin";

  const renderNavItems = () => (
    <div className="space-y-1.5 px-3">
      {navigationItems.map((item) => {
        const Icon = item.icon;
        const isMatch =
          (item.id === "dashboard" &&
            (activeTab === "dashboard" ||
              activeTab === "sprint" ||
              activeTab === "overview")) ||
          (item.id === "growth_map" &&
            (activeTab === "growth_map" || activeTab === "journey")) ||
          (item.id === "squad" && activeTab === "squad") ||
          (item.id === "community" &&
            (activeTab === "community" || activeTab === "macro_squad")) ||
          (item.id === "explore" &&
            (activeTab === "explore" || activeTab === "creators")) ||
          (item.id === "profile" && activeTab === "profile");

        return (
          <button
            key={item.id}
            onClick={() => handleNavClick(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-full text-[13px] tracking-tight transition-all duration-150 cursor-pointer ${
              isMatch
                ? "bg-[#1A1A1A] dark:bg-[#2BA29D] text-white font-extrabold shadow-sm"
                : "text-[#4A5565] dark:text-[#99A1AF] font-bold hover:text-[#1A1A1A] dark:hover:text-[#FAFAF9] hover:bg-[#F2F0E9] dark:hover:bg-[#222222]"
            }`}
          >
            <Icon className={`w-4 h-4 shrink-0 transition-colors ${isMatch ? "text-[#2BA29D] dark:text-white" : "text-[#6A7282] dark:text-[#99A1AF]"}`} />
            <span>{item.label}</span>
          </button>
        );
      })}

      {isAdmin && (
        <div className="pt-3 mt-3 border-t-2 border-black/8 dark:border-white/10">
          <button
            onClick={() => {
              setSidebarOpen(false);
              router.push("/admin");
            }}
            className="duo-button-primary w-full flex items-center gap-3 px-4 py-2.5 text-xs uppercase tracking-wider cursor-pointer"
          >
            <Shield className="w-4 h-4 shrink-0 text-white" />
            <span>Admin</span>
          </button>
        </div>
      )}
    </div>
  );

  return (
    <>
      <aside className="hidden md:flex flex-col w-56 lg:w-60 fixed inset-y-0 left-0 z-30 bg-white/95 dark:bg-[#1A1A1A]/95 backdrop-blur-xl border-r-2 border-black/8 dark:border-white/10 select-none">
        <div className="h-14 px-5 flex items-center border-b border-black/5 dark:border-white/5">
          <div
            onClick={() => handleNavClick("dashboard")}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <img
              src="/logo.svg"
              alt="Huddle"
              className="w-7 h-7 rounded-lg object-contain shrink-0 group-hover:scale-105 transition-transform"
            />
            <span className="font-black text-base tracking-tighter text-[#1A1A1A] dark:text-[#FAFAF9]">
              Huddle
            </span>
          </div>
        </div>

        <div className="flex-1 py-4 overflow-y-auto">{renderNavItems()}</div>

        <div className="p-3 border-t-2 border-black/8 dark:border-white/10 space-y-2">
          <button
            onClick={() => setMascotOpen(true)}
            className="w-full flex items-center gap-2.5 px-3.5 py-2 rounded-full text-xs font-extrabold tracking-tight bg-[#EEF8F7] dark:bg-[#2BA29D]/12 border-2 border-[#C5E3E3] dark:border-[#2BA29D]/25 text-[#1D7F7B] dark:text-[#8FD0CC] hover:bg-[#DDF1F0] dark:hover:bg-[#2BA29D]/20 transition-colors cursor-pointer"
          >
            <Zap className="w-3.5 h-3.5 fill-[#2BA29D] text-[#2BA29D]" />
            <span>AI Companion</span>
          </button>

          <div className="flex items-center justify-between px-1.5 pt-1 text-[#6A7282] dark:text-[#99A1AF] text-xs">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:text-[#1A1A1A] dark:hover:text-[#FAFAF9] hover:bg-[#F2F0E9] dark:hover:bg-[#2D2D2D] transition-colors cursor-pointer"
              title="Toggle theme"
            >
              {theme === "dark" ? (
                <Sun className="w-3.5 h-3.5 text-[#EBAB23]" />
              ) : (
                <Moon className="w-3.5 h-3.5 text-[#1A1A1A]" />
              )}
            </button>

            <button
              onClick={() => setSettingsOpen(true)}
              className="p-2 rounded-full hover:text-[#1A1A1A] dark:hover:text-[#FAFAF9] hover:bg-[#F2F0E9] dark:hover:bg-[#2D2D2D] transition-colors cursor-pointer"
              title="Settings"
            >
              <Settings className="w-3.5 h-3.5" />
            </button>

            {isAuthenticated && (
              <button
                onClick={async () => {
                  await logout();
                  router.push("/auth/login");
                }}
                className="p-2 rounded-full hover:text-[#1D7F7B] dark:hover:text-[#8FD0CC] hover:bg-[#EEF8F7] dark:hover:bg-[#2BA29D]/15 transition-colors cursor-pointer"
                title="Sign out"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </aside>

      <div
        className={`fixed inset-0 z-50 bg-black/45 backdrop-blur-xs transition-opacity duration-200 md:hidden ${
          sidebarOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setSidebarOpen(false)}
        aria-hidden="true"
      />

      <aside
        ref={mobileSidebarRef}
        className={`fixed inset-y-0 left-0 z-50 w-64 max-w-[85vw] bg-white dark:bg-[#1A1A1A] border-r-2 border-black/10 dark:border-white/10 shadow-2xl flex flex-col transition-transform duration-200 ease-out md:hidden ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        aria-label="Navigation drawer"
      >
        <div className="h-14 px-5 border-b-2 border-black/8 dark:border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <img
              src="/logo.svg"
              alt="Huddle"
              className="w-7 h-7 rounded-lg object-contain shrink-0"
            />
            <span className="font-black text-base tracking-tighter text-[#1A1A1A] dark:text-[#FAFAF9]">
              Huddle
            </span>
          </div>

          <button
            onClick={() => setSidebarOpen(false)}
            className="p-1.5 rounded-full text-[#6A7282] hover:text-[#1A1A1A] hover:bg-[#F2F0E9] dark:text-[#99A1AF] dark:hover:text-[#FAFAF9] dark:hover:bg-[#2D2D2D] transition-colors cursor-pointer"
            aria-label="Close menu"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 py-4 overflow-y-auto">{renderNavItems()}</div>

        <div className="p-3 border-t-2 border-black/8 dark:border-white/10">
          <button
            onClick={() => {
              setMascotOpen(true);
              setSidebarOpen(false);
            }}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-xs font-extrabold tracking-tight bg-[#EEF8F7] dark:bg-[#2BA29D]/12 border-2 border-[#C5E3E3] dark:border-[#2BA29D]/25 text-[#1D7F7B] dark:text-[#8FD0CC] hover:bg-[#DDF1F0] transition-colors cursor-pointer"
          >
            <Zap className="w-3.5 h-3.5 fill-[#2BA29D] text-[#2BA29D]" />
            <span>AI Companion</span>
          </button>
        </div>
      </aside>
    </>
  );
};
