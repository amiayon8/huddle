"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  Sun,
  Moon,
  Sparkles,
} from "lucide-react";
import { HUDDLE_COURSES } from "./landingData";

interface LandingNavbarProps {
  shouldHideNav: boolean;
  isAuthenticated: boolean;
  theme: "dark" | "light";
  toggleTheme: () => void;
  onSelectCourse: (courseId: string) => void;
  onTryDemo: () => void;
}

export const LandingNavbar: React.FC<LandingNavbarProps> = ({
  shouldHideNav,
  isAuthenticated,
  theme,
  toggleTheme,
  onSelectCourse,
  onTryDemo,
}) => {
  const [coursesOpen, setCoursesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setCoursesOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleCourseClick = (courseId: string) => {
    setCoursesOpen(false);
    setMobileMenuOpen(false);
    onSelectCourse(courseId);
  };

  return (
    <nav
      className={`fixed left-0 right-0 z-50 flex flex-col items-center pointer-events-none px-4 ease-[cubic-bezier(0.16,1,0.3,1)] transition-all duration-300 top-4 md:top-6 ${
        shouldHideNav
          ? "-translate-y-24 opacity-0"
          : "translate-y-0 opacity-100"
      }`}
    >
      <div className="bg-white/90 dark:bg-[#1A1A1A]/90 backdrop-blur-xl backdrop-saturate-150 rounded-full p-2.5 flex items-center shadow-soft-lg border border-black/8 dark:border-white/12 pointer-events-auto max-w-3xl justify-between transition-all duration-300 h-[60px] relative z-50 w-full pl-5">
        <div className="flex items-center gap-2 sm:gap-4">
          <Link
            href="/"
            className="flex items-center gap-2.5 cursor-pointer select-none relative z-20 group/logo"
          >
            <div className="flex items-center gap-2 transition-transform duration-300 group-hover/logo:scale-105">
              <img
                src="/logo.svg"
                alt="Huddle Logo"
                className="w-8 h-8 rounded-lg object-contain"
              />
              <span className="font-black text-base tracking-tighter text-[#1A1A1A] dark:text-[#FAFAF9]">
                Huddle
              </span>
            </div>
          </Link>

          {/* Courses Popover Dropdown (Deepstash Topics style) */}
          <div ref={dropdownRef} className="relative z-50">
            <button
              type="button"
              onClick={() => setCoursesOpen((prev) => !prev)}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs sm:text-sm font-bold transition-all duration-200 border bg-[#F2F0E9] dark:bg-[#222222] border-black/8 dark:border-white/10 text-[#1A1A1A] dark:text-[#FAFAF9] hover:border-[#F46653]/40 cursor-pointer"
            >
              <span>Courses</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  coursesOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {coursesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.96 }}
                  transition={{ type: "spring", stiffness: 320, damping: 26 }}
                  className="absolute left-0 top-full mt-3 w-72 sm:w-80 bg-white dark:bg-[#1A1A1A] rounded-[28px] p-3 border-2 border-black/10 dark:border-white/12 shadow-soft-lg z-50"
                >
                  <div className="px-3 py-1.5 ds-eyebrow text-[10px] text-[#6A7282] dark:text-[#99A1AF]">
                    Huddle Courses & Sprints
                  </div>
                  <div className="space-y-1 mt-1">
                    {HUDDLE_COURSES.map((course) => (
                      <button
                        key={course.id}
                        type="button"
                        onClick={() => handleCourseClick(course.id)}
                        className="w-full text-left px-3 py-2.5 rounded-2xl hover:bg-[#F2F0E9] dark:hover:bg-[#222222] transition-colors flex items-center justify-between gap-3 cursor-pointer group"
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-extrabold text-[#1A1A1A] dark:text-[#FAFAF9] group-hover:text-[#F46653] transition-colors truncate">
                            {course.title}
                          </div>
                          <div className="text-[11px] font-medium text-[#6A7282] dark:text-[#99A1AF] truncate">
                            {course.category} • {course.badge}
                          </div>
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 text-[#99A1AF] group-hover:text-[#F46653] group-hover:translate-x-0.5 transition-all shrink-0" />
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Center Anchor Links */}
        <div className="hidden md:flex items-center gap-5">
          <a
            href="#features-showcase"
            className="text-sm font-bold text-[#4A5565] dark:text-[#D1D5DC] hover:text-[#F46653] transition-colors relative group/link"
          >
            Features
            <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-[#F46653] transition-all duration-300 group-hover/link:w-full" />
          </a>
          <a
            href="#browse-courses"
            className="text-sm font-bold text-[#4A5565] dark:text-[#D1D5DC] hover:text-[#F46653] transition-colors relative group/link"
          >
            Sprints
            <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-[#F46653] transition-all duration-300 group-hover/link:w-full" />
          </a>
          <a
            href="#faq"
            className="text-sm font-bold text-[#4A5565] dark:text-[#D1D5DC] hover:text-[#F46653] transition-colors relative group/link"
          >
            FAQ
            <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-[#F46653] transition-all duration-300 group-hover/link:w-full" />
          </a>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2 shrink-0 relative z-20">
          {isAuthenticated ? (
            <Link
              href="/app"
              className="relative overflow-hidden font-extrabold active:translate-y-[2px] active:border-b-2 items-center justify-center tracking-tight group bg-[#F46653] text-white border-b-4 border-[#D73525] hover:bg-[#D73525] hover:border-[#B20000] py-2 text-sm hidden sm:flex transition-all duration-300 h-10 px-5 rounded-full"
            >
              <div className="absolute top-0 -inset-full h-full w-1/2 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-20 group-hover:animate-shine" />
              <span className="relative z-10 flex items-center gap-1.5">
                Open App
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          ) : (
            <>
              <Link
                href="/auth/signup"
                className="relative overflow-hidden font-extrabold active:translate-y-[2px] active:border-b-2 items-center justify-center tracking-tight group bg-[#F46653] text-white border-b-4 border-[#D73525] hover:bg-[#D73525] hover:border-[#B20000] py-2 text-sm hidden sm:flex transition-all duration-300 h-10 px-4 rounded-full"
              >
                <div className="absolute top-0 -inset-full h-full w-1/2 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-20 group-hover:animate-shine" />
                <span className="relative z-10">Get started</span>
              </Link>

              <Link
                href="/auth/login"
                className="font-extrabold active:translate-y-[2px] active:border-b-2 items-center justify-center tracking-tight bg-white dark:bg-[#222222] text-[#1A1A1A] dark:text-[#FAFAF9] border-2 border-black/10 dark:border-white/15 border-b-4 hover:bg-[#FFF6F2] hover:text-[#D73525] hover:border-[#FFBAAB] py-2 text-sm flex transition-all duration-300 h-10 px-4 sm:px-5 rounded-full"
              >
                Log in
              </Link>
            </>
          )}

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="w-10 h-10 rounded-full bg-black/5 dark:bg-white/10 flex items-center justify-center text-[#1A1A1A] dark:text-[#FAFAF9] hover:bg-black/10 dark:hover:bg-white/15 transition-colors cursor-pointer"
          >
            {theme === "dark" ? (
              <Sun className="w-4 h-4 text-[#EBAB23]" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="w-10 h-10 md:hidden rounded-full bg-black/5 dark:bg-white/10 flex items-center justify-center text-[#1A1A1A] dark:text-[#FAFAF9] hover:bg-black/10 transition-all relative overflow-hidden cursor-pointer"
          >
            <div className="relative w-5 h-5">
              <motion.div
                animate={{
                  opacity: mobileMenuOpen ? 0 : 1,
                  rotate: mobileMenuOpen ? 90 : 0,
                }}
                transition={{ duration: 0.2 }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <Menu className="w-5 h-5" />
              </motion.div>
              <motion.div
                animate={{
                  opacity: mobileMenuOpen ? 1 : 0,
                  rotate: mobileMenuOpen ? 0 : -90,
                }}
                transition={{ duration: 0.2 }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </motion.div>
            </div>
          </button>
        </div>
      </div>

      {/* Animated Mobile Popover Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="md:hidden pointer-events-auto mt-3 w-full max-w-md bg-white/95 dark:bg-[#1A1A1A]/95 backdrop-blur-xl rounded-[28px] p-5 border-2 border-black/10 dark:border-white/12 shadow-soft-lg space-y-3"
          >
            <a
              href="#features-showcase"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-2.5 rounded-2xl text-sm font-extrabold text-[#1A1A1A] dark:text-[#FAFAF9] hover:bg-[#F2F0E9] dark:hover:bg-[#222222]"
            >
              How Huddle Works
            </a>
            <a
              href="#browse-courses"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-2.5 rounded-2xl text-sm font-extrabold text-[#1A1A1A] dark:text-[#FAFAF9] hover:bg-[#F2F0E9] dark:hover:bg-[#222222]"
            >
              Browse All Courses
            </a>
            <a
              href="#faq"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-2.5 rounded-2xl text-sm font-extrabold text-[#1A1A1A] dark:text-[#FAFAF9] hover:bg-[#F2F0E9] dark:hover:bg-[#222222]"
            >
              FAQ
            </a>
            <div className="pt-2 border-t border-black/10 dark:border-white/10 flex flex-col gap-2">
              {isAuthenticated ? (
                <Link
                  href="/app"
                  className="duo-button-primary w-full py-3 text-center text-sm"
                >
                  Open Workspace
                </Link>
              ) : (
                <>
                  <Link
                    href="/auth/signup"
                    className="duo-button-primary w-full py-3 text-center text-sm"
                  >
                    Get Started Free
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onTryDemo();
                    }}
                    className="duo-button-secondary w-full py-2.5 text-center text-xs flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#F46653]" />
                    <span>Launch Live Demo</span>
                  </button>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
