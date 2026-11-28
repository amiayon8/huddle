"use client";

import React, { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useHuddle } from "./context/HuddleContext";
import { LandingNavbar } from "./components/landing/LandingNavbar";
import { HeroSection } from "./components/landing/HeroSection";
import { PhoneShowcaseSection } from "./components/landing/PhoneShowcaseSection";
import {
  StatsBarSection,
  AttentionOrbSection,
} from "./components/landing/StatsAndAttentionSection";
import { FeatureShowcaseSections } from "./components/landing/FeatureShowcaseSections";
import { CoursesCatalogSection } from "./components/landing/CoursesCatalogSection";
import {
  StickyAccessSection,
  CommunityExchangeMarquee,
  FAQSection,
  ExploreAndFooterSection,
} from "./components/landing/BottomLandingSections";
import {
  CourseCategoryFilter,
  HUDDLE_COURSES,
  HuddleCourse,
} from "./components/landing/landingData";

export default function LandingPage() {
  const router = useRouter();
  const { isAuthenticated, theme, toggleTheme, loginDemo } = useHuddle();

  const phoneSectionRef = useRef<HTMLDivElement>(null);
  const [shouldHideNav, setShouldHideNav] = useState(false);
  const [activeCategory, setActiveCategory] =
    useState<CourseCategoryFilter>("All Courses");
  const [selectedCourse, setSelectedCourse] = useState<HuddleCourse | null>(
    null,
  );
  const [launchingDemo, setLaunchingDemo] = useState(false);

  // Match Deepstash's exact navbar hide behavior while immersed in sticky phone walkthrough
  useEffect(() => {
    const target = phoneSectionRef.current;
    if (!target) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setShouldHideNav(entry.isIntersecting);
        });
      },
      { rootMargin: "-25% 0px -25% 0px", threshold: 0 },
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  const handleTryDemo = async () => {
    if (isAuthenticated) {
      router.push("/app");
      return;
    }
    if (launchingDemo) return;
    setLaunchingDemo(true);
    try {
      await loginDemo();
      router.push("/app");
    } finally {
      setLaunchingDemo(false);
    }
  };

  const handleBrowseCoursesScroll = () => {
    const el = document.getElementById("browse-courses");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSelectCourseFromNav = (courseId: string) => {
    const found = HUDDLE_COURSES.find((c) => c.id === courseId) || null;
    setActiveCategory("All Courses");
    handleBrowseCoursesScroll();
    if (found) {
      setTimeout(() => setSelectedCourse(found), 350);
    }
  };

  return (
    <div className="font-sans selection:bg-[#F46653] selection:text-white relative min-h-screen bg-[#FAFAF9] dark:bg-[#111111] text-[#1A1A1A] dark:text-[#FAFAF9] overflow-x-clip">
      <LandingNavbar
        shouldHideNav={shouldHideNav}
        isAuthenticated={isAuthenticated}
        theme={theme}
        toggleTheme={toggleTheme}
        onSelectCourse={handleSelectCourseFromNav}
        onTryDemo={handleTryDemo}
      />

      <main className="relative w-full flex flex-col">
        <HeroSection
          isAuthenticated={isAuthenticated}
          onTryDemo={handleTryDemo}
          onBrowseCourses={handleBrowseCoursesScroll}
        />

        <div ref={phoneSectionRef}>
          <PhoneShowcaseSection />
        </div>

        <StatsBarSection />

        <AttentionOrbSection />

        <FeatureShowcaseSections />

        <CoursesCatalogSection
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          selectedCourse={selectedCourse}
          onSelectCourseModal={setSelectedCourse}
          isAuthenticated={isAuthenticated}
          onTryDemo={handleTryDemo}
        />

        <StickyAccessSection
          isAuthenticated={isAuthenticated}
          onTryDemo={handleTryDemo}
        />

        <CommunityExchangeMarquee />

        <FAQSection />

        <ExploreAndFooterSection
          isAuthenticated={isAuthenticated}
          onTryDemo={handleTryDemo}
        />
      </main>
    </div>
  );
}
