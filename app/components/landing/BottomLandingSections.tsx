"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check,
  Plus,
  Sparkles,
  Play,
  ArrowRight,
  Compass,
  ShieldCheck,
} from "lucide-react";
import { defaultCommunityPosts } from "../../lib/defaultCommunityData";
import { HUDDLE_FAQ_ITEMS, ECOSYSTEM_COLUMNS } from "./landingData";

interface StickyAccessSectionProps {
  isAuthenticated: boolean;
  onTryDemo: () => void;
}

export const StickyAccessSection: React.FC<StickyAccessSectionProps> = ({
  isAuthenticated,
  onTryDemo,
}) => {
  const demoPerks = [
    "Preloaded System Architecture sprint",
    "Explore Growth Map & 5-axis radar",
    "Interactive Code Workbench & RFC audit",
    "Browse curated tracks & guides",
    "View Squad standups & discussions",
    "Zero sign-up friction ($0)",
  ];

  const accountPerks = [
    "5-step Spark AI custom onboarding survey",
    "Build your personalized skill roadmap",
    "Zero-penalty sprint rescheduling",
    "Save verified real-world proof artifacts",
    "Create or join 4-person Squads",
    "100% Free account ($0)",
  ];

  return (
    <section className="relative w-full pt-16 md:pt-32 pb-16 overflow-visible z-20 bg-[#FAFAF9] dark:bg-[#111111]">
      <div className="px-section mb-12 md:mb-16">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[0.88] text-[#1A1A1A] dark:text-[#FAFAF9]"
        >
          Invest in{" "}
          <span className="font-serif italic text-[#2BA29D]">yourself.</span>
        </motion.h2>
      </div>

      <div className="px-section space-y-8">
        {/* Sticky Card 1 — Instant Live Demo (Deepstash Warm Stone Card) */}
        <div className="w-full md:sticky md:top-[110px] z-10 mb-6">
          <div className="w-full rounded-[32px] p-6 md:p-12 lg:p-14 border-[3px] border-black/8 dark:border-white/12 shadow-soft-lg transition-transform duration-500 origin-top hover:scale-[1.01] bg-[#F2F0E9] dark:bg-[#1A1A1A] text-[#1A1A1A] dark:text-[#FAFAF9] min-h-[auto] md:min-h-[480px] flex flex-col md:grid md:grid-cols-2 gap-8 md:gap-12">
            <div className="flex flex-col justify-between h-full">
              <div className="flex items-center gap-4 md:gap-6 mb-8">
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl flex items-center justify-center shrink-0 border-2 border-black/10 dark:border-white/15 bg-white dark:bg-[#222222] p-3">
                  <Play className="w-7 h-7 fill-[#2BA29D] text-[#2BA29D]" />
                </div>
                <div>
                  <span className="ds-eyebrow text-[11px] text-[#6A7282] dark:text-[#99A1AF] block mb-1">
                    Instant Access • $0
                  </span>
                  <h3 className="text-3xl md:text-4xl font-black tracking-tighter">
                    Live Demo
                  </h3>
                  <p className="text-sm font-semibold text-[#4A5565] dark:text-[#D1D5DC] mt-1">
                    Explore the complete workspace right now.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onTryDemo}
                className="relative overflow-hidden font-extrabold active:translate-y-[2px] active:border-b-2 flex items-center tracking-tight group bg-[#1A1A1A] dark:bg-[#FAFAF9] text-white dark:text-[#1A1A1A] border-b-4 border-black/70 dark:border-[#D1D5DC] hover:opacity-95 py-3 w-full md:w-auto h-16 px-8 md:px-10 text-lg rounded-full justify-between shadow-xl transition-all duration-300 cursor-pointer"
              >
                <span>{isAuthenticated ? "Open Workspace" : "Launch Demo"}</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
              </button>
            </div>

            <div className="flex flex-col justify-center space-y-3.5">
              {demoPerks.map((perk) => (
                <div key={perk} className="flex items-center gap-3.5">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 bg-white dark:bg-[#222222] border border-black/10 dark:border-white/15 text-[#1A1A1A] dark:text-[#FAFAF9]">
                    <Check className="w-4 h-4" />
                  </div>
                  <span className="text-sm sm:text-base font-bold">{perk}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sticky Card 2 — Full Free Account (Deepstash Vivid Lagoon Card) */}
        <div className="w-full md:sticky md:top-[140px] z-20">
          <div className="w-full rounded-[32px] p-6 md:p-12 lg:p-14 border-[3px] border-[#1D7F7B] shadow-2xl transition-transform duration-500 origin-top hover:scale-[1.01] bg-[#2BA29D] text-white min-h-[auto] md:min-h-[480px] flex flex-col md:grid md:grid-cols-2 gap-8 md:gap-12">
            <div className="flex flex-col justify-between h-full">
              <div className="flex items-center gap-4 md:gap-6 mb-8">
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl flex items-center justify-center shrink-0 bg-white/15 border border-white/25 p-3">
                  <img
                    src="/mascot_encouragement.svg"
                    alt="Spark"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <span className="inline-block px-3 py-0.5 rounded-full bg-white text-[#1D7F7B] text-[10px] font-black uppercase tracking-wider mb-1.5">
                    Full Experience • $0 Free
                  </span>
                  <h3 className="text-3xl md:text-4xl font-black tracking-tighter">
                    Your Growth Plan
                  </h3>
                  <p className="text-sm font-semibold text-white/90 mt-1">
                    Personalized roadmaps, saved sprints & squad accountability.
                  </p>
                </div>
              </div>

              <Link
                href={isAuthenticated ? "/app" : "/auth/signup"}
                className="relative overflow-hidden font-extrabold active:translate-y-[2px] active:border-b-2 flex items-center tracking-tight group bg-[#1A1A1A] text-white border-b-4 border-black hover:bg-black py-3 w-full md:w-auto h-16 px-8 md:px-10 text-lg rounded-full justify-between shadow-xl transition-all duration-300"
              >
                <div className="absolute top-0 -inset-full h-full w-1/2 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-20 group-hover:animate-shine" />
                <span className="relative z-10">
                  {isAuthenticated ? "Go to Dashboard" : "Create Free Account"}
                </span>
                <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1.5 transition-transform" />
              </Link>
            </div>

            <div className="flex flex-col justify-center space-y-3.5">
              {accountPerks.map((perk) => (
                <div key={perk} className="flex items-center gap-3.5">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 bg-white/20 text-white">
                    <Check className="w-4 h-4" />
                  </div>
                  <span className="text-sm sm:text-base font-bold">{perk}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const CommunityExchangeMarquee: React.FC = () => {
  const paletteClasses = [
    {
      bg: "bg-[#EEF8F7] dark:bg-[#13201F]",
      ink: "text-[#125C59] dark:text-[#8FD0CC]",
    },
    {
      bg: "bg-[#EDFEFF] dark:bg-[#122026]",
      ink: "text-[#0088C5] dark:text-[#2CC8FF]",
    },
    {
      bg: "bg-[#FFFAE9] dark:bg-[#241E11]",
      ink: "text-[#884B00] dark:text-[#FEC96B]",
    },
    {
      bg: "bg-[#ECFFF5] dark:bg-[#12241B]",
      ink: "text-[#007438] dark:text-[#6EE7B7]",
    },
  ];

  // Duplicate Huddle's real community threads seamlessly for infinite Deepstash marquee
  const repeatedPosts = [...defaultCommunityPosts, ...defaultCommunityPosts];

  return (
    <section className="relative w-full py-24 md:py-32 overflow-hidden bg-[#FAFAF9] dark:bg-[#111111]">
      <div className="px-section mb-12 md:mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F2F0E9] dark:bg-[#222222] border border-black/8 dark:border-white/10 text-xs font-extrabold uppercase tracking-wider text-[#6A7282] dark:text-[#99A1AF] mb-4">
          <Sparkles className="w-3.5 h-3.5 text-[#2BA29D]" />
          <span>Community Discussions</span>
        </div>
        <h2 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tighter leading-[0.88] text-[#1A1A1A] dark:text-[#FAFAF9]">
          Inside Huddle{" "}
          <span className="font-serif italic text-[#2BA29D]">Communities.</span>
        </h2>
      </div>

      <div className="w-full overflow-hidden">
        <div className="flex gap-5 md:gap-8 w-max px-6 animate-loop-scroll will-change-transform">
          {repeatedPosts.map((post, idx) => {
            const themeStyle = paletteClasses[idx % paletteClasses.length];
            return (
              <div
                key={`${post.id}-${idx}`}
                className={`w-[82vw] sm:w-[390px] md:w-[440px] h-[340px] md:h-[380px] ${themeStyle.bg} rounded-[32px] p-7 md:p-10 border-[3px] border-black/10 dark:border-white/12 flex flex-col justify-between shrink-0 shadow-soft-lg hover:scale-[1.02] transition-transform duration-300`}
              >
                <div className="space-y-3">
                  <span className="inline-block px-3 py-1 rounded-full bg-white/80 dark:bg-black/25 text-[11px] font-extrabold uppercase tracking-wider text-[#1A1A1A] dark:text-[#FAFAF9]">
                    {post.skillTitle} • {post.category}
                  </span>
                  <h3
                    className={`text-xl md:text-2xl font-black leading-[1.15] tracking-tight line-clamp-3 ${themeStyle.ink}`}
                  >
                    {post.title}
                  </h3>
                  <p className="text-xs sm:text-sm font-medium text-[#4A5565] dark:text-[#D1D5DC] line-clamp-3 leading-relaxed">
                    {post.content}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-black/10 dark:border-white/10">
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={post.authorAvatar}
                      alt={post.authorName}
                      className="w-11 h-11 rounded-full object-cover border-2 border-white/70 shadow-xs shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="text-xs font-extrabold text-[#1A1A1A] dark:text-[#FAFAF9] truncate">
                        {post.authorName}
                      </div>
                      <div className="text-[11px] font-mono text-[#6A7282] dark:text-[#99A1AF] truncate">
                        {post.authorHandle}
                      </div>
                    </div>
                  </div>
                  <span className="text-[11px] font-extrabold px-2.5 py-1 rounded-full bg-white/80 dark:bg-black/30 text-[#1A1A1A] dark:text-[#FAFAF9]">
                    {post.upvotes} upvotes
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative w-full py-20 md:py-28 bg-[#FAFAF9] dark:bg-[#111111]"
    >
      <div className="px-section">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[0.86] max-w-5xl text-[#1A1A1A] dark:text-[#FAFAF9] mb-12 md:mb-16"
        >
          What. <br />
          The. <br />
          <span className="text-[#2BA29D]">FAQ?</span>
        </motion.h2>

        <div className="space-y-4 max-w-4xl">
          {HUDDLE_FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <motion.div
                key={item.question}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                className={`w-full bg-white dark:bg-[#1A1A1A] rounded-[28px] sm:rounded-[32px] border-[3px] overflow-hidden transition-all ${
                  isOpen
                    ? "border-black/15 dark:border-white/20 shadow-soft-lg"
                    : "border-transparent shadow-sm hover:shadow-soft hover:border-black/10 dark:hover:border-white/12"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full text-left p-6 sm:p-8 md:p-9 flex items-center justify-between gap-6 cursor-pointer outline-none"
                >
                  <span className="text-lg sm:text-xl md:text-2xl font-black tracking-tight text-[#1A1A1A] dark:text-[#FAFAF9]">
                    {item.question}
                  </span>
                  <div className="w-11 h-11 rounded-full shrink-0 border-2 border-transparent bg-[#F2F0E9] dark:bg-[#222222] text-[#1A1A1A] dark:text-[#FAFAF9] flex items-center justify-center transition-colors">
                    <motion.div
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ type: "spring", stiffness: 280, damping: 22 }}
                    >
                      <Plus className="w-5 h-5 stroke-[2.8]" />
                    </motion.div>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 sm:px-8 md:px-9 pb-7 sm:pb-8 text-sm sm:text-base font-medium leading-relaxed text-[#4A5565] dark:text-[#D1D5DC]">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

interface ExploreAndFooterSectionProps {
  isAuthenticated: boolean;
  onTryDemo: () => void;
}

export const ExploreAndFooterSection: React.FC<
  ExploreAndFooterSectionProps
> = ({ isAuthenticated, onTryDemo }) => {
  return (
    <>
      {/* Section 11 — Deepstash Tilted Library / Ecosystem Directory */}
      <section className="w-full py-20 md:py-28 bg-[#FAFAF9] dark:bg-[#111111] border-t border-black/8 dark:border-white/10">
        <div className="px-section">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-16">
            <Link href={isAuthenticated ? "/app" : "/auth/signup"} className="inline-block group">
              <h2 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[0.88] inline-flex flex-col items-start gap-2 text-[#1A1A1A] dark:text-[#FAFAF9]">
                <span>Start building</span>
                <span className="font-serif italic inline-flex items-center gap-3 text-[#2BA29D]">
                  in Huddle
                  <ArrowRight className="w-10 h-10 md:w-14 md:h-14 transition-transform duration-300 group-hover:translate-x-2" />
                </span>
              </h2>
            </Link>

            {!isAuthenticated && (
              <button
                type="button"
                onClick={onTryDemo}
                className="duo-button-secondary px-6 py-3.5 text-sm font-extrabold flex items-center gap-2 self-start md:self-auto cursor-pointer"
              >
                <Compass className="w-4 h-4 text-[#2BA29D]" />
                <span>Explore Live Demo First</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {ECOSYSTEM_COLUMNS.map((col) => (
              <div
                key={col.title}
                className={`flex flex-col group relative overflow-hidden bg-white dark:bg-[#1A1A1A] p-8 md:p-11 rounded-[36px] md:rounded-[40px] border-[3px] border-black/8 dark:border-white/12 transition-all duration-500 hover:-translate-y-2 hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,0.1)] dark:hover:shadow-[12px_12px_0px_0px_rgba(43, 162, 157,0.18)] hover:border-black/15 ${col.rotateClass}`}
              >
                <h3 className="text-xs font-black text-left uppercase tracking-[0.2em] border-b-2 pb-4 mb-6 text-black/45 dark:text-white/45 border-black/8 dark:border-white/10">
                  {col.title}
                </h3>
                <div className="flex flex-col space-y-4">
                  {col.links.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="flex items-center justify-between text-xl md:text-2xl font-extrabold transition-colors leading-tight tracking-tighter text-[#1A1A1A] dark:text-[#FAFAF9] hover:text-[#2BA29D]"
                    >
                      <span>{item.label}</span>
                      <ArrowRight className="w-4 h-4 opacity-40" />
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clean Huddle Brand Footer */}
      <footer className="w-full py-10 bg-[#FAFAF9] dark:bg-[#111111] border-t border-black/8 dark:border-white/10">
        <div className="px-section flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src="/logo.svg"
              alt="Huddle"
              className="w-8 h-8 rounded-lg object-contain"
            />
            <span className="font-black text-base tracking-tighter text-[#1A1A1A] dark:text-[#FAFAF9]">
              Huddle
            </span>
            <span className="text-xs font-medium text-[#6A7282] dark:text-[#99A1AF] hidden sm:inline">
              • Deliberate Technical Practice
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-bold text-[#6A7282] dark:text-[#99A1AF]">
            <Link href="/auth/login" className="hover:text-[#2BA29D] transition-colors">
              Sign In
            </Link>
            <Link href="/auth/signup" className="hover:text-[#2BA29D] transition-colors">
              Get Started
            </Link>
            <Link href="/app" className="hover:text-[#2BA29D] transition-colors">
              Workspace
            </Link>
            <span className="inline-flex items-center gap-1 text-[#00B875]">
              <ShieldCheck className="w-3.5 h-3.5" /> Free Access
            </span>
          </div>
        </div>
      </footer>
    </>
  );
};
