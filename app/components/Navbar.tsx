"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  Compass,
  User as UserIcon,
  CheckCircle2,
  Search,
  Bell,
  Moon,
  Sun,
  Settings,
  LogOut,
  ChevronDown,
  RotateCcw,
  Menu,
  Zap,
  Map as MapIcon,
  Users,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useHuddle } from "../context/HuddleContext";
import { ActiveTab } from "../types/huddle";
import { getUserAvatarUrl } from "../lib/gravatar";

export const Navbar: React.FC = () => {
  const router = useRouter();
  const {
    user,
    isAuthenticated,
    logout,
    activeTab,
    setActiveTab,
    theme,
    toggleTheme,
    setSearchOpen,
    setSettingsOpen,
    notifications,
    markNotificationRead,
    setSidebarOpen,
    setOnboardingActive,
    sprint,
  } = useHuddle();

  const [notificationDropdownOpen, setNotificationDropdownOpen] =
    useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  const notificationMenuRef = useRef<HTMLDivElement>(null);
  const profileMenuRef = useRef<HTMLDivElement>(null);

  const unreadNotificationCount = notifications.filter(
    (notification) => !notification.read,
  ).length;

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      const targetNode = event.target as Node;
      if (
        notificationMenuRef.current &&
        !notificationMenuRef.current.contains(targetNode)
      ) {
        setNotificationDropdownOpen(false);
      }
      if (
        profileMenuRef.current &&
        !profileMenuRef.current.contains(targetNode)
      ) {
        setProfileDropdownOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setNotificationDropdownOpen(false);
        setProfileDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const totalTasks = sprint?.tasks?.length || 6;
  const completedCount = sprint?.tasks
    ? sprint.tasks.filter((t) => t.completed).length
    : 0;
  const progressPercent = Math.round(
    (completedCount / Math.max(1, totalTasks)) * 100,
  );

  return (
    <header className="sticky top-0 z-40 w-full border-b-2 border-black/8 dark:border-white/10 bg-[#FAFAF9]/90 dark:bg-[#111111]/90 backdrop-blur-xl transition-colors">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12 h-14 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 md:gap-5 shrink-0">
          <button
            onClick={() => setSidebarOpen(true)}
            className="md:hidden p-2 rounded-full border-2 border-black/10 dark:border-white/10 bg-white dark:bg-[#1A1A1A] text-[#1A1A1A] dark:text-[#FAFAF9] hover:border-[#F46653] transition-colors focus:outline-none cursor-pointer relative shrink-0"
            aria-label="Open sidebar navigation"
          >
            <Menu className="w-4 h-4" />
            {unreadNotificationCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#F46653]" />
            )}
          </button>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {isAuthenticated && (
            <div className="flex items-center gap-2">
              <div
                className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFFAE9] dark:bg-[#EBAB23]/15 border-2 border-[#FFE2A9] dark:border-[#EBAB23]/30 text-[#AA6B00] dark:text-[#FEC96B] font-extrabold text-xs shrink-0 select-none"
                title="Current streak"
              >
                <img
                  src="/icons/meteor-svgrepo-com.svg"
                  alt="Streak"
                  className="w-4 h-4 object-contain"
                />
                <span>{user.streak || 1}</span>
              </div>

              <div
                className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF6F2] dark:bg-[#F46653]/15 border-2 border-[#FFD8CD] dark:border-[#F46653]/30 text-[#D73525] dark:text-[#FFBAAB] font-extrabold text-xs shrink-0 select-none"
                title="Mastery points"
              >
                <Zap className="w-3.5 h-3.5 fill-[#F46653] text-[#F46653]" />
                <span>{user.reputation || 180} XP</span>
              </div>

              <button
                onClick={() => setActiveTab("squad")}
                className={`hidden md:flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border-2 text-xs font-extrabold tracking-tight transition-all cursor-pointer shrink-0 ${
                  activeTab === "squad"
                    ? "bg-[#1A1A1A] dark:bg-[#F46653] border-[#1A1A1A] dark:border-[#F46653] text-white"
                    : "bg-white dark:bg-[#1A1A1A] border-black/10 dark:border-white/10 text-[#364153] dark:text-[#D1D5DC] hover:border-[#FFBAAB] hover:bg-[#FFF6F2] hover:text-[#D73525] dark:hover:bg-[#222222]"
                }`}
                title="Accountability squad"
              >
                <Users className={`w-3.5 h-3.5 ${activeTab === "squad" ? "text-[#F46653] dark:text-white" : "text-[#F46653]"}`} />
                <span>Squad</span>
              </button>
            </div>
          )}

          <button
            onClick={() => setSearchOpen(true)}
            className="flex items-center gap-2 p-2 sm:px-3.5 sm:py-1.5 rounded-full border-2 border-black/10 dark:border-white/10 bg-white dark:bg-[#1A1A1A] text-[#4A5565] dark:text-[#D1D5DC] text-xs font-bold hover:border-black/25 dark:hover:border-white/25 transition-colors shrink-0 cursor-pointer"
            aria-label="Search"
            title="Search"
          >
            <Search className="w-3.5 h-3.5" />
            <span className="hidden lg:inline text-xs">Search</span>
            <kbd className="hidden lg:inline-block px-1.5 py-0.5 text-[10px] bg-[#F2F0E9] dark:bg-[#2D2D2D] rounded-full font-mono text-[#6A7282] dark:text-[#99A1AF]">
              Ctrl K
            </kbd>
          </button>

          {isAuthenticated && (
            <div className="relative" ref={notificationMenuRef}>
              <button
                onClick={() =>
                  setNotificationDropdownOpen(!notificationDropdownOpen)
                }
                className="relative p-2 rounded-full border-2 border-black/10 dark:border-white/10 bg-white dark:bg-[#1A1A1A] text-[#4A5565] dark:text-[#D1D5DC] hover:border-black/25 dark:hover:border-white/25 transition-colors shrink-0 cursor-pointer"
                aria-label="Notifications"
                title="Notifications"
              >
                <Bell className="w-4 h-4" />
                {unreadNotificationCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#F46653]" />
                )}
              </button>

              {notificationDropdownOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40 sm:hidden bg-black/25"
                    onClick={() => setNotificationDropdownOpen(false)}
                  />
                  <div className="fixed inset-x-4 top-16 sm:absolute sm:inset-auto sm:right-0 sm:top-full sm:mt-2 sm:w-88 rounded-[24px] border-2 border-black/10 dark:border-white/10 bg-white dark:bg-[#1A1A1A] shadow-soft-lg p-4 z-50 animate-in fade-in duration-100">
                    <div className="flex items-center justify-between pb-3 border-b-2 border-black/8 dark:border-white/10">
                      <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#1A1A1A] dark:text-[#FAFAF9]">
                        Notifications
                      </h3>
                      {unreadNotificationCount > 0 && (
                        <span className="px-2 py-0.5 rounded-full bg-[#FFF6F2] dark:bg-[#F46653]/15 text-[11px] text-[#D73525] dark:text-[#FFBAAB] font-bold">
                          {unreadNotificationCount} unread
                        </span>
                      )}
                    </div>
                    <div className="mt-2.5 space-y-1.5 max-h-72 overflow-y-auto">
                      {notifications.length === 0 ? (
                        <div className="py-6 text-center text-xs font-medium text-[#6A7282] dark:text-[#99A1AF]">
                          You are all caught up.
                        </div>
                      ) : (
                        notifications.map((notification) => (
                          <div
                            key={notification.id}
                            onClick={() => markNotificationRead(notification.id)}
                            className={`p-3 rounded-2xl cursor-pointer text-xs transition-colors ${
                              notification.read
                                ? "text-[#6A7282] dark:text-[#99A1AF] hover:bg-[#FAFAF9] dark:hover:bg-[#222222]"
                                : "bg-[#FFF6F2] dark:bg-[#F46653]/15 text-[#1A1A1A] dark:text-[#FAFAF9] border-2 border-[#FFD8CD] dark:border-[#F46653]/30"
                            }`}
                          >
                            <div className="font-bold text-[#1A1A1A] dark:text-[#FAFAF9]">
                              {notification.title}
                            </div>
                            <div className="mt-0.5 leading-relaxed text-[11px] text-[#4A5565] dark:text-[#D1D5DC]">
                              {notification.description}
                            </div>
                            <div className="mt-1 text-[10px] font-mono text-[#6A7282] dark:text-[#99A1AF]">
                              {notification.timestamp}
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </>
              )}
            </div>
          )}

          <button
            onClick={toggleTheme}
            className="p-2 rounded-full border-2 border-black/10 dark:border-white/10 bg-white dark:bg-[#1A1A1A] text-[#4A5565] dark:text-[#D1D5DC] hover:border-black/25 dark:hover:border-white/25 transition-colors shrink-0 cursor-pointer"
            title="Toggle theme"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <Sun className="w-4 h-4 text-[#EBAB23]" />
            ) : (
              <Moon className="w-4 h-4 text-[#1A1A1A]" />
            )}
          </button>

          {isAuthenticated ? (
            <div className="relative" ref={profileMenuRef}>
              <button
                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                className="flex items-center gap-1.5 p-1 pr-2 rounded-full border-2 border-black/10 dark:border-white/10 bg-white dark:bg-[#1A1A1A] hover:border-black/25 dark:hover:border-white/25 transition-colors focus:outline-none cursor-pointer shrink-0"
                aria-label="Open user profile menu"
              >
                <img
                  src={getUserAvatarUrl(user, 64)}
                  alt={user.name}
                  className="w-7 h-7 rounded-full object-cover"
                />
                <ChevronDown className="w-3.5 h-3.5 text-[#6A7282] dark:text-[#99A1AF] hidden xs:block" />
              </button>

              {profileDropdownOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40 sm:hidden bg-black/25"
                    onClick={() => setProfileDropdownOpen(false)}
                  />
                  <div className="absolute right-0 top-full mt-2 w-60 max-w-[calc(100vw-1.5rem)] rounded-[24px] border-2 border-black/10 dark:border-white/10 bg-white dark:bg-[#1A1A1A] shadow-soft-lg p-2 z-50 animate-in fade-in duration-100">
                    <div className="px-3 py-2.5 border-b-2 border-black/8 dark:border-white/10">
                      <div className="font-extrabold text-xs text-[#1A1A1A] dark:text-[#FAFAF9] truncate">
                        {user.name}
                      </div>
                      <div className="text-[11px] font-medium text-[#6A7282] dark:text-[#99A1AF] truncate mt-0.5">
                        {user.handle}
                      </div>
                    </div>

                    <div className="py-1 space-y-0.5">
                      <button
                        onClick={() => {
                          setActiveTab("profile");
                          setProfileDropdownOpen(false);
                        }}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold text-[#4A5565] dark:text-[#D1D5DC] hover:bg-[#F2F0E9] dark:hover:bg-[#222222] hover:text-[#1A1A1A] dark:hover:text-[#FAFAF9] text-left transition-colors cursor-pointer"
                      >
                        <UserIcon className="w-4 h-4 text-[#6A7282] dark:text-[#99A1AF]" />
                        <span>Profile and projects</span>
                      </button>

                      <button
                        onClick={() => {
                          setOnboardingActive(true);
                          setProfileDropdownOpen(false);
                        }}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold text-[#4A5565] dark:text-[#D1D5DC] hover:bg-[#F2F0E9] dark:hover:bg-[#222222] hover:text-[#1A1A1A] dark:hover:text-[#FAFAF9] text-left transition-colors cursor-pointer"
                      >
                        <RotateCcw className="w-4 h-4 text-[#6A7282] dark:text-[#99A1AF]" />
                        <span>Update skill preferences</span>
                      </button>

                      <button
                        onClick={() => {
                          setSettingsOpen(true);
                          setProfileDropdownOpen(false);
                        }}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold text-[#4A5565] dark:text-[#D1D5DC] hover:bg-[#F2F0E9] dark:hover:bg-[#222222] hover:text-[#1A1A1A] dark:hover:text-[#FAFAF9] text-left transition-colors cursor-pointer"
                      >
                        <Settings className="w-4 h-4 text-[#6A7282] dark:text-[#99A1AF]" />
                        <span>Settings</span>
                      </button>

                      <div className="my-1 border-t-2 border-black/8 dark:border-white/10" />

                      <button
                        onClick={async () => {
                          await logout();
                          setProfileDropdownOpen(false);
                          router.push("/auth/login");
                        }}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold text-[#D73525] dark:text-[#FFBAAB] hover:bg-[#FFF6F2] dark:hover:bg-[#F46653]/15 text-left transition-colors cursor-pointer"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Sign out</span>
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => router.push("/auth/login")}
                className="duo-button-secondary px-4 py-1.5 text-xs cursor-pointer"
              >
                Sign in
              </button>
              <button
                onClick={() => router.push("/auth/signup")}
                className="duo-button-primary px-4 py-1.5 text-xs cursor-pointer"
              >
                Get started
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
