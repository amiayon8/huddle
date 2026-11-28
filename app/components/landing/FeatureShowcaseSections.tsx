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
          {["Day 1: Mental Model", "Day 2: Build Module", "Day 3: RFC Audit"].map(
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
          <b>Huddle structures every skill into 4 concrete builds</b> in 15 to 25
          minutes a day so every session produces an <i>artifact you can verify</i>.
        </p>
      ),
    },
    {
      title: "Ship verifiable proof",
      description: "Code checks, RFCs, and peer-ready engineering artifacts.",
      bgClass: "bg-[#FAF0FF] dark:bg-[#1E1626]",
      textClass: "text-[#1A1A1A] dark:text-[#FAFAF9]",
      visual: (
        <div className="w-full p-4 rounded-2xl bg-[#1A1A1A] text-white border-2 border-black/20 font-mono text-[11px] space-y-2 shadow-md">
          <div className="flex items-center gap-2 text-[#AC7BF6]">
            <Terminal className="w-4 h-4" />
            <span>workbench-verify.ts</span>
          </div>
          <div className="text-[#6EE7B7]">PASS deterministic_ttl_jitter</div>
          <div className="text-[#2CC8FF]">PASS idempotent_outbox_lock</div>
          <motion.div
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-[#FEC96B]"
          >
            Proof Saved → Growth Map
          </motion.div>
        </div>
      ),
      detailText: (
        <p>
          Don&apos;t just check a box. Practice inside interactive{" "}
          <b>Code Workbenches, Architecture Decisions, and RFC Audits</b> that
          build a verified public engineering portfolio automatically.
        </p>
      ),
    },
    {
      title: "Zero-penalty momentum",
      description: "On-call or busy day? Your sprint reshuffles cleanly.",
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
            Reshuffled seamlessly • 0 shame
          </div>
        </div>
      ),
      detailText: (
        <p>
          Gamified countdown streaks punish real working engineers.{" "}
          <b>Huddle decouples progress from calendar guilt</b>—click Reshuffle
          anytime and continue right where you left off.
        </p>
      ),
    },
    {
      title: "Build in tight squads",
      description: "4-person accountability crews & architecture forums.",
      bgClass: "bg-[#FFF5F8] dark:bg-[#24141C]",
      textClass: "text-[#1A1A1A] dark:text-[#FAFAF9]",
      visual: (
        <div className="w-full space-y-2.5 px-2">
          <div className="flex -space-x-3 justify-center">
            {["avatar-1.svg", "avatar-2.svg", "avatar-3.svg", "avatar-4.svg"].map(
              (av) => (
                <img
                  key={av}
                  src={`/avatars/${av}`}
                  alt=""
                  className="w-11 h-11 rounded-full border-2 border-white dark:border-[#1A1A1A] bg-[#F2F0E9]"
                />
              ),
            )}
          </div>
          <div className="p-3 rounded-2xl bg-white dark:bg-[#1A1A1A] border border-black/10 dark:border-white/10 text-[11px] font-bold flex items-center gap-2">
            <Users className="w-4 h-4 text-[#D03075] shrink-0" />
            <span>Standup synced • Cache CDC RFC ready</span>
          </div>
        </div>
      ),
      detailText: (
        <p>
          Solo sprints stall out. Pair up inside{" "}
          <b>4-person Squads</b> for standup check-ins and team blueprints, and
          join topic-focused <b>Engineering Communities</b>.
        </p>
      ),
    },
  ];

  const assetCards: FlipCardData[] = [
    {
      title: "4-Day Guided Sprints",
      description: "Stepping-stone sprints calibrated to your schedule.",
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
              <span>Day {d} Sprint</span>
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
          Stop juggling 40-hour courses. <b>Huddle breaks each discipline into focused 4-day milestones</b> with built-in videos, reading guides, and hands-on verification.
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
            <span className="text-[11px] font-mono uppercase font-bold opacity-70">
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
      title: "Code & RFC Workbench",
      description: "Interactive tests, design trade-offs & architectural audits.",
      bgClass: "bg-[#ECFFF5] dark:bg-[#12241B]",
      textClass: "text-[#1A1A1A] dark:text-[#FAFAF9]",
      visual: (
        <div className="w-full p-4 rounded-2xl bg-white dark:bg-[#1A1A1A] border-2 border-[#6EE7B7] dark:border-[#00B875]/40 space-y-2 shadow-sm">
          <div className="flex items-center gap-2 text-[#007438] dark:text-[#6EE7B7] text-xs font-black">
            <Code2 className="w-4 h-4" />
            <span>Interactive Workbench</span>
          </div>
          <div className="text-[11px] font-mono text-[#4A5565] dark:text-[#D1D5DC]">
            3 / 3 assertions verified ✓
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
          Write real code in the Code Workbench, evaluate architecture
          trade-offs, and review production RFC checklists before logging your
          completed sprint artifact.
        </p>
      ),
    },
    {
      title: "Spark AI Copilot",
      description: "Context-aware mentor inside every sprint & onboarding.",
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
            Personalized analogies & roadmaps
          </div>
        </div>
      ),
      detailText: (
        <p>
          Ask Spark anytime inside the drawer for slide critiques, architecture
          feedback, custom topic roadmaps, or step-by-step sprint unblockers.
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
