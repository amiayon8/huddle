"use client";

import React, { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValueEvent,
  AnimatePresence,
} from "framer-motion";
import {
  Signal,
  Wifi,
  Battery,
  ScanLine,
  CheckCircle2,
  Timer,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { HUDDLE_COURSES } from "./landingData";

export const PhoneShowcaseSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState<"scan" | "locked" | "sprint" | "proof">(
    "scan",
  );

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    mass: 0.9,
  });

  useMotionValueEvent(smoothProgress, "change", (val) => {
    if (val < 0.34) setStage("scan");
    else if (val < 0.52) setStage("locked");
    else if (val < 0.78) setStage("sprint");
    else setStage("proof");
  });

  const keepScrollingY = useTransform(smoothProgress, [0, 0.2], [0, 110]);
  const keepScrollingScale = useTransform(smoothProgress, [0, 0.2], [1, 0.68]);
  const keepScrollingOpacity = useTransform(smoothProgress, [0.08, 0.25], [1, 0]);

  const deckX = useTransform(smoothProgress, [0, 0.35], [220, -480]);
  const deckOpacity = useTransform(smoothProgress, [0.22, 0.38], [1, 0]);
  const deckBlur = useTransform(
    smoothProgress,
    [0.2, 0.38],
    ["blur(0px)", "blur(8px)"],
  );

  const phoneY = useTransform(smoothProgress, [0.06, 0.3], ["90vh", "0vh"]);
  const isLightScreen = stage === "sprint" || stage === "proof";

  return (
    <section
      ref={containerRef}
      className="relative bg-[#FAFAF9] dark:bg-[#111111] z-20 h-[310vh] md:h-[360vh]"
    >
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden flex flex-col items-center justify-center">
        {/* Background Keep Scrolling Title */}
        <motion.div
          style={{
            y: keepScrollingY,
            scale: keepScrollingScale,
            opacity: keepScrollingOpacity,
          }}
          className="absolute left-0 right-0 top-[24%] md:top-[15%] z-20 pointer-events-none flex justify-center"
        >
          <p className="text-3xl sm:text-5xl md:text-6xl text-black/25 dark:text-white/25 font-light tracking-tight">
            Keep scrolling
          </p>
        </motion.div>

        {/* Sweeping Course Card Deck Behind Phone */}
        <motion.div
          style={{ opacity: deckOpacity, filter: deckBlur }}
          className="absolute w-full top-1/2 -translate-y-1/2 will-change-transform"
        >
          <div className="overflow-hidden w-full py-12 relative">
            <motion.div
              style={{ x: deckX }}
              className="flex gap-6 md:gap-10 pl-8 w-max items-end will-change-transform"
            >
              {HUDDLE_COURSES.map((course, idx) => (
                <div
                  key={course.id}
                  className={`w-[180px] sm:w-[210px] md:w-[230px] aspect-[2/3] rounded-[26px] border-[3px] border-black/10 dark:border-white/15 ${course.bgClass} ${course.darkBgClass} p-5 flex flex-col justify-between shadow-soft-lg ${
                    idx === 0 ? "ring-4 ring-[#2BA29D]/40" : ""
                  }`}
                >
                  <div className="space-y-2">
                    <span
                      className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider text-white"
                      style={{ backgroundColor: course.accentHex }}
                    >
                      {course.badge}
                    </span>
                    <h4 className="text-base font-black tracking-tight text-[#1A1A1A] dark:text-[#FAFAF9] leading-tight">
                      {course.title}
                    </h4>
                  </div>
                  <p className="text-xs font-semibold text-[#6A7282] dark:text-[#99A1AF] line-clamp-3">
                    {course.subtitle}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>

        {/* Rising Interactive iPhone Showcase Frame */}
        <motion.div
          style={{ y: phoneY }}
          className="relative z-30 w-[82vw] max-w-[320px] md:w-[355px] aspect-[9/18] max-h-[82vh] will-change-transform"
        >
          {/* Floating Spark Mascot Pop-in beside Dynamic Island */}
          <AnimatePresence>
            {(stage === "locked" || stage === "sprint") && (
              <motion.div
                initial={{ x: -10, y: 40, opacity: 0, scale: 0.85 }}
                animate={{ x: -6, y: -32, opacity: 1, scale: 1 }}
                exit={{ x: -10, y: 30, opacity: 0, scale: 0.85 }}
                transition={{ type: "spring", damping: 28, stiffness: 200 }}
                className="hidden sm:block absolute -top-4 -right-6 w-[118px] pointer-events-none z-40"
              >
                <img
                  src="/mascot_encouragement.svg"
                  alt="Spark"
                  className="w-full h-full object-contain drop-shadow-2xl"
                />
              </motion.div>
            )}
          </AnimatePresence>

          <div className="w-full h-full bg-[#1A1A1A] rounded-[3rem] border-[8px] border-[#262626] overflow-hidden relative shadow-[0_30px_60px_-15px_rgba(0,0,0,0.35)] ring-1 ring-white/10 transform-gpu">
            {/* iOS Status Bar & Dynamic Island */}
            <div className="absolute top-0 left-0 right-0 h-14 z-50 flex justify-between items-center px-6 pt-3 pointer-events-none">
              <div
                className={`text-xs font-black transition-colors duration-300 ${
                  isLightScreen ? "text-[#1A1A1A]" : "text-white"
                }`}
              >
                9:41
              </div>

              <div
                className="h-[26px] bg-black rounded-full absolute left-1/2 -translate-x-1/2 top-3 flex items-center justify-center px-3 gap-2 transition-all duration-300 z-50 overflow-hidden"
                style={{ width: stage === "scan" || stage === "locked" ? "118px" : "92px" }}
              >
                {(stage === "scan" || stage === "locked") && (
                  <div className="flex items-center gap-1.5 text-white text-[10px] font-bold whitespace-nowrap">
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        stage === "locked"
                          ? "bg-[#00B875]"
                          : "bg-[#2BA29D] animate-pulse"
                      }`}
                    />
                    <span>{stage === "locked" ? "Selected" : "Scanning"}</span>
                  </div>
                )}
              </div>

              <div
                className={`flex gap-1 items-center transition-colors duration-300 ${
                  isLightScreen ? "text-[#1A1A1A]" : "text-white"
                }`}
              >
                <Signal className="w-3.5 h-3.5" />
                <Wifi className="w-3.5 h-3.5" />
                <Battery className="w-4 h-4" />
              </div>
            </div>

            {/* Inner Viewport Screens */}
            <div className="w-full h-full relative overflow-hidden bg-[#111111]">
              <AnimatePresence mode="wait">
                {(stage === "scan" || stage === "locked") && (
                  <motion.div
                    key="scanner"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="absolute inset-0 bg-gradient-to-b from-[#1A1A1A] to-[#0D0D0D] flex flex-col items-center justify-center p-6"
                  >
                    <div className="w-[74%] aspect-[3/4] relative mb-6 rounded-2xl bg-[#EEF8F7] p-4 flex flex-col justify-between shadow-xl overflow-hidden">
                      <div className="space-y-1.5">
                        <span className="inline-block px-2 py-0.5 rounded-full bg-[#2BA29D] text-white text-[9px] font-extrabold uppercase">
                          System Architecture
                        </span>
                        <h4 className="text-sm font-black text-[#1A1A1A] leading-tight">
                          Distributed Caching & Single-Flight
                        </h4>
                      </div>
                      <div className="space-y-1.5">
                        <div className="h-2 rounded-full bg-black/10 w-5/6" />
                        <div className="h-2 rounded-full bg-black/10 w-2/3" />
                      </div>

                      {/* Reticle corners */}
                      <div
                        className={`absolute top-2 left-2 w-6 h-6 border-t-[3px] border-l-[3px] rounded-tl-lg transition-colors ${
                          stage === "locked" ? "border-[#00B875]" : "border-[#1A1A1A]"
                        }`}
                      />
                      <div
                        className={`absolute top-2 right-2 w-6 h-6 border-t-[3px] border-r-[3px] rounded-tr-lg transition-colors ${
                          stage === "locked" ? "border-[#00B875]" : "border-[#1A1A1A]"
                        }`}
                      />
                      <div
                        className={`absolute bottom-2 left-2 w-6 h-6 border-b-[3px] border-l-[3px] rounded-bl-lg transition-colors ${
                          stage === "locked" ? "border-[#00B875]" : "border-[#1A1A1A]"
                        }`}
                      />
                      <div
                        className={`absolute bottom-2 right-2 w-6 h-6 border-b-[3px] border-r-[3px] rounded-br-lg transition-colors ${
                          stage === "locked" ? "border-[#00B875]" : "border-[#1A1A1A]"
                        }`}
                      />

                      {/* Animated Lagoon Laser Scan Line */}
                      <motion.div
                        animate={{ top: ["-5%", "105%", "-5%"] }}
                        transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
                        className="absolute left-0 right-0 h-[2px] bg-[#2BA29D] shadow-[0_0_20px_3px_#2BA29D]"
                      />
                    </div>

                    <div className="backdrop-blur-md px-5 py-2.5 rounded-full flex items-center gap-2.5 border bg-black/60 text-white border-white/15 shadow-lg">
                      {stage === "locked" ? (
                        <CheckCircle2 className="w-4 h-4 text-[#00B875]" />
                      ) : (
                        <ScanLine className="w-4 h-4 text-[#2BA29D] animate-pulse" />
                      )}
                      <span className="font-bold text-xs tracking-wide">
                        {stage === "locked"
                          ? "Sprint Track Locked"
                          : "Scanning Sprint Track..."}
                      </span>
                    </div>
                  </motion.div>
                )}

                {stage === "sprint" && (
                  <motion.div
                    key="sprint-ui"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="absolute inset-0 bg-[#FAFAF9] pt-16 px-4 pb-5 flex flex-col justify-between text-[#1A1A1A]"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="ds-eyebrow text-[9px] text-[#2BA29D]">
                          ACTIVE 4-DAY SPRINT
                        </span>
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#FFFAE9] text-[#AA6B00] border border-[#FFE2A9]">
                          <Timer className="w-3 h-3" /> 20m / day
                        </span>
                      </div>
                      <h4 className="text-lg font-black tracking-tight leading-tight">
                        System Architecture
                      </h4>

                      <div className="space-y-2 pt-1">
                        {[
                          { day: 1, title: "Probabilistic Cache Expiration", done: true },
                          { day: 2, title: "Idempotent Event Ingestion", done: true },
                          { day: 3, title: "Saga Compensation Flows", active: true },
                          { day: 4, title: "Multi-Region CRDT Audit", done: false },
                        ].map((step) => (
                          <div
                            key={step.day}
                            className={`p-2.5 rounded-2xl border-2 flex items-center gap-2.5 ${
                              step.active
                                ? "bg-[#EEF8F7] border-[#2BA29D]"
                                : step.done
                                  ? "bg-[#ECFFF5] border-[#6EE7B7]"
                                  : "bg-white border-black/10 opacity-65"
                            }`}
                          >
                            <div
                              className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-black shrink-0 ${
                                step.active
                                  ? "bg-[#2BA29D] text-white"
                                  : step.done
                                    ? "bg-[#00B875] text-white"
                                    : "bg-[#F2F0E9] text-[#6A7282]"
                              }`}
                            >
                              D{step.day}
                            </div>
                            <span className="text-[11px] font-bold truncate">
                              {step.title}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="p-3 rounded-2xl bg-[#FFFAE9] border border-[#FFE2A9] flex items-center gap-2.5">
                      <img src="/mascot_planning.svg" alt="" className="w-7 h-7 object-contain" />
                      <p className="text-[10px] font-bold text-[#672C00] leading-snug">
                        Zero-penalty pacing enabled. Focus on Day 3 Saga compensation.
                      </p>
                    </div>
                  </motion.div>
                )}

                {stage === "proof" && (
                  <motion.div
                    key="proof-ui"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="absolute inset-0 bg-[#FAFAF9] pt-16 px-4 pb-5 flex flex-col justify-between text-[#1A1A1A]"
                  >
                    <div className="space-y-3">
                      <span className="ds-eyebrow text-[9px] text-[#007438]">
                        GROWTH MAP & VERIFIED PROOF
                      </span>
                      <div className="p-3.5 rounded-2xl bg-[#FFFFFF] border-2 border-black/10 shadow-soft space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-extrabold">Code Workbench</span>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#ECFFF5] text-[#007438]">
                            All tests pass
                          </span>
                        </div>
                        <div className="p-2.5 rounded-xl bg-[#1A1A1A] text-[#6EE7B7] font-mono text-[9.5px] leading-relaxed">
                          <div>$ check-singleflight.ts</div>
                          <div className="text-[#2CC8FF]">PASS getWithSingleFlight()</div>
                          <div className="text-[#FEC96B]">PASS stampede_jitter_ttl</div>
                        </div>
                      </div>

                      <div className="p-3.5 rounded-2xl bg-[#EDFEFF] border-2 border-[#2CC8FF]/40 flex items-center gap-2.5">
                        <ShieldCheck className="w-6 h-6 text-[#0088C5] shrink-0" />
                        <div>
                          <div className="text-xs font-black text-[#1A1A1A]">
                            Artifact Verified by Spark
                          </div>
                          <div className="text-[10px] font-semibold text-[#4A5565]">
                            Added to your public Growth Map & Portfolio
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-3 rounded-full bg-[#2BA29D] text-white font-extrabold text-xs text-center flex items-center justify-center gap-1.5 border-b-4 border-[#1D7F7B]">
                      <Terminal className="w-3.5 h-3.5" />
                      <span>Ready for Peer Review</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
