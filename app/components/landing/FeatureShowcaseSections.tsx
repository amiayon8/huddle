"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Code2,
  Users,
  Moon,
  Sun,
  Terminal,
} from "lucide-react";
import {
  HorizontalStickyTrack,
  ParallaxCard,
  FlipCardData,
} from "./MotionPrimitives";

export const FeatureShowcaseSections: React.FC = () => {
  const [previewDark, setPreviewDark] = useState(true);

  const simplifiedCards: FlipCardData[] = [
    {
      title: "Replace passive watching",
      description: "Your study time becomes hands-on shipping, not bookmarks.",
      bgClass: "bg-[#FFF6F2] dark:bg-[#241614]",
      textClass: "text-[#1A1A1A] dark:text-[#FAFAF9]",
      visual: (
        <div className="w-full space-y-2.5 px-2">
          {["Day 1: Core Foundations", "Day 2: Checkpoint Challenge", "Day 7: ByteBurger Capstone"].map(
            (item, idx) => (
              <motion.div
                key={item}
                animate={{ x: [0, idx % 2 === 0 ? 6 : -6, 0] }}
                transition={{ duration: 4 + idx, repeat: Infinity, ease: "easeInOut" }}
                className="p-3 rounded-2xl bg-white dark:bg-[#1A1A1A] border-2 border-black/10 dark:border-white/12 flex items-center justify-between shadow-xs"
              >
                <span className="text-xs font-extrabold">{item}</span>
                <span className="w-5 h-5 rounded-full bg-[#F46653] text-white text-[10px] font-black flex items-center justify-center">
                  ✓
                </span>
              </motion.div>
            ),
          )}
        </div>
      ),
      detailText: (
        <p>
          Passive playlists create an illusion of competence.{" "}
          <b>Huddle structures each course into daily lessons and checkpoints</b>{" "}
          with video playlists and concept checks right inside every day.
        </p>
      ),
    },
    {
      title: "Interactive concept checks",
      description: "Daily multiple-choice questions after every single lesson.",
      bgClass: "bg-[#FAF0FF] dark:bg-[#1E1626]",
      textClass: "text-[#1A1A1A] dark:text-[#FAFAF9]",
      visual: (
        <div className="w-full p-4 rounded-2xl bg-[#1A1A1A] text-white border-2 border-black/20 text-[11px] space-y-2 shadow-md">
          <div className="flex items-center gap-2 text-[#AC7BF6]">
            <Terminal className="w-4 h-4" />
            <span>checkpoint-check.html</span>
          </div>
          <div className="text-[#6EE7B7]">✓ 3 MCQs per HTML lesson</div>
          <div className="text-[#2CC8FF]">✓ KaTeX intuition checks in Calculus</div>
          <motion.div
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-[#FEC96B]"
          >
            Progress Saved → Growth Map
          </motion.div>
        </div>
      ),
      detailText: (
        <p>
          Reinforce every video immediately. Answer{" "}
          <b>2 to 3 multiple-choice checks</b> per day and complete{" "}
          <b>hands-on Checkpoints and Final Boss Capstones</b>.
        </p>
      ),
    },
    {
      title: "Flexible pacing",
      description: "Need to pause or revisit a day? Jump to any module anytime.",
      bgClass: "bg-[#FFFBE7] dark:bg-[#241E11]",
      textClass: "text-[#1A1A1A] dark:text-[#FAFAF9]",
      visual: (
        <div className="w-full space-y-3 px-2">
          <div className="grid grid-cols-7 gap-1.5">
            {Array.from({ length: 14 }).map((_, i) => (
              <div
                key={i}
                className={`h-6 rounded-lg border ${
                  i === 6
                    ? "bg-[#FFE2A9] border-[#EBAB23] animate-pulse"
                    : i < 9
                      ? "bg-[#00B875]/80 border-[#009656]"
                      : "bg-white dark:bg-[#1A1A1A] border-black/10 dark:border-white/10"
                }`}
              />
            ))}
          </div>
          <div className="px-3 py-2 rounded-xl bg-white dark:bg-[#1A1A1A] border border-black/10 dark:border-white/10 text-[11px] font-bold text-center">
            Switch HTML (7d) ↔ Calculus (12d) anytime
          </div>
        </div>
      ),
      detailText: (
        <p>
          Learn without calendar pressure.{" "}
          <b>Switch seamlessly between Basic HTML and Essence of Calculus</b> or
          review any previous day&apos;s playlist and quiz whenever you need.
        </p>
      ),
    },
    {
      title: "Checkpoint & Capstone Builds",
      description: "3 checkpoints + 1 Final Boss Capstone in every roadmap.",
      bgClass: "bg-[#FFF5F8] dark:bg-[#24141C]",
      textClass: "text-[#1A1A1A] dark:text-[#FAFAF9]",
      visual: (
        <div className="w-full space-y-2.5 px-2">
          <div className="p-3 rounded-2xl bg-white dark:bg-[#1A1A1A] border border-black/10 dark:border-white/10 text-[11px] font-bold flex items-center gap-2">
            <Users className="w-4 h-4 text-[#D03075] shrink-0" />
            <span>ByteBurger Portal &amp; Invent-It Calculus Capstone</span>
          </div>
        </div>
      ),
      detailText: (
        <p>
          Build cumulative mastery through{" "}
          <b>Days 2, 4, 6 &amp; 7 in Basic HTML</b> and{" "}
          <b>Days 3, 6, 9 &amp; 12 in Essence of Calculus</b>.
        </p>
      ),
    },
  ];

  const assetCards: FlipCardData[] = [
    {
      title: "7-Day & 12-Day Tracks",
      description: "Focused micro-learning HTML and visual calculus deep-dives.",
      bgClass: "bg-[#FFD8CD] dark:bg-[#2B1916]",
      textClass: "text-[#1A1A1A] dark:text-[#FAFAF9]",
      visual: (
        <div className="flex flex-col items-center gap-2.5 w-full">
          {[1, 2, 3, 4].map((d, idx) => (
            <motion.div
              key={d}
              animate={{ x: idx % 2 === 0 ? -14 : 14 }}
              className={`w-44 px-3.5 py-2 rounded-full border-2 flex items-center justify-between text-xs font-black ${
                d <= 2
                  ? "bg-white dark:bg-[#1A1A1A] border-[#F46653]"
                  : "bg-white/70 dark:bg-[#1A1A1A]/70 border-black/10 dark:border-white/10 opacity-75"
              }`}
            >
              <span>Day {d} Module</span>
              <CheckCircle2
                className={`w-4 h-4 ${
                  d <= 2 ? "text-[#00B875]" : "text-[#99A1AF]"
                }`}
              />
            </motion.div>
          ))}
        </div>
      ),
      detailText: (
        <p>
          Choose between{" "}
          <b>Basic HTML: 7-Day Interactive Sprint (43m 18s total)</b> or{" "}
          <b>Essence of Calculus: 12-Day Deep-Dive (3h 17m 23s total)</b> with
          step-by-step quizzes and challenges.
        </p>
      ),
    },
    {
      title: "Read comfortably.",
      description: "Switch between warm paper light & charcoal dark modes.",
      bgClass: "bg-[#1A1A1A]",
      textClass: "text-white",
      visual: (
        <div
          onClick={(e) => {
            e.stopPropagation();
            setPreviewDark((v) => !v);
          }}
          className={`w-full p-5 rounded-2xl border-2 transition-colors cursor-pointer ${
            previewDark
              ? "bg-[#262626] border-white/15 text-white"
              : "bg-[#FAFAF9] border-black/10 text-[#1A1A1A]"
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] uppercase font-bold opacity-70">
              {previewDark ? "Charcoal Dark" : "Warm Paper"}
            </span>
            {previewDark ? (
              <Moon className="w-4 h-4 text-[#EBAB23]" />
            ) : (
              <Sun className="w-4 h-4 text-[#F46653]" />
            )}
          </div>
          <div className="text-sm font-black leading-snug">
            Single-flight locking prevents database stampedes.
          </div>
        </div>
      ),
      detailText: (
        <p>
          Whether reviewing RFCs at midnight or studying on the morning commute,
          toggle cleanly between <b>Warm Paper Light</b> and{" "}
          <b>Deepstash Charcoal Dark</b> anywhere in the app.
        </p>
      ),
    },
    {
      title: "Growth Map & Radar",
      description: "5-axis mastery radar, skill health & readiness score.",
      bgClass: "bg-[#EDFEFF] dark:bg-[#122026]",
      textClass: "text-[#1A1A1A] dark:text-[#FAFAF9]",
      visual: (
        <div className="relative flex items-center justify-center w-44 h-44">
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <polygon
              points="60,12 105,44 88,98 32,98 15,44"
              fill="none"
              stroke="rgba(0,136,197,0.25)"
              strokeWidth="2"
            />
            <polygon
              points="60,30 88,50 78,84 42,84 32,50"
              fill="none"
              stroke="rgba(0,136,197,0.2)"
              strokeWidth="1.5"
            />
            <motion.polygon
              animate={{ scale: [0.95, 1.03, 0.95] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              points="60,20 96,48 80,90 36,80 28,46"
              fill="rgba(44,200,255,0.28)"
              stroke="#0088C5"
              strokeWidth="2.5"
            />
          </svg>
          <span className="absolute -bottom-1 px-3 py-1 rounded-full bg-white dark:bg-[#1A1A1A] border border-black/10 text-[10px] font-black text-[#0088C5]">
            5-Axis Telemetry
          </span>
        </div>
      ),
      detailText: (
        <p>
          Watch real skill health grow across disciplines. Inspect your{" "}
          <b>Roadmap milestones, 12-week activity calendar, and 5-axis radar</b>{" "}
          in one cohesive view.
        </p>
      ),
    },
    {
      title: "Challenge & HTML Preview",
      description: "Interactive concept checks, checkpoints & live HTML preview.",
      bgClass: "bg-[#ECFFF5] dark:bg-[#12241B]",
      textClass: "text-[#1A1A1A] dark:text-[#FAFAF9]",
      visual: (
        <div className="w-full p-4 rounded-2xl bg-white dark:bg-[#1A1A1A] border-2 border-[#6EE7B7] dark:border-[#00B875]/40 space-y-2 shadow-sm">
          <div className="flex items-center gap-2 text-[#007438] dark:text-[#6EE7B7] text-xs font-black">
            <Code2 className="w-4 h-4" />
            <span>Checkpoint &amp; Quiz Runner</span>
          </div>
          <div className="text-[11px] text-[#4A5565] dark:text-[#D1D5DC]">
            ByteBurger Smart-Order Portal ✓
          </div>
          <div className="h-2 rounded-full bg-[#ECFFF5] dark:bg-[#222222] overflow-hidden">
            <motion.div
              animate={{ width: ["40%", "100%", "100%"] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="h-full bg-[#00B875] rounded-full"
            />
          </div>
        </div>
      ),
      detailText: (
        <p>
          Test your HTML markup directly in a sandboxed preview and walk
          through every Checkpoint requirement and Final Capstone task inside
          the sprint modal.
        </p>
      ),
    },
    {
      title: "Spark AI Copilot",
      description: "Course-aware study guide for Basic HTML & Essence of Calculus.",
      bgClass: "bg-[#FFFAE9] dark:bg-[#241E11]",
      textClass: "text-[#1A1A1A] dark:text-[#FAFAF9]",
      visual: (
        <div className="flex flex-col items-center gap-3">
          <motion.img
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            src="/mascot_idle.svg"
            alt="Spark"
            className="w-24 h-24 object-contain drop-shadow-md"
          />
          <div className="px-3.5 py-2 rounded-2xl bg-white dark:bg-[#1A1A1A] border border-[#FFE2A9] text-[11px] font-bold text-center">
            HTML hints &amp; geometric calculus analogies
          </div>
        </div>
      ),
      detailText: (
        <p>
          Ask Spark anytime inside the drawer for help with HTML attributes,
          forms, media tags, derivatives, chain rule diagrams, or checkpoint
          tasks.
        </p>
      ),
    },
  ];

  return (
    <>
      <HorizontalStickyTrack
        id="features-showcase"
        title={
          <>
            Skills, <br />
            <span className="text-[#F46653]">simplified.</span>
          </>
        }
        className="text-[#1A1A1A] dark:text-[#FAFAF9]"
        stickyBackground="bg-[#FAFAF9] dark:bg-[#111111]"
      >
        {simplifiedCards.map((card) => (
          <ParallaxCard key={card.title} card={card} />
        ))}
      </HorizontalStickyTrack>

      <HorizontalStickyTrack
        title={
          <>
            Your craft is{" "}
            <br className="hidden lg:block" />
            your{" "}
            <span className="italic font-serif text-[#F46653]">
              greatest asset.
            </span>
          </>
        }
        className="text-[#1A1A1A] dark:text-[#FAFAF9]"
        stickyBackground="bg-[#FAFAF9] dark:bg-[#111111]"
      >
        {assetCards.map((card) => (
          <ParallaxCard key={card.title} card={card} />
        ))}
      </HorizontalStickyTrack>
    </>
  );
};
