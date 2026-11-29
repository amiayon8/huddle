"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Play, Layers, Compass } from "lucide-react";

interface HeroSectionProps {
  isAuthenticated: boolean;
  onTryDemo: () => void;
  onBrowseCourses: () => void;
}

const FLOATING_COURSE_CARDS = [
  {
    id: "html",
    title: "Basic HTML: 7-Day Sprint",
    tag: "22 Videos • 43m 18s",
    stat: "Tags • Forms • Media • ByteBurger",
    bg: "bg-[#FFF6F2] dark:bg-[#241614]",
    accent: "bg-[#F46653]",
    textColor: "text-[#D73525] dark:text-[#FFBAAB]",
    pos: "left-[-14%] top-[10%] w-[145px] md:left-[-1%] md:top-[18%] md:w-[210px] z-20",
    blur: "",
    rotate: -12,
    depthY: -70,
    delay: 0.15,
  },
  {
    id: "html-cp",
    title: "The Space-Bar Trap",
    tag: "HTML Checkpoint 1",
    stat: "Headings • Attributes • Breaks",
    bg: "bg-[#EDFEFF] dark:bg-[#122026]",
    accent: "bg-[#0088C5]",
    textColor: "text-[#0088C5] dark:text-[#2CC8FF]",
    pos: "left-[3%] bottom-[10%] w-[115px] md:left-[6%] md:bottom-[14%] md:w-[165px] z-10 opacity-85",
    blur: "blur-[1px]",
    rotate: -5,
    depthY: -40,
    delay: 0.25,
  },
  {
    id: "calc",
    title: "Essence of Calculus",
    tag: "12-Day Deep-Dive",
    stat: "Derivatives • Integrals • Taylor",
    bg: "bg-[#ECFFF5] dark:bg-[#12241B]",
    accent: "bg-[#00B875]",
    textColor: "text-[#007438] dark:text-[#6EE7B7]",
    pos: "right-[-16%] top-[12%] w-[155px] md:right-[-1%] md:top-[13%] md:w-[225px] z-20",
    blur: "",
    rotate: 8,
    depthY: -85,
    delay: 0.2,
  },
  {
    id: "calc-cp",
    title: "Inventor's Notebook",
    tag: "Calculus Checkpoint",
    stat: "Puddle 1/x • Expanding Square",
    bg: "bg-[#FAF0FF] dark:bg-[#1E1626]",
    accent: "bg-[#8F53DD]",
    textColor: "text-[#8F53DD] dark:text-[#AC7BF6]",
    pos: "right-[14%] top-[19%] w-[135px] hidden md:block z-10 opacity-90",
    blur: "blur-[1.5px]",
    rotate: 15,
    depthY: -45,
    delay: 0.3,
  },
  {
    id: "capstone",
    title: "ByteBurger Capstone",
    tag: "Final Boss Project",
    stat: "Day 7 Smart-Order Portal",
    bg: "bg-[#FFFAE9] dark:bg-[#241E11]",
    accent: "bg-[#EBAB23]",
    textColor: "text-[#AA6B00] dark:text-[#FEC96B]",
    pos: "right-[-4%] bottom-[16%] w-[125px] md:right-[8%] md:bottom-[13%] md:w-[180px] z-10 opacity-80",
    blur: "blur-[2px]",
    rotate: -8,
    depthY: -60,
    delay: 0.35,
  },
];

const HERO_NOTIFICATIONS = [
  {
    id: 1,
    avatar: "/mascot_encouragement.svg",
    title: "Basic HTML: 7-Day Interactive Sprint",
    desc: "22 short video lessons, 3 checkpoints, and the ByteBurger Capstone.",
    time: "43m 18s",
  },
  {
    id: 2,
    avatar: "/mascot_planning.svg",
    title: "Essence of Calculus: 12-Day Deep-Dive",
    desc: "12 visual math lessons, concept checks, and geometric proofs.",
    time: "3h 17m",
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  isAuthenticated,
  onTryDemo,
  onBrowseCourses,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [frontIndex, setFrontIndex] = useState(0);

  // Cycle the Deepstash-style spring stacked notification toasts
  useEffect(() => {
    const timer = setInterval(() => {
      setFrontIndex((prev) => (prev === 0 ? 1 : 0));
    }, 3600);
    return () => clearInterval(timer);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const contentY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const mascotDriftY = useTransform(scrollYProgress, [0, 1], [0, -110]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100dvh] overflow-hidden flex flex-col justify-center py-28 md:py-40"
    >
      {/* Background Parallax Tilted Course Cards (Exact Deepstash composition adapted to Huddle tracks) */}
      <div className="absolute inset-0 z-0 pointer-events-none perspective-[1000px] will-change-transform">
        <motion.div
          style={{ y: mascotDriftY }}
          className="hidden sm:block absolute top-[14%] left-[12%] md:left-[21%] opacity-25 md:opacity-40 blur-[1.5px] will-change-transform"
        >
          <img
            src="/mascot_idle.svg"
            alt=""
            className="w-16 h-16 rotate-12 object-contain"
          />
        </motion.div>

        {FLOATING_COURSE_CARDS.map((card) => (
          <HeroFloatingCard
            key={card.id}
            card={card}
            scrollYProgress={scrollYProgress}
          />
        ))}
      </div>

      {/* Main Centered Hero Stack */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-12 flex flex-col items-center gap-8 md:gap-6 will-change-transform"
      >
        {/* Cycling Notification Stack (Exact Deepstash spring card swap) */}
        <div
          onClick={() => setFrontIndex((p) => (p === 0 ? 1 : 0))}
          className="relative w-full max-w-[92vw] md:max-w-[510px] h-[74px] perspective-[1000px]"
        >
          {HERO_NOTIFICATIONS.map((notif, idx) => {
            const isFront = idx === frontIndex;
            return (
              <motion.div
                key={notif.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{
                  y: isFront ? 0 : 12,
                  rotate: isFront ? 0 : -2,
                  scale: isFront ? 1 : 0.96,
                  zIndex: isFront ? 30 : 20,
                  opacity: isFront ? 1 : 0.6,
                }}
                transition={{ type: "spring", damping: 20, stiffness: 300 }}
                className="absolute top-0 left-0 right-0 cursor-pointer origin-center will-change-transform"
              >
                <div className="relative bg-white/95 dark:bg-[#1A1A1A]/95 backdrop-blur-md border-[3px] border-black/8 dark:border-white/12 rounded-[1.5rem] p-2.5 pr-5 flex items-center gap-3 shadow-soft-lg hover:scale-[1.02] transition-transform">
                  <div className="w-10 h-10 rounded-full bg-[#FFF6F2] dark:bg-[#222222] border border-[#FFBAAB]/50 dark:border-white/10 p-1 flex items-center justify-center shrink-0">
                    <img
                      src={notif.avatar}
                      alt={notif.title}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="flex-1 text-left min-w-0 flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <h3 className="text-[#1A1A1A] dark:text-[#FAFAF9] font-extrabold text-xs sm:text-sm leading-none truncate">
                        {notif.title}
                      </h3>
                      <p className="text-[#6A7282] dark:text-[#99A1AF] text-[11px] sm:text-xs font-semibold leading-tight mt-1 truncate">
                        {notif.desc}
                      </p>
                    </div>
                    <span className="text-[10px] text-[#99A1AF] font-bold uppercase tracking-wider shrink-0">
                      {notif.time}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Display Headline + Subhead + Tactile Dual Pill CTAs */}
        <div className="text-center max-w-7xl mx-auto w-full mt-2 relative">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[104px] font-black tracking-tighter mb-6 md:mb-6 leading-[1.06] lg:leading-[0.92] text-[#1A1A1A] dark:text-[#FAFAF9]"
          >
            <span className="block lg:whitespace-nowrap">
              <span className="inline">Replace </span>
              <span className="line-through decoration-[#F46653] decoration-[5px] md:decoration-[8px] text-[#6A7282] dark:text-[#99A1AF]">
                tutorial hell
              </span>
            </span>
            <span className="block lg:whitespace-nowrap">
              with <span className="text-[#F46653]">focused sprints</span>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: "easeOut" }}
            className="text-base sm:text-lg md:text-2xl font-bold mb-10 md:mb-10 max-w-xl md:max-w-4xl mx-auto leading-relaxed text-[#4A5565] dark:text-[#D1D5DC]"
          >
            Master Basic HTML in 7 interactive days or explore Essence of
            Calculus across 12 visual deep-dives — with daily quizzes,
            checkpoints, and capstones.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35, ease: "easeOut" }}
            className="flex flex-col sm:flex-row justify-center items-center gap-4 md:gap-5 w-full max-w-md sm:max-w-none mx-auto"
          >
            {isAuthenticated ? (
              <Link
                href="/app"
                className="relative overflow-hidden font-extrabold transition-all duration-200 active:translate-y-[2px] active:border-b-2 flex items-center justify-center tracking-tight group bg-[#F46653] text-white border-[#D73525] hover:bg-[#D73525] hover:border-[#B20000] py-4 w-full sm:w-auto h-16 md:h-20 text-lg md:text-xl rounded-full px-10 md:px-12 shadow-xl shadow-[#F46653]/25 border-b-[6px]"
              >
                <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-20 group-hover:animate-shine" />
                <span className="relative z-10 flex items-center justify-center gap-2.5">
                  Open Workspace
                  <ArrowRight className="w-5 h-5" />
                </span>
              </Link>
            ) : (
              <Link
                href="/auth/signup"
                className="relative overflow-hidden font-extrabold transition-all duration-200 active:translate-y-[2px] active:border-b-2 flex items-center justify-center tracking-tight group bg-[#F46653] text-white border-[#D73525] hover:bg-[#D73525] hover:border-[#B20000] py-4 w-full sm:w-auto h-16 md:h-20 text-lg md:text-xl rounded-full px-10 md:px-12 shadow-xl shadow-[#F46653]/25 border-b-[6px]"
              >
                <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-20 group-hover:animate-shine" />
                <span className="relative z-10 flex items-center justify-center gap-2.5">
                  Get Started
                  <ArrowRight className="w-5 h-5" />
                </span>
              </Link>
            )}

            <button
              type="button"
              onClick={isAuthenticated ? onBrowseCourses : onTryDemo}
              className="relative overflow-hidden font-extrabold transition-all duration-200 active:translate-y-[2px] active:border-b-2 flex items-center justify-center tracking-tight group bg-white dark:bg-[#1A1A1A] text-[#1A1A1A] dark:text-[#FAFAF9] hover:bg-[#FFF6F2] dark:hover:bg-[#222222] hover:text-[#D73525] dark:hover:text-[#FFBAAB] shadow-sm py-4 w-full sm:w-auto h-16 md:h-20 text-lg md:text-xl rounded-full px-10 md:px-12 border-[3px] border-b-[6px] border-black/10 dark:border-white/15 hover:border-[#FFBAAB] cursor-pointer"
            >
              <span className="relative z-10 flex items-center justify-center gap-2.5">
                {isAuthenticated ? (
                  <>
                    <Compass className="w-5 h-5 text-[#F46653]" />
                    <span>Browse All Courses</span>
                  </>
                ) : (
                  <>
                    <Play className="w-5 h-5 fill-[#F46653] text-[#F46653]" />
                    <span>Try Live Demo</span>
                  </>
                )}
              </span>
            </button>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll Indicator Capsule (Deepstash bottom center prompt) */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="flex-col items-center gap-2 absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex z-20"
      >
        <div className="relative w-6 h-10 border-2 border-black/15 dark:border-white/20 rounded-full flex justify-center p-1">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="w-1 h-2 bg-black/30 dark:bg-white/40 rounded-full"
          />
        </div>
        <span className="text-[10px] font-bold tracking-widest text-black/35 dark:text-white/40 uppercase">
          Scroll
        </span>
      </motion.div>
    </section>
  );
};

interface HeroFloatingCardProps {
  card: (typeof FLOATING_COURSE_CARDS)[number];
  scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"];
}

const HeroFloatingCard: React.FC<HeroFloatingCardProps> = ({
  card,
  scrollYProgress,
}) => {
  const yParallax = useTransform(scrollYProgress, [0, 1], [0, card.depthY]);

  return (
    <motion.div
      style={{ y: yParallax }}
      initial={{ opacity: 0, y: 80, scale: 0.85, rotate: card.rotate }}
      animate={{ opacity: 1, y: 0, scale: 1, rotate: card.rotate }}
      transition={{
        type: "spring",
        stiffness: 140,
        damping: 20,
        delay: card.delay,
      }}
      className={`absolute rounded-[24px] overflow-hidden select-none pointer-events-none will-change-transform ${card.bg} border-2 border-black/10 dark:border-white/15 aspect-[2/3] shadow-soft-lg ${card.blur} ${card.pos}`}
    >
      <div className="p-3.5 md:p-5 h-full flex flex-col justify-between">
        <div className="space-y-2">
          <div className={`w-7 h-7 rounded-xl ${card.accent} text-white flex items-center justify-center shadow-xs`}>
            <Layers className="w-3.5 h-3.5" />
          </div>
          <span className={`block text-[9px] font-extrabold uppercase tracking-wider ${card.textColor}`}>
            {card.tag}
          </span>
          <h4 className="text-xs md:text-base font-black tracking-tight text-[#1A1A1A] dark:text-[#FAFAF9] leading-tight">
            {card.title}
          </h4>
        </div>

        <div className="space-y-1.5 pt-2 border-t border-black/8 dark:border-white/10">
          <div className="h-1.5 w-3/4 rounded-full bg-black/10 dark:bg-white/10" />
          <div className="h-1.5 w-1/2 rounded-full bg-black/8 dark:bg-white/8" />
          <p className="text-[9px] md:text-[10px] font-bold text-[#6A7282] dark:text-[#99A1AF] truncate pt-0.5">
            {card.stat}
          </p>
        </div>
      </div>
    </motion.div>
  );
};
